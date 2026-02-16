import { HomePage } from "~/screens/home";
import { getAllPosts } from "~/screens/blog";

export const dynamic = "force-static";

export default async function Page() {
  const posts = await getAllPosts();
  return <HomePage posts={posts} />;
}
