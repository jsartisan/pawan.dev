"use client";

import { useMemo } from "react";
import { cn } from "ui/lib/utils";
import { Streamdown } from "streamdown";

import { SandpackBlock } from "~/shared/ui/SandpackBlock";
import { parseSandpackBlocks } from "~/shared/lib/parseSandpackBlocks";

type MdxContentProps = {
  content: string;
};

const STREAMDOWN_STYLES = [
  "not-prose size-full [&>*:first-child]:mt-0 [&>*:last-child]:mb-0",
  // Code block styles
  "[&_[data-streamdown=code-block]_pre]:my-0 [&_[data-streamdown=code-block]_pre]:font-mono",
  "[&_[data-streamdown=code-block]]:bg-muted",
  // Code block header
  "[&_[data-streamdown=code-block-header]]:py-1",
  // Inline code
  "[&_code]:font-mono",
  "[&>*:first-child]:mt-0 [&>*:last-child]:mb-0",
].join(" ");

export function MdxContent({ content }: MdxContentProps) {
  const blocks = useMemo(() => parseSandpackBlocks(content), [content]);

  return (
    <article className={cn(STREAMDOWN_STYLES)}>
      {blocks.map((block, i) => {
        if (block.type === "text") {
          return (
            <Streamdown key={i} mode="static" className="prose prose-neutral dark:prose-invert max-w-none">
              {block.content}
            </Streamdown>
          );
        }

        if (block.type === "sandpack") {
          return <SandpackBlock key={i} template={block.data.template} files={block.data.files} />;
        }

        return null;
      })}
    </article>
  );
}
