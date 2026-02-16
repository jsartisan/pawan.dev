import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogPostPage, getAllSlugs, getPost } from "~/screens/blog";

export const dynamic = "force-static";

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPost(slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
  };
}

export default async function Page(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const post = await getPost(slug);

  if (!post) notFound();

  return <BlogPostPage post={post} />;
}
