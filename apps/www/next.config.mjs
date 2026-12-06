import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = path.dirname(fileURLToPath(import.meta.url));

// The protected route `src/app/api/v1/kite-platform/[...path]/route.ts` still
// imports this specifier from a package that is no longer installed. Resolve it
// to a local handler that answers 404 (see src/lib/kite-platform-retired.ts).
// Remove with the route file once the protected-file change is approved.
const RETIRED_PLATFORM_SPECIFIER =
  '@appsmithorg/template-backend/next/kite-platform';
const retiredPlatformHandler = path.join(
  dirname,
  'src',
  'lib',
  'kite-platform-retired.ts',
);

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The workspace's hoisted install lives at the repository root, so file
  // tracing for the deployed bundle starts there.
  outputFileTracingRoot: path.join(dirname, '..', '..'),
  reactStrictMode: true,
  // `pnpm build:static` sets this to emit plain files in `out/` (see
  // scripts/build-static.mjs). Regular builds are unaffected.
  ...(process.env.STATIC_EXPORT === '1' ? { output: 'export' } : {}),
  turbopack: {
    resolveAlias: {
      [RETIRED_PLATFORM_SPECIFIER]: './src/lib/kite-platform-retired.ts',
    },
  },
  webpack(config) {
    config.resolve.alias = {
      ...config.resolve.alias,
      [RETIRED_PLATFORM_SPECIFIER]: retiredPlatformHandler,
    };
    return config;
  },
  devIndicators: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
