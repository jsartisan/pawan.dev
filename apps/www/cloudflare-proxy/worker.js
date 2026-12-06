// Cloudflare Worker that serves pawan.dev from the Telegram Serverless copy of
// the site (`pnpm deploy:telegram` → https://app<id>.tgcloud.ai/).
//
// Telegram can't serve a custom domain, so this Worker sits on pawan.dev and
// fetches each path from the tgcloud.ai origin. It is read-only: only GET and
// HEAD are forwarded, and no cookies or auth headers are passed along.
// Setup: cloudflare-proxy/README.md.

const PLACEHOLDER_ORIGIN = 'https://appXXXX.tgcloud.ai';

// Request headers worth passing on: content negotiation, compression,
// conditional requests (so 304s still work) and ranges.
const FORWARDED_REQUEST_HEADERS = [
  'accept',
  'accept-encoding',
  'accept-language',
  'if-modified-since',
  'if-none-match',
  'range',
  'user-agent',
];

export default {
  async fetch(request, env) {
    const originValue = env.TGCLOUD_ORIGIN;
    if (!originValue || originValue === PLACEHOLDER_ORIGIN) {
      return new Response(
        'TGCLOUD_ORIGIN is not set: put the address `tgcloud push` printed in wrangler.toml.\n',
        {
          status: 503,
          headers: { 'content-type': 'text/plain; charset=utf-8' },
        },
      );
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed\n', {
        status: 405,
        headers: { allow: 'GET, HEAD' },
      });
    }

    const origin = new URL(originValue);
    const incoming = new URL(request.url);
    const upstream = new URL(incoming.pathname + incoming.search, origin);

    const headers = new Headers();
    for (const name of FORWARDED_REQUEST_HEADERS) {
      const value = request.headers.get(name);
      if (value) headers.set(name, value);
    }

    const response = await fetch(upstream, {
      headers,
      method: request.method,
      redirect: 'manual',
    });

    const responseHeaders = new Headers(response.headers);
    // tgcloud.ai keeps the Mini App out of search engines. That's right for
    // the tgcloud.ai address, but pawan.dev itself should be indexed.
    responseHeaders.delete('x-robots-tag');

    // Keep visitors on pawan.dev when the origin redirects to itself.
    const location = responseHeaders.get('location');
    if (location) {
      const target = new URL(location, upstream);
      if (target.origin === origin.origin) {
        target.protocol = incoming.protocol;
        target.host = incoming.host;
        responseHeaders.set('location', target.toString());
      }
    }

    return new Response(response.body, {
      headers: responseHeaders,
      status: response.status,
      statusText: response.statusText,
    });
  },
};
