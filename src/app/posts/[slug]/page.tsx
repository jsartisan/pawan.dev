import * as React from "react";
import { getMDXComponent } from "mdx-bundler/client";
import { Post } from "@/types";
import { CodePen } from "@/components/mdx/Codepen";
import { Playground } from "@/components/mdx/Playground";
import { HTMLCSSPlayground } from "@/components/mdx/HTMLCSSPlayground";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { getAllMdx, getMdxBySlug } from "@/lib/mdx";
import { Component } from "@/components/Component";

export async function generateStaticParams() {
  const posts = await getAllMdx<Post>("posts");

  const transformedPosts = posts.map((p) => ({
    slug: p.slug.replace("posts/", ""),
  }));

  return transformedPosts;
}

export default async function Post(params: any) {
  const { code, ...post } = await getMdxBySlug<Post>("posts", params.params.slug);

  // const content = await MDXRemote({
  //   source: post.content,
  //   components: {
  //     CodePen,
  //     Playground,
  //     HTMLCSSPlayground,
  //   },
  //   options: {
  //     mdxOptions: {
  //       remarkPlugins: [],
  //       rehypePlugins: [
  //         [
  //           rehypePrettyCode,
  //           {
  //             theme: "github-light",
  //           },
  //         ],
  //       ],
  //     },
  //   },
  // });

  return (
    <div>
      <h1 className="mt-8 text-6xl text-[color:var(--color-text)] mb-0">{post.title}</h1>
      <main className="">
        <Component code={code} />
      </main>
    </div>
  );
}

export async function generateMetadata({ params }: { params: any }) {
  const post = await getMdxBySlug<Post>("posts", params.slug);

  return { title: post.title };
}
