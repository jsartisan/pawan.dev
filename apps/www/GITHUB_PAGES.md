# Hosting pawan.dev on GitHub Pages

`.github/workflows/deploy-pages.yml` builds the static site
(`pnpm --filter www build:static`) and deploys `apps/www/out/` to GitHub Pages
on every push to `main`. It can also be run by hand from the Actions tab.

## One-time setup

1. **Plan.** This repository is private. Pages on a private repository needs
   GitHub Pro (or Team). Otherwise, make the repository public. The site
   itself is public either way.
2. **Turn on Pages.** Go to Settings → Pages → Build and deployment → Source,
   and choose **GitHub Actions**.
3. **Verify the domain (recommended).** In your account settings, go to
   Settings → Pages → Add a domain, enter `pawan.dev`, and add the TXT record
   it shows at your DNS provider. This stops anyone else claiming the domain
   on GitHub Pages.
4. **Run the workflow.** Push to `main`, or go to Actions → "Deploy to GitHub
   Pages" → Run workflow. The site then appears at the address Settings →
   Pages shows.
5. **Set the custom domain.** In Settings → Pages → Custom domain, enter
   `pawan.dev` and save.
6. **Change DNS** at your DNS provider. Remove the records that point
   `pawan.dev` and `www` at Vercel, then add:

   | Type  | Name  | Value                 |
   | ----- | ----- | --------------------- |
   | A     | `@`   | `185.199.108.153`     |
   | A     | `@`   | `185.199.109.153`     |
   | A     | `@`   | `185.199.110.153`     |
   | A     | `@`   | `185.199.111.153`     |
   | AAAA  | `@`   | `2606:50c0:8000::153` |
   | AAAA  | `@`   | `2606:50c0:8001::153` |
   | AAAA  | `@`   | `2606:50c0:8002::153` |
   | AAAA  | `@`   | `2606:50c0:8003::153` |
   | CNAME | `www` | `jsartisan.github.io` |

7. **Turn on HTTPS.** Once the DNS check in Settings → Pages passes (this can
   take up to a day), tick **Enforce HTTPS**.
8. **Remove the domain from the Vercel project**, so Vercel stops claiming it.

## Updating the site

Merge to `main`. The workflow redeploys automatically.
