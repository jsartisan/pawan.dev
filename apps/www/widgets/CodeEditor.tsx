"use client";

import { cn } from "ui/lib/utils";
import { useTheme } from "~/shared/context/ThemeProvider";
import { useMemo, useState } from "react";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "ui/Resizable";
import { SandpackConsole, SandpackPreview, SandpackProvider } from "@codesandbox/sandpack-react";

import { RefreshButton } from "~/shared/ui/RefreshButton";
import { SandpackMonacoEditor } from "~/shared/ui/SandpackMonacoEditor";
import { TEMPLATES, getSandpackTheme, type SupportedTemplates, type CodeFile } from "~/shared/config/sandpack";

/** External CDN resources for the sandbox */
const EXTERNAL_RESOURCES = ["https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"];

/**
 * CSS overrides for SandpackPreview component.
 * Targets internal Sandpack class names to customize iframe sizing.
 */
const SANDPACK_PREVIEW_STYLES = [
  "h-full!",
  "[&_.sp-preview-iframe]:min-h-0!",
  "[&_.sp-preview-iframe]:flex-auto!",
  "[&_.sp-preview-iframe]:block",
].join(" ");

/**
 * CSS overrides for SandpackConsole component.
 * Includes empty state placeholder styling.
 */
const SANDPACK_CONSOLE_STYLES = [
  "h-full!",
  "absolute!",
  "inset-0",
  // Empty state placeholder
  "[&_.sp-console-list]:empty:before:absolute!",
  "[&_.sp-console-list]:empty:before:inset-0!",
  "[&_.sp-console-list]:empty:before:content-['No_console_output']!",
  "[&_.sp-console-list]:empty:before:text-muted-foreground/80!",
  "[&_.sp-console-list]:empty:before:flex!",
  "[&_.sp-console-list]:empty:before:items-center!",
  "[&_.sp-console-list]:empty:before:justify-center!",
].join(" ");

type PreviewTab = "result" | "console";

type CodeEditorProps = {
  /** Template to use */
  template: SupportedTemplates;
  /** Files to override/add to the template */
  files?: Record<string, CodeFile>;
  /** Whether to show the code editor panel */
  showCode?: boolean;
  /** Whether to show line numbers in the editor */
  showLineNumbers?: boolean;
  /** Default size of the editor panel (percentage) */
  editorSize?: number;
  /** Height of the editor container */
  height?: string;
  /** Additional class name for the panel group */
  className?: string;
  /** Key to force remount (useful when switching templates) */
  editorKey?: string;
  /** Callback when files change (debounced). Only called if provided. */
  onFilesChange?: (files: Record<string, CodeFile>) => void;
};

export function CodeEditor({
  className,
  editorKey,
  editorSize = 55,
  files,
  height = "100%",
  onFilesChange,
  showCode = true,
  showLineNumbers = true,
  template,
}: CodeEditorProps) {
  const { resolvedTheme } = useTheme();
  const [previewTab, setPreviewTab] = useState<PreviewTab>("result");

  const templateConfig = TEMPLATES[template];
  const isStatic = template === ("static" as SupportedTemplates);

  // Merge template files with provided files
  const allFiles = useMemo(
    () => ({
      ...templateConfig?.files,
      ...files,
    }),
    [templateConfig?.files, files],
  );

  const theme = useMemo(() => getSandpackTheme(resolvedTheme), [resolvedTheme]);

  if (!templateConfig) {
    return (
      <div className="border-destructive bg-destructive/10 rounded border p-4 text-sm">
        Unknown template: {template}
      </div>
    );
  }

  return (
    <SandpackProvider
      key={editorKey}
      files={allFiles}
      className="flex-1! min-h-0! grid! h-full rounded-lg"
      customSetup={isStatic ? undefined : {}}
      template={isStatic ? "static" : undefined}
      theme={theme}
      options={{ externalResources: EXTERNAL_RESOURCES }}
    >
      <ResizablePanelGroup className={cn("min-h-0 flex-1 overflow-hidden rounded-lg border", className)} style={{ height }}>
        {/* Code Editor Panel */}
        {showCode && (
          <>
            <ResizablePanel defaultSize={editorSize} minSize={25} className="flex min-w-0 flex-col">
              <SandpackMonacoEditor
                showLineNumbers={showLineNumbers}
                className="min-h-0 flex-1"
                onFilesChange={onFilesChange}
              />
            </ResizablePanel>
            <ResizableHandle className="data-[separator=hover]:bg-primary data-[separator=active]:bg-primary relative z-10" />
          </>
        )}

        {/* Preview Panel */}
        <ResizablePanel defaultSize={showCode ? 100 - editorSize : 100} minSize={25} className="flex min-w-0 flex-col">
          {/* Preview Tabs Header */}
          <div className="bg-card flex h-10 items-center justify-between border-b px-2">
            <div className="flex">
              <button
                onClick={() => setPreviewTab("result")}
                className={cn(
                  "px-3 py-2 text-sm transition-colors",
                  previewTab === "result" ? "text-foreground" : "text-muted-foreground/80 hover:text-foreground",
                )}
              >
                Result
              </button>
              <button
                onClick={() => setPreviewTab("console")}
                className={cn(
                  "px-3 py-2 text-sm transition-colors",
                  previewTab === "console" ? "text-foreground" : "text-muted-foreground/80 hover:text-foreground",
                )}
              >
                Console
              </button>
            </div>
            <RefreshButton />
          </div>

          {/* Preview Content */}
          <div className="bg-card flex-1 p-1">
            <div className="relative h-full min-h-0 flex-1 overflow-hidden">
              <SandpackPreview
                showOpenInCodeSandbox={false}
                showRefreshButton={false}
                className={cn(SANDPACK_PREVIEW_STYLES, previewTab !== "result" && "hidden")}
              />
              <SandpackConsole className={cn(SANDPACK_CONSOLE_STYLES, previewTab !== "console" && "hidden!")} />
            </div>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </SandpackProvider>
  );
}
