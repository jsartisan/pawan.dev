import { getAllBlogs } from "@/entities/blog/api";
import { Footer } from "@/widgets/footer";
import { BlogList } from "@/features/blog-list";

export async function BlogListScreen() {
  const blogs = await getAllBlogs();

  return (
    <>
      <main className="h-full grow px-4 sm:px-6 md:order-1">
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col gap-2 space-y-2 pt-12">
            <div className="text-3xl font-bold">Blog</div>
            <div className="text-muted-foreground w-2/4 leading-relaxed">
              Learn about the latest frontend technologies and best practices.
            </div>
          </div>
          <div className="mt-10">
            <BlogList blogs={blogs} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
