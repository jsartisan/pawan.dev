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

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getBlogBySlug(params.slug);

  return { title: post.title };
}
