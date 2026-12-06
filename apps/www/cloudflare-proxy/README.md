# pawan.dev on Telegram, through Cloudflare

Telegram Serverless hosts the static site at `https://app<id>.tgcloud.ai/` but
can't serve a custom domain. This Cloudflare Worker sits on `pawan.dev` and
fetches every page from that address, so the site is hosted by Telegram while
visitors still see pawan.dev. Cloudflare's free plan covers it: DNS is free, and
Workers allow 100,000 requests a day.

What the Worker does (`worker.js`, tests in `worker.test.mjs`):

- forwards GET and HEAD with the path and query; anything else gets 405
- passes no cookies or auth headers to Telegram
- removes Telegram's `X-Robots-Tag`, so search engines index pawan.dev (the
  tgcloud.ai address keeps it, so it isn't indexed as a duplicate)
- rewrites redirects that point at tgcloud.ai back to pawan.dev
- answers 503 until `TGCLOUD_ORIGIN` is set

## Setup

1. **Deploy the site to Telegram** (needs Serverless in @BotFather):

   ```bash
   cd apps/www
   npx tgcloud login      # BotFather → your bot → Serverless → CLI Access
   pnpm deploy:telegram   # prints https://app<id>.tgcloud.ai/
   ```

   Open the printed address in a normal browser and check the site works.

2. **Move pawan.dev's DNS to Cloudflare.** In the Cloudflare dashboard, add
   the site `pawan.dev` on the Free plan, then change the nameservers at your
   domain registrar to the two Cloudflare gives you. Remove any existing
   `A`/`CNAME` record for `pawan.dev` itself that points at Vercel, because the
   Worker creates its own.

3. **Set the origin.** In `wrangler.toml`, replace
   `https://appXXXX.tgcloud.ai` with the address from step 1.

4. **Deploy the Worker:**

   ```bash
   cd apps/www/cloudflare-proxy
   npx wrangler login
   npx wrangler deploy
   ```

   `custom_domain = true` attaches it to pawan.dev and creates the DNS record.

5. **Check** `https://pawan.dev`, `https://pawan.dev/robots.txt` and
   `https://pawan.dev/sitemap.xml`. Then remove the domain from the Vercel
   project.

To add `www.pawan.dev`, add `{ pattern = "www.pawan.dev", custom_domain = true }`
to `routes`.

## Updating the site

Run `pnpm deploy:telegram` from `apps/www`. The Worker doesn't need
redeploying unless the tgcloud.ai address changes.
