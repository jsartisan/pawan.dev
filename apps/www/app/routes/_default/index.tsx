import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "~/screens/home";
import { getAllPosts } from "~/screens/blog";

export const Route = createFileRoute("/_default/")({
  loader: async () => {
    const posts = await getAllPosts();
    return { posts };
  },
  component: HomeRoute,
});

function HomeRoute() {
  const { posts } = Route.useLoaderData();
  return <HomePage posts={posts} />;
}
