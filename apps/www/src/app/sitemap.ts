import type { MetadataRoute } from 'next';
import { getAllPosts } from '../lib/blog';
import { getBaseUrl } from '../lib/site-url';

// Next.js serves this at `/sitemap.xml`: the homepage, the blog index and every
// post. Add an entry here when another route is added.
// Rendered once at build time, which `pnpm build:static` (output: 'export')
// requires; the content only depends on build-time env anyway.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getBaseUrl();
  return [
    { url: base, lastModified: new Date(), priority: 1.0 },
    { url: `${base}/blog`, lastModified: new Date(), priority: 0.7 },
    ...getAllPosts().map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: post.date ? new Date(post.date) : new Date(),
      priority: 0.6,
    })),
  ];
}
