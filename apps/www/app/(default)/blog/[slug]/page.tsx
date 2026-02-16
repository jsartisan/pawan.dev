import { notFound } from "next/navigation";

import { BlogPostPage, getAllSlugs, getPost } from "~/screens/blog";

export const dynamic = "force-static";

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function Page(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const post = await getPost(slug);

  if (!post) notFound();

  return <BlogPostPage post={post} />;
}
