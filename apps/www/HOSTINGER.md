# Hosting pawan.dev on Hostinger

`.github/workflows/deploy-hostinger.yml` builds the static site
(`pnpm --filter www build:static`) and deploys `apps/www/out/` to the
`pawan.dev` website on Hostinger on every push to `main`, with the Hostinger
CLI (`hostinger up`). It can also be run by hand from the Actions tab. After
deploying it checks the home page on the Hostinger server directly, so it
works before DNS points at Hostinger.

## One-time setup

1. **API token.** In hPanel, go to Profile → API and create a token.
2. **Secret.** In this repository, go to Settings → Secrets and variables →
   Actions, and add it as `HOSTINGER_API_TOKEN`.
3. **Run the workflow.** Push to `main`, or go to Actions → "Deploy to
   Hostinger" → Run workflow.

## Switching DNS

The domain's DNS is at GoDaddy (`domaincontrol.com`). To move visitors to
Hostinger, point `pawan.dev` and `www` at the Hostinger server instead of
GitHub Pages, keep any MX and TXT records, then install SSL for the domain in
hPanel. Once the site is served from Hostinger, the GitHub Pages workflow can
be removed.
