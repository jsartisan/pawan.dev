import { Link } from "@tanstack/react-router";

import type { PostMeta } from "../lib/get-posts";

type BlogListPageProps = {
  posts: PostMeta[];
};

export function BlogListPage({ posts }: BlogListPageProps) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8 px-6 py-16 md:py-24">
      <div>
        <h1 className="text-foreground text-2xl font-semibold">Blog</h1>
        <p className="text-muted-foreground mt-1 text-base">Thoughts on frontend development, design, and creative coding.</p>
      </div>

      {posts.length === 0 ? (
        <p className="text-muted-foreground text-sm">No posts yet.</p>
      ) : (
        <div className="flex flex-col gap-1">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="hover:bg-muted -mx-3 flex flex-col gap-1 rounded-lg px-3 py-3 transition-colors"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-foreground text-base font-medium">{post.title}</h2>
                {post.date && (
                  <time className="text-muted-foreground shrink-0 text-sm tabular-nums">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                )}
              </div>
              {post.description && <p className="text-muted-foreground text-sm">{post.description}</p>}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
