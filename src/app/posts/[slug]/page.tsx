import React from "react";
import { Post } from "@/types";
import { CodePen } from "@/components/mdx/Codepen";
import { Playground } from "@/components/mdx/Playground";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { getAllMdx, getMdxBySlug } from "@/lib/mdx";

export async function generateStaticParams() {
  const posts = await getAllMdx<Post>("posts");

  const transformedPosts = posts.map((p) => ({
    slug: p.slug.replace("posts/", ""),
  }));

  return transformedPosts;
}

export default async function Post(params: any) {
  const post = await getMdxBySlug<Post>("posts", params.params.slug);

  const content = await MDXRemote({
    source: post.content,
    components: {
      CodePen,
      Playground,
    },
    options: {
      mdxOptions: {
        remarkPlugins: [],
        rehypePlugins: [rehypePrettyCode],
      },
    },
  });

  return (
    <div>
      <h1 className="mt-8">{post.title}</h1>
      <main>{content}</main>
    </div>
  );
}

export async function generateMetadata({ params }: { params: any }) {
  const post = await getMdxBySlug<Post>("posts", params.slug);

  return { title: post.title };
}
