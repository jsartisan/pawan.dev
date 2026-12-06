import type { MetadataRoute } from 'next';
import { getBaseUrl } from '../lib/site-url';

// Next.js serves this at `/sitemap.xml`. The site is a single static page, so
// the sitemap lists just the homepage; add an entry here when a route is added.
// Rendered once at build time, which `pnpm build:static` (output: 'export')
// requires; the content only depends on build-time env anyway.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: getBaseUrl(), lastModified: new Date(), priority: 1.0 }];
}
