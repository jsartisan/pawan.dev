import type { MetadataRoute } from 'next';
import { getBaseUrl } from '../lib/site-url';

// Next.js serves this at `/sitemap.xml`. The site is a single static page, so
// the sitemap lists just the homepage; add an entry here when a route is added.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: getBaseUrl(), lastModified: new Date(), priority: 1.0 }];
}
