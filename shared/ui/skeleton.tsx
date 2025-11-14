import { cn } from "@/shared/lib/helpers";

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("bg-background-secondary animate-pulse rounded-md", className)} {...props} />;
}

export { Skeleton };
