"use client";

import type { ComponentProps } from "react";

import { composeRenderProps } from "react-aria-components";

import { cn } from "./lib/utils";
import { Button, type ButtonProps } from "./Button";
import { Tooltip, TooltipTrigger } from "./Tooltip";

export type ActionsProps = ComponentProps<"div">;

export const Actions = ({ children, className, ...props }: ActionsProps) => (
  <div className={cn("flex items-center gap-1", className)} {...props}>
    {children}
  </div>
);

export type ActionProps = ButtonProps & {
  tooltip?: string;
  label?: string;
};

export const Action = ({
  children,
  className,
  label,
  size = "sm",
  tooltip,
  variant = "ghost",
  ...props
}: ActionProps) => {
  if (tooltip) {
    return (
      <TooltipTrigger>
        <Button
          className={cn("text-muted-foreground hover:text-foreground relative size-9 p-1.5", className)}
          size={size}
          type="button"
          variant={variant}
          {...props}
        >
          {composeRenderProps(children, (children) => (
            <>
              {children}
              <span className="sr-only">{label || tooltip}</span>
            </>
          ))}
        </Button>
        <Tooltip>{tooltip}</Tooltip>
      </TooltipTrigger>
    );
  }

  return (
    <Button
      className={cn("text-muted-foreground hover:text-foreground relative size-9 p-1.5", className)}
      size={size}
      type="button"
      variant={variant}
      {...props}
    >
      {composeRenderProps(children, (children) => (
        <>
          {children}
          <span className="sr-only">{label || tooltip}</span>
        </>
      ))}
    </Button>
  );
};
