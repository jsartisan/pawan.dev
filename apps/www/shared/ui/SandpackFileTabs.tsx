"use client";

import { cn } from "ui/lib/utils";
import { FileTabs } from "@codesandbox/sandpack-react";

/**
 * CSS overrides for Sandpack FileTabs component.
 * These target internal Sandpack class names to customize styling.
 */
const SANDPACK_FILE_TABS_STYLES = [
  // Remove focus outline from tab container
  "[&_.sp-tab-container:has(button:focus)]:outline-none!",
  "[&_.sp-tab-container]:pr-0!",
  // Typography
  "[&_.sp-tabs-scrollable-container]:text-sm!",
  // Height
  "[&_.sp-tabs]:h-10!",
  // Tab button spacing and colors
  "[&_.sp-tab-button]:px-3!",
  "[&_.sp-tab-button]:text-muted-foreground/80!",
  "[&_.sp-tab-button]:hover:text-foreground!",
  "[&_.sp-tab-button[data-active=true]]:text-foreground!",
].join(" ");

type SandpackFileTabsProps = {
  className?: string;
};

export function SandpackFileTabs({ className }: SandpackFileTabsProps) {
  return (
    <div className={cn(SANDPACK_FILE_TABS_STYLES, className)}>
      <FileTabs />
    </div>
  );
}
