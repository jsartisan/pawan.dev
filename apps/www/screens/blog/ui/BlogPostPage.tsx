import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import type { Post } from "../lib/get-posts";

import { MdxContent } from "./MdxContent";

type BlogPostPageProps = {
  post: Post;
};

export function BlogPostPage({ post }: BlogPostPageProps) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8 px-6 py-16 md:py-24">
      {/* Back link */}
      <Link
        to="/"
        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm transition-colors"
      >
        <ArrowLeft className="size-3.5" />
      </Link>

      {/* Header */}
      <header className="flex flex-col gap-2">
        <h1 className="text-foreground text-2xl font-semibold">{post.title}</h1>
        {post.date && (
          <time className="text-muted-foreground text-sm tabular-nums">
            {new Date(post.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>
        )}
      </header>

      {/* Content */}
      <MdxContent content={post.content} />
    </div>
  );
}
