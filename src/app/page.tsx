import React from "react";
import { Post } from "@/types";
import { getAllMdx } from "@/lib/mdx";
import PronouncePawan from "@/components/PronouncePawan";
import { Heading, Link, Stack, Text, Cluster, Mascot } from "@/components";

export default async function Home() {
  const posts = await getPosts();

  return (
    <Stack space="10">
      <div style={{ position: "relative" }}>
        <Cluster justify="space-between">
          <div style={{ position: "relative", zIndex: 100 }}>
            <Stack space="3">
              <Cluster align="center" space="3">
                <Text color="neutral">puh · vuhn ku · maar</Text>
                <PronouncePawan />
              </Cluster>
              <Heading level="1" style={{ marginTop: "8px" }}>
                पवन कुमार
              </Heading>
              <Text color="accent">Software Engineer</Text>
              <Text>Just another guy who edit text files for living.</Text>
            </Stack>
          </div>
          <Mascot />
        </Cluster>
      </div>

      <Stack space="4">
        <Heading level="2">Recent Posts</Heading>
        <Stack as="ul" space="4">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`${post.slug}`} key={`post.title`}>
                {post.title}
              </Link>
            </li>
          ))}
        </Stack>
      </Stack>
    </Stack>
  );
}

async function getPosts() {
  const posts = await getAllMdx<Post>("posts");

  return posts;
}
