import * as React from "react";
import { getAllBlogs, getBlogBySlug } from "@/entities/blog/api";
import { BlogView } from "@/features/blog-view";

export async function generateStaticParams() {
  const posts = await getAllBlogs();

  const transformedPosts = posts.map((p) => ({
    slug: p.slug,
  }));

  return transformedPosts;
}

type BlogDetailScreenProps = {
  slug: string;
};

export async function BlogDetailScreen({ slug }: BlogDetailScreenProps) {
  const blog = await getBlogBySlug(slug);

  return <BlogView blog={blog} />;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  return { title: post.title };
}
