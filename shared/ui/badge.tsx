import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/lib/helpers";

const badgeVariants = cva(
  "inline-flex items-center w-max rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-secondary text-secondary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        tertiary: "border-transparent text-foreground",
        destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
        outline: "text-foreground",
        easy: "border-transparent bg-green-100 text-green-900 dark:bg-green-900/20 dark:text-green-400",
        medium: "border-transparent bg-orange-100 text-orange-900 dark:bg-orange-900/20 dark:text-orange-400",
        hard: "border-transparent bg-red-100 text-red-900 dark:bg-red-900/20 dark:text-red-400",
        question: "border-transparent bg-purple-100 text-purple-900 dark:bg-purple-900/20 dark:text-purple-400",
        quiz: "border-transparent bg-orange-100 text-orange-900 dark:bg-orange-900/20 dark:text-orange-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
