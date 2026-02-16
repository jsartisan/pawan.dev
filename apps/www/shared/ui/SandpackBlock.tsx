"use client";

import { Icon } from "ui/Icon";
import { useState } from "react";
import { cn } from "ui/lib/utils";
import { Button } from "ui/Button";
import { Tooltip, TooltipTrigger } from "ui/Tooltip";
import { Code2, ListOrderedIcon, Maximize2, Minimize2, Play } from "lucide-react";

import { CodeEditor } from "~/widgets/CodeEditor";
import { type SupportedTemplates, type CodeFile } from "~/shared/config/sandpack";

type SandpackBlockProps = {
  template: SupportedTemplates;
  files: Record<string, CodeFile>;
  className?: string;
};

export function SandpackBlock(props: SandpackBlockProps) {
  const { className, files, template = "vanilla" } = props;
  const [showCode, setShowCode] = useState(false);
  const [showLineNumbers, setShowLineNumbers] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  return (
    <div
      className={cn(
        "not-prose bg-muted flex flex-col overflow-hidden rounded-xl p-1 pt-0",
        isFullscreen ? "z-100 fixed inset-0 my-0 rounded-none" : "my-4 max-h-[1000px]",
        className,
      )}
      data-fullscreen={isFullscreen}
    >
      {/* Header */}
      <header className="min-h-auto flex flex-shrink-0 items-center justify-between px-3 py-1.5">
        <div className="box-trim flex items-center gap-2 text-sm font-medium">
          <Icon icon={Play} size="xs" /> Code Playground
        </div>
        <div className="flex items-center gap-0.5">
          {showCode && (
            <TooltipTrigger>
              <Button
                variant="ghost"
                size="icon-xs"
                className={cn(showLineNumbers && "bg-accent")}
                onPress={() => setShowLineNumbers(!showLineNumbers)}
                aria-label={showLineNumbers ? "Hide line numbers" : "Show line numbers"}
              >
                <Icon icon={ListOrderedIcon} size="xs" />
              </Button>
              <Tooltip>{showLineNumbers ? "Hide line numbers" : "Show line numbers"}</Tooltip>
            </TooltipTrigger>
          )}
          <TooltipTrigger>
            <Button
              variant="ghost"
              size="icon-xs"
              onPress={() => setShowCode(!showCode)}
              aria-label={showCode ? "Hide code" : "Show code"}
              className={cn(showCode && "bg-accent")}
            >
              <Icon icon={Code2} size="xs" />
            </Button>
            <Tooltip>{showCode ? "Hide code" : "Show code"}</Tooltip>
          </TooltipTrigger>
          <TooltipTrigger>
            <Button
              variant="ghost"
              size="icon-xs"
              onPress={() => setIsFullscreen(!isFullscreen)}
              aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              className={cn(isFullscreen && "bg-accent")}
            >
              <Icon icon={isFullscreen ? Minimize2 : Maximize2} size="xs" />
            </Button>
            <Tooltip>{isFullscreen ? "Exit fullscreen" : "Fullscreen"}</Tooltip>
          </TooltipTrigger>
        </div>
      </header>

      <CodeEditor
        template={template}
        files={files}
        showCode={showCode}
        showLineNumbers={showLineNumbers}
        editorSize={60}
        height={isFullscreen ? "100%" : "auto"}
      />
    </div>
  );
}
