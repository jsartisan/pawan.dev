import { createFileRoute, notFound } from "@tanstack/react-router";

import { BlogPostPage, getPost } from "~/screens/blog";

export const Route = createFileRoute("/_default/blog/$slug")({
  loader: async ({ params }) => {
    const post = await getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.post.title ?? "Blog" },
      {
        name: "description",
        content: loaderData?.post.description ?? "",
      },
    ],
  }),
  component: BlogPostRoute,
  notFoundComponent: () => (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 px-4">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-muted-foreground text-center">
        The post you&apos;re looking for doesn&apos;t exist.
      </p>
    </div>
  ),
});

function BlogPostRoute() {
  const { post } = Route.useLoaderData();
  return <BlogPostPage post={post} />;
}
