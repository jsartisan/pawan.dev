import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PostBody } from '@/components/PostBody';
import { formatPostDate, getAllSlugs, getPost } from '@/lib/blog';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: `${post.title} · Pawan Kumar`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      url,
      publishedTime: post.date,
    },
    twitter: {
      card: 'summary',
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return (
    <main className="portfolio-shell post-shell">
      <a className="post-back" href="/blog">
        ← Writing
      </a>
      <header className="post-header">
        <h1>{post.title}</h1>
        {post.date ? (
          <time dateTime={post.date}>{formatPostDate(post.date, 'long')}</time>
        ) : null}
      </header>
      <PostBody blocks={post.blocks} />
    </main>
  );
}
