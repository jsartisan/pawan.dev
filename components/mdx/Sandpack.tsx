import React from "react";
import { SandpackFile, SandpackPreview, SandpackProvider } from "@codesandbox/sandpack-react";

import { CodeEditor } from "../editor/CodeEditor";
import SandpackRoot from "../editor/SandpackRoot";
import { TEMPLATES } from "@/templates";
import { SupportedTemplates } from "@/types";
import { useTheme } from "next-themes";
import { cn } from "@/utils/helpers";
import MemoizedPreview from "../editor/Preview";
import { Card } from "../ui";

type SandpackProps = {
  codeOnly?: boolean;
  previewOnly?: boolean;
  readOnly?: boolean;
  template: SupportedTemplates;
  children: React.ReactElement;
};

function Sandpack(props: SandpackProps) {
  const { children, template = "react", previewOnly } = props;
  const { resolvedTheme } = useTheme();

  // convert the children to an array
  const codeSnippets: any = React.Children.toArray(children);

  // using the array.reduce method to reduce the children to an object containing
  // filename as key then other properties like the code, if the file is hidden as
  // properties
  const files = codeSnippets.reduce((result: Record<string, SandpackFile>, codeSnippet: React.ReactElement) => {
    const { props } = codeSnippet.props.children;
    let filePath; // path in the folder structure
    let fileHidden = false; // if the file is available as a tab
    let fileActive = false; // if the file tab is shown by default
    let fileReadOnly = false; // if the file is read only

    if (props.meta) {
      // get our metadata from the prop
      const [name, ...params] = props.meta.split(" ");
      filePath = "/" + name;
      if (params.includes("hidden")) {
        fileHidden = true;
      }
      if (params.includes("active")) {
        fileActive = true;
      }

      if (params.includes("readOnly")) {
        fileReadOnly = true;
      }
    } else {
      // if no name is given to the file, we give them defaults based on
      // the language
      if (props.className === "language-js") {
        filePath = "/App.js";
      } else if (props.className === "language-css") {
        filePath = "/styles.css";
      } else {
        throw new Error(`Code block is missing a filename: ${props.children}`);
      }
    }

    if (result[filePath]) {
      throw new Error(`File ${filePath} was defined multiple times. Each file snippet should have a unique path name`);
    }

    result[filePath] = {
      code: props.children,
      hidden: fileHidden,
      active: fileActive,
      readOnly: fileReadOnly,
    };
    return result;
  }, {});

  const allFiles = {
    ...TEMPLATES[template].files,
    ...files,
  };

  return (
    <Card className="my-2 overflow-hidden">
      <SandpackProvider
        files={allFiles}
        customSetup={{}}
        key={Object.keys(allFiles).join("-")}
        theme={resolvedTheme === "dark" ? "dark" : "light"}
        options={{
          classes: {
            "sp-code-editor": "!bg-[var(--color-bg)] h-full",
            "sp-wrapper": "!h-auto",
            "sp-layout": "!bg-inherit !border-none h-full",
            "sp-navigator": "!h-10 !border-b-[var(--color-border)]",
            "sp-input": "!h-6 !rounded-[var(--radius)]",
          },
        }}
      >
        {!previewOnly && <CodeEditor showTabs={false} />}
        <SandpackPreview showOpenNewtab showNavigator={false} showOpenInCodeSandbox={false} />
      </SandpackProvider>
    </Card>
  );
}

export { Sandpack };
