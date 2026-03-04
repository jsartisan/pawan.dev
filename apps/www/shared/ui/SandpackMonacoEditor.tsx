"use client";

import { useRef } from "react";
import { cn } from "ui/lib/utils";
import { useTheme } from "~/shared/context/ThemeProvider";
import Editor from "@monaco-editor/react";
import { SandpackStack, useActiveCode, useSandpack } from "@codesandbox/sandpack-react";

import type { CodeFile } from "~/shared/config/sandpack";

import { SandpackFileTabs } from "./SandpackFileTabs";

type SandpackMonacoEditorProps = {
  className?: string;
  showLineNumbers?: boolean;
  /** Called when files change (debounced internally) */
  onFilesChange?: (files: Record<string, CodeFile>) => void;
  /** Debounce delay in ms (default 1500) */
  debounceMs?: number;
};

export function SandpackMonacoEditor({
  className,
  showLineNumbers = true,
  onFilesChange,
  debounceMs = 1500,
}: SandpackMonacoEditorProps) {
  const { code, updateCode } = useActiveCode();
  const { sandpack } = useSandpack();
  const { resolvedTheme } = useTheme();

  // Refs for debouncing - won't cause re-renders
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const onFilesChangeRef = useRef(onFilesChange);
  onFilesChangeRef.current = onFilesChange;

  const getLanguage = (filePath: string) => {
    const ext = filePath.split(".").pop()?.toLowerCase();
    const languageMap: Record<string, string> = {
      js: "javascript",
      jsx: "javascript",
      ts: "typescript",
      tsx: "typescript",
      css: "css",
      html: "html",
      json: "json",
      md: "markdown",
    };
    return languageMap[ext || ""] || "javascript";
  };

  const handleChange = (value: string | undefined) => {
    // Update Sandpack's internal state immediately
    updateCode(value || "");

    // Debounce the external save callback
    if (onFilesChangeRef.current) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        // Get current files from Sandpack and create a clean copy
        const files: Record<string, CodeFile> = {};
        for (const [path, file] of Object.entries(sandpack.files)) {
          files[path] = {
            code: path === sandpack.activeFile ? (value || "") : file.code,
            hidden: file.hidden,
            readOnly: file.readOnly,
          };
        }
        onFilesChangeRef.current?.(files);
      }, debounceMs);
    }
  };

  return (
    <SandpackStack className={cn("m-0! h-full!", className)}>
      <SandpackFileTabs />
      <div className="min-h-0 flex-1">
        <Editor
          width="100%"
          height="100%"
          language={getLanguage(sandpack.activeFile)}
          theme={resolvedTheme === "dark" ? "vs-dark" : "light"}
          key={sandpack.activeFile}
          defaultValue={code}
          onChange={handleChange}
          loading={null}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: showLineNumbers ? "on" : "off",
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            wordWrap: "on",
            padding: { top: 8 },
          }}
        />
      </div>
    </SandpackStack>
  );
}
