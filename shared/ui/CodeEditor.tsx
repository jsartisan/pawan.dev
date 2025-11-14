"use client";

import { memo } from "react";
import { cn } from "@/shared/lib/helpers";
import { useEffect } from "react";
import { CodeFile } from "../types";
import { Tabs, TabsList, TabsTrigger } from "./tabs";
import { SandpackCodeEditor, SandpackState, useSandpack } from "@codesandbox/sandpack-react";

type Props = {
  files?: Record<string, CodeFile>;
  style?: React.CSSProperties;
  className?: string;
  onChange?: (files: SandpackState["files"]) => void;
  showTabs?: boolean;
  orientation?: "horizontal" | "vertical";
};

export function CodeEditor(props: Props) {
  const { className, onChange, showTabs = true, orientation = "horizontal" } = props;
  const { sandpack } = useSandpack();
  const { setActiveFile, activeFile, files } = sandpack;

  useEffect(() => {
    if (files && onChange !== undefined) {
      onChange(files);
    }
  }, [files]);

  return (
    <div
      className={cn(
        "min-h-0] border-border text-foreground bg-background relative z-10 flex h-full max-h-[400px] w-full flex-col overflow-hidden",
        orientation === "horizontal" ? " border-r" : " border-b",
        className,
      )}
    >
      {showTabs && (
        <Tabs
          defaultValue={activeFile}
          onValueChange={(value) => {
            setActiveFile(value);
          }}
          value={activeFile}
          className="sticky top-0 z-10"
        >
          <TabsList className="flex items-center p-0.5">
            <div className="flex flex-grow gap-2">
              {Object.keys(files)
                .filter((file) => !files[file].hidden)
                .filter((file) => !file.includes("package.json"))
                .map((file) => {
                  return (
                    <TabsTrigger key={file} value={file} className="h-7">
                      {file.replace("/", "")}
                    </TabsTrigger>
                  );
                })}
            </div>
          </TabsList>
        </Tabs>
      )}
      <div className="flex-grow overflow-hidden">
        <SandpackCodeEditor showRunButton={false} showLineNumbers showTabs={false} className="h-full" />
      </div>
    </div>
  );
}

const MemoizedCodeEditor = memo(CodeEditor);

export default MemoizedCodeEditor;
