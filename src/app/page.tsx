import React from "react";
import Link from "next/link";
import { Post } from "@/types";
import { getAllMdx } from "@/lib/mdx";
import PronouncePawan from "@/components/PronouncePawan";

export default async function Home() {
  const posts = await getPosts();

  return (
    <>
      <div className="relative flex gap-4 mt-8 not-prose">
        <div className="flex flex-col flex-grow gap-2 mt-8 not-prose">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">puh · vuhn ku · maar</span>
            <PronouncePawan />
          </div>
          <h1 className="text-5xl font-bold not-prose">पवन कुमार</h1>
          <p className="text-blue-600 text-md">Software Engineer</p>
          <p className="text-base">Just another guy who edit text files for living.</p>
        </div>
        <div className="absolute right-0">
          <div className="relative">
            <div className="mandala-container">
              <img src="/mandala.svg" className="mandala animate-spin-slow" alt="" />
            </div>
            <img src="/avatar.png" alt="" width="300px" className="relative z-10" />
          </div>
        </div>
      </div>

      <section className="mt-20 not-prose">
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

async function getPosts() {
  const posts = await getAllMdx<Post>("posts");

  return posts;
}
