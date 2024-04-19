import { cn } from "@/utils/helpers";

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("animate-pulse rounded-md bg-background-secondary", className)} {...props} />;
}

export { Skeleton };
