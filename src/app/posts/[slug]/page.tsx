import * as React from "react";
import { Post } from "@/types";
import { getAllMdx, getMdxBySlug } from "@/lib/mdx";
import { Component } from "@/components/Component";
import { Heading, Stack } from "@/components";

export async function generateStaticParams() {
  const posts = await getAllMdx<Post>("posts");

  const transformedPosts = posts.map((p) => ({
    slug: p.slug.replace("posts/", ""),
  }));

  return transformedPosts;
}

export default async function Post(params: any) {
  const { code, ...post } = await getMdxBySlug<Post>("posts", params.params.slug);

  return (
    <div>
      <Heading level="1">{post.title}</Heading>
      <main className="">
        <Stack space="4">
          <Component code={code} />
        </Stack>
      </main>
    </div>
  );
}

export async function generateMetadata({ params }: { params: any }) {
  const post = await getMdxBySlug<Post>("posts", params.slug);

  return { title: post.title };
}
