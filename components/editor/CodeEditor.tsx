"use client";

import { memo } from "react";
import { cn } from "@/utils/helpers";
import { useEffect } from "react";
import { CodeFile, Question } from "@/types";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SandpackCodeEditor, SandpackState, useSandpack } from "@codesandbox/sandpack-react";

type Props = {
  files?: Record<string, CodeFile>;
  style?: React.CSSProperties;
  question?: Question;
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
        "min-h-0] relative z-10 flex h-full max-h-[400px] w-full flex-col overflow-hidden border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-fg)]",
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
          <TabsList className="flex items-center">
            <div className="flex flex-grow gap-2">
              {Object.keys(files)
                .filter((file) => !files[file].hidden)
                .filter((file) => !file.includes("package.json"))
                .map((file) => {
                  return (
                    <TabsTrigger key={file} value={file}>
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
