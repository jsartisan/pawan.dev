import Link from "next/link";
import { Blog } from "@/entities/blog/model";
import { Card } from "@/shared/ui/card";

type BlogCardProps = {
  blog: Blog;
};

export function BlogCard({ blog }: BlogCardProps) {
  return (
    <Card className="flex items-center space-x-6 px-4 py-4 md:px-6" role="listitem">
      <div className="flex grow flex-col gap-2">
        <div className="space-y-1">
          <div className="flex flex-col space-y-2">
            <div className="text-2xl">{blog.emoji}</div>
            <div className="text-muted-foreground text-xs font-medium">{blog.published_at}</div>
            <Link className="text-base font-medium hover:underline" href={`${blog.path}`}>
              {blog.title}
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
