// Run with `pnpm test:proxy` (node --test). Stubs the global fetch the Worker
// uses to reach tgcloud.ai.
import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import worker from './worker.js';

const env = { TGCLOUD_ORIGIN: 'https://app123.tgcloud.ai' };
const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

function stubOrigin(respond) {
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ init, url: String(url) });
    return respond(String(url), init);
  };
  return calls;
}

test('forwards the path and query to the tgcloud.ai origin', async () => {
  const calls = stubOrigin(
    () =>
      new Response('<h1>hi</h1>', { headers: { 'content-type': 'text/html' } }),
  );
  const res = await worker.fetch(
    new Request('https://pawan.dev/images/a.png?v=2', {
      headers: { accept: 'image/*', authorization: 'secret', cookie: 'a=b' },
    }),
    env,
  );
  assert.equal(res.status, 200);
  assert.equal(await res.text(), '<h1>hi</h1>');
  assert.equal(calls[0].url, 'https://app123.tgcloud.ai/images/a.png?v=2');
  assert.equal(calls[0].init.headers.get('accept'), 'image/*');
  assert.equal(calls[0].init.headers.get('authorization'), null);
  assert.equal(calls[0].init.headers.get('cookie'), null);
});

test('removes X-Robots-Tag so pawan.dev can be indexed', async () => {
  stubOrigin(
    () =>
      new Response('ok', {
        headers: { 'cache-control': 'max-age=60', 'x-robots-tag': 'noindex' },
      }),
  );
  const res = await worker.fetch(new Request('https://pawan.dev/'), env);
  assert.equal(res.headers.get('x-robots-tag'), null);
  assert.equal(res.headers.get('cache-control'), 'max-age=60');
});

test('rewrites redirects that point back at the origin', async () => {
  stubOrigin(
    () =>
      new Response(null, {
        headers: { location: 'https://app123.tgcloud.ai/about/' },
        status: 301,
      }),
  );
  const res = await worker.fetch(new Request('https://pawan.dev/about'), env);
  assert.equal(res.status, 301);
  assert.equal(res.headers.get('location'), 'https://pawan.dev/about/');
});

test('leaves redirects to other sites alone', async () => {
  stubOrigin(
    () =>
      new Response(null, {
        headers: { location: 'https://github.com/jsartisan' },
        status: 302,
      }),
  );
  const res = await worker.fetch(new Request('https://pawan.dev/gh'), env);
  assert.equal(res.headers.get('location'), 'https://github.com/jsartisan');
});

test('passes 404s through', async () => {
  stubOrigin(() => new Response('not found', { status: 404 }));
  const res = await worker.fetch(new Request('https://pawan.dev/nope'), env);
  assert.equal(res.status, 404);
});

test('refuses methods other than GET and HEAD', async () => {
  const calls = stubOrigin(() => new Response('ok'));
  const res = await worker.fetch(
    new Request('https://pawan.dev/', { body: 'x', method: 'POST' }),
    env,
  );
  assert.equal(res.status, 405);
  assert.equal(calls.length, 0);
});

test('answers 503 until the origin is configured', async () => {
  const calls = stubOrigin(() => new Response('ok'));
  const res = await worker.fetch(new Request('https://pawan.dev/'), {
    TGCLOUD_ORIGIN: 'https://appXXXX.tgcloud.ai',
  });
  assert.equal(res.status, 503);
  assert.equal(calls.length, 0);
});
