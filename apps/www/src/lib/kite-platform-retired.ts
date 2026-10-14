// Stand-in handler for `/api/v1/kite-platform/*`.
//
// That route used to re-export the Kite platform API from the private
// `@appsmithorg/template-backend` package (platform-hosted CMS handoff,
// telemetry and asset endpoints). The package is no longer a dependency: this
// site is deployed from its own repository, so no Kite platform calls it.
//
// `src/app/api/v1/kite-platform/[...path]/route.ts` is a protected file and
// still imports the old specifier; `next.config.mjs` and `tsconfig.json` map
// that one specifier to this module. Every request gets a plain 404 and no
// protected content is served. Delete the route file together with that alias
// (`next.config.mjs` `turbopack.resolveAlias` / `webpack`, `tsconfig.json`
// `paths`) and this file once the protected-file change is approved.
function notFound(): Response {
  return Response.json({ error: 'not_found' }, { status: 404 });
}

export function GET(): Response {
  return notFound();
}

export function POST(): Response {
  return notFound();
}
