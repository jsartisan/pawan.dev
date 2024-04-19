"use client";

import { cn } from "@/utils/helpers";
import { useEffect, useState } from "react";
import { CodeFile, Question } from "@/types";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SandpackCodeViewer, SandpackState, useSandpack } from "@codesandbox/sandpack-react";

type Props = {
  files?: Record<string, CodeFile>;
  style?: React.CSSProperties;
  question?: Question;
  className?: string;
  onChange?: (files: SandpackState["files"]) => void;
  showTabs?: boolean;
  orientation?: "horizontal" | "vertical";
};

export function CodeViewer(props: Props) {
  const { className, onChange, showTabs = true, orientation = "horizontal" } = props;
  const { sandpack } = useSandpack();
  const [loading, setLoading] = useState(true);
  const { setActiveFile, activeFile, files } = sandpack;

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    if (files && onChange !== undefined) {
      onChange(files);
    }
  }, [files]);

  return (
    <div
      className={cn(
        "relative z-10 flex h-full max-h-[400px] min-h-0 w-full flex-col overflow-hidden border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-fg)]",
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
      <div className="flex-grow overflow-auto">
        {loading ? (
          <div className="flex h-full flex-col justify-center gap-2 text-center">
            <p className="animate-spin text-3xl">⚙️</p>
            <p className="text-lg font-semibold">Booting up the editor...</p>
            <p className="text-muted-foreground text-sm">Please wait while we load the editor.</p>
          </div>
        ) : (
          <SandpackCodeViewer showLineNumbers key={activeFile} showTabs={false} />
        )}
      </div>
    </div>
  );
}
