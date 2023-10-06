import React from "react";
import { Post } from "@/types";
import { getAllMdx } from "@/lib/mdx";
import PronouncePawan from "@/components/PronouncePawan";
import { Heading, Link, Stack, Text } from "@/components";

export default async function Home() {
  const posts = await getPosts();

  return (
    <Stack space="10">
      <div className="relative flex gap-4 mt-8 ">
        <Stack space="1">
          <div className="flex items-center gap-2">
            <Text variant="neutral">puh · vuhn ku · maar</Text>
            <PronouncePawan />
          </div>
          <Heading level="1">पवन कुमार</Heading>
          <Text variant="info">Software Engineer</Text>
          <Text>Just another guy who edit text files for living.</Text>
        </Stack>
        <div className="absolute right-0">
          <div className="relative">
            <div className="mandala-container">
              <img src="/mandala.svg" className="mandala animate-spin-slow" alt="" />
            </div>
            <img src="/avatar.png" alt="" width="300px" className="relative z-10" />
          </div>
        </div>
      </div>

      <div>
        <Stack space="4">
          <Heading level="2">Recent Posts</Heading>
          <div>
            <Stack as="ul" space="3">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link href={`${post.slug}`} key={`post.title`}>
                    {post.title}
                  </Link>
                </li>
              ))}
            </Stack>
          </div>
        </Stack>
      </div>
    </Stack>
  );
}

async function getPosts() {
  const posts = await getAllMdx<Post>("posts");

  return posts;
}
