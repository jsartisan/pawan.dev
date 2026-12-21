import type { Metadata } from 'next';
import { PostList } from '@/components/PostList';
import { getAllPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Writing · Pawan Kumar',
  description: 'Notes on CSS, design systems and building for the web.',
  alternates: { canonical: '/blog' },
};

export default function BlogIndexPage() {
  return (
    <main className="portfolio-shell post-shell">
      <a className="post-back" href="/">
        ← Home
      </a>
      <header className="post-header">
        <h1>Writing</h1>
      </header>
      <PostList posts={getAllPosts()} />
    </main>
  );
}
