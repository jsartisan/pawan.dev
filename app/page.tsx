import Link from "next/link";
import { getAllBlogs } from "@/db/blogs";
import { Hero } from "@/components/home/Hero";

export default async function Page() {
  const blogs = await getAllBlogs();

  return (
    <>
      <Hero />
      <section className="not-prose mt-10">
        <h2 className="text-2xl font-bold">Recent Posts</h2>
        <ul className="flex flex-col gap-4 py-4">
          {blogs.map((blog) => (
            <li key={blog.title} className="flex flex-col gap-1">
              <span className="flex items-center gap-2">
                <Link href={`${blog.path}`} className="text-base font-semibold underline">
                  {blog.title}
                </Link>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
