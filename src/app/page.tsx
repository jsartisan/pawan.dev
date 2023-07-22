import React from "react";
import { getAllMdx } from "@/lib/mdx";
import Link from "next/link";
import { Post } from "@/types";

export default async function Home() {
  const posts = await getPosts();

  console.log({ posts });
  return (
    <>
      <div className="flex flex-col gap-4 mt-8 not-prose">
        <span className="text-sm text-gray-500">puh · vuhn ku · maar</span>
        <h1 className="text-5xl font-bold not-prose">पवन कुमार</h1>
        <p className="text-blue-600 text-md">Software Engineer</p>
        <p className="text-base">Just another guy who edit text files for living.</p>
      </div>

      <section className="mt-10 not-prose">
        <h2 className="text-2xl font-bold">Recent Posts</h2>
        <ul className="flex flex-col gap-4 py-4">
          {posts.map((post) => (
            <li key={post.slug} className="flex flex-col gap-1">
              <span className="flex items-center gap-2">
                <Link href={`${post.slug}`} className="font-semibold underline">
                  {post.title}
                </Link>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export async function getPosts() {
  const posts = await getAllMdx<Post>("posts");

  return posts;
}
