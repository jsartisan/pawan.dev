# Kite Next.js site (export)

This folder holds the code of the "Pawan Kumar" website as it stands on Main in Kite
(Next.js App Router with an embedded Payload CMS). It is a standalone project that sits
beside the existing TanStack app in `apps/www`; nothing in `apps/www` or in the repository
root was changed.

## Working with it

- It is intentionally outside the `apps/**` and `packages/**` workspace globs so the root
  `pnpm install` and `turbo build` are unaffected. Install it on its own:
  `cd kite-nextjs && pnpm install --ignore-workspace`.
- Dependencies under the `@appsmithorg` scope come from GitHub Packages (see `.npmrc`), so
  installing needs a GitHub token that can read those packages.

## What is not in this folder

- Live page content is stored in Kite's hosted CMS database, not in the repository. `seed.json`
  is the starting content the site was created with; it can trail edits made later in the
  Kite Content tab (for example, a project title was edited to "Frontend Challenges" in Kite,
  while `seed.json` still reads "FrontendChallenges").
- Runtime configuration (database connection, CMS secret, Kite platform credentials) is held
  by Kite and is not exported. Running the site outside Kite needs your own Postgres database
  and secrets, and the Kite-specific admin/platform routes will not work there.
- The `pawan.dev` domain and the deployed site stay on Kite; this folder does not deploy anything.
