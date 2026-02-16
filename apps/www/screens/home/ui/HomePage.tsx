import Link from "next/link";

import type { PostMeta } from "~/screens/blog/lib/get-posts";

import { Hero } from "./Hero";

const PROJECTS = [
  {
    title: "Magnus UI",
    description: "Open source utility-first UI library for React Native.",
    url: "https://magnus-ui.com",
    icon: "/magnus-ui.svg",
  },
  {
    title: "Taki UI",
    description: "A UI library similar to shadcn, built with react-aria.",
    url: "https://taki-ui.com",
    icon: "/taki-ui.svg",
  },
  {
    title: "FrontendChallenges",
    description: "A site for frontend interview challenges, built with Next.js.",
    url: "https://frontend-challenges.com",
    icon: "/frontend-challenges.svg",
  },
  {
    title: "Frontend Coach",
    description: "Learn frontend development through interactive exercises.",
    url: "https://frontend-coach.com",
    icon: "/frontend-coach.svg",
  },
];

type HomePageProps = {
  posts: PostMeta[];
};

export function HomePage({ posts }: HomePageProps) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-16 md:py-24">
      <Hero />

      {/* Projects */}
      <div className="mt-8 flex flex-col gap-4">
        <h2 className="text-foreground text-base font-medium">Projects</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PROJECTS.map((project) => (
            <a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card border-border hover:border-foreground/20 flex flex-col overflow-hidden rounded-xl border transition-colors"
            >
              <div className="bg-muted/50 flex h-40 items-center justify-center">
                <div className="border-border bg-background flex size-14 items-center justify-center overflow-hidden rounded-xl border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={project.icon} alt="" width={28} height={28} className="size-7" />
                </div>
              </div>
              <div className="flex flex-col gap-1 px-5 pb-5 pt-4">
                <h3 className="text-card-foreground text-sm font-medium">{project.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">{project.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Blog */}
      {posts.length > 0 && (
        <div className="mt-8 flex flex-col gap-4">
          <h2 className="text-foreground text-base font-medium">Writing</h2>
          <div className="flex flex-col gap-1">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="hover:bg-muted -mx-3 flex flex-col gap-1 rounded-lg px-3 py-3 transition-colors"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-foreground text-base font-medium">{post.title}</h3>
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
        </div>
      )}
    </div>
  );
}
