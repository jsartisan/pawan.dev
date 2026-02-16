"use client";

import { tv, VariantProps } from "tailwind-variants";
import { Button as AriaButton, composeRenderProps, ButtonProps as RACButtonProps } from "react-aria-components";

import { Spinner } from "./Spinner";
import { focusRing } from "./lib/utils";

export interface ButtonProps extends RACButtonProps {
  /** @default 'default' */
  variant?: VariantProps<typeof buttonVariants>["variant"];
  /** @default 'default' */
  size?: VariantProps<typeof buttonVariants>["size"];
}

export const buttonVariants = tv({
  extend: focusRing,
  base: 'relative inline-flex shrink-0 cursor-default items-center justify-center gap-2 overflow-hidden rounded-xl border border-transparent text-sm font-medium whitespace-nowrap transition-all outline-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4',
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm **:data-icon:text-primary-foreground",
      destructive: "bg-destructive hover:bg-destructive/90 text-white **:data-icon:text-white",
      outline:
        "border-border bg-background hover:bg-accent hover:text-accent-foreground shadow-xs **:data-icon:text-accent-foreground",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 **:data-icon:text-secondary-foreground",
      ghost: "text-foreground hover:bg-accent hover:text-accent-foreground **:data-icon:text-foreground",
      link: "text-primary underline-offset-4 hover:underline",
    },
    size: {
      default: "h-9 px-4 py-2 has-[>svg]:px-3",
      xs: "h-7 gap-1.5 rounded-md px-2 has-[>svg]:px-2.5",
      sm: "h-8 gap-1.5 rounded-xl px-3 has-[>svg]:px-2.5",
      lg: "h-10 rounded-xl px-6 has-[>svg]:px-4",
      icon: "size-9",
      "icon-xs": "size-6 [&>svg]:size-3",
      "icon-sm": "size-8",
      "icon-lg": "size-10",
    },
    isDisabled: {
      true: "pointer-events-none opacity-50",
    },
    isPending: {
      true: "text-transparent",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export function Button(props: ButtonProps) {
  const { isPending } = props;

  return (
    <AriaButton
      {...props}
      className={composeRenderProps(props.className, (className, renderProps) =>
        buttonVariants({
          ...renderProps,
          variant: props.variant,
          size: props.size,
          className,
        }),
      )}
    >
      {composeRenderProps(props.children, (children) => (
        <>
          {isPending && (
            <span className="absolute inset-0 flex items-center justify-center" data-icon>
              <Spinner />
            </span>
          )}
          {children}
        </>
      ))}
    </AriaButton>
  );
}
