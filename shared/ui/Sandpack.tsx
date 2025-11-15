"use client";

import React, { useState } from "react";
import { cn } from "@/shared/lib/helpers";
import { useTheme } from "next-themes";
import { TEMPLATES } from "@/templates";
import { SupportedTemplates } from "../types";
import { SandpackFile, SandpackPreview, SandpackProvider } from "@codesandbox/sandpack-react";

import { Card } from "./card";
import { Icon } from "./icon";
import { IconButton } from "./icon-button";
import { CodeEditor } from "./CodeEditor";

type SandpackProps = {
  codeOnly?: boolean;
  previewOnly?: boolean;
  readOnly?: boolean;
  template: SupportedTemplates;
  children: React.ReactElement;
  orientation?: "horizontal" | "vertical";
};

function Sandpack(props: SandpackProps) {
  const { children, template = "react", previewOnly, orientation = "horizontal" } = props;
  const { resolvedTheme } = useTheme();
  const [editorVisible, setEditorVisible] = useState(
    previewOnly === undefined ? true : previewOnly === true ? false : true,
  );

  // convert the children to an array
  const codeSnippets: any = React.Children.toArray(children);

  // using the array.reduce method to reduce the children to an object containing
  // filename as key then other properties like the code, if the file is hidden as
  // properties
  const files = codeSnippets.reduce((result: Record<string, SandpackFile>, codeSnippet: React.ReactElement) => {
    // Original code: const { props } = codeSnippet.props.children;
    // This expects codeSnippet.props.children to have a 'props' property
    const codeSnippetProps = codeSnippet.props as any;
    const children = codeSnippetProps?.children;

    // Try to extract props in the way the original code expected
    // The structure from MDX is: codeSnippet.props.children.props
    let props: any;

    if (children) {
      // If children is a React element, access its props
      if (typeof children === "object" && "props" in children) {
        const childProps = (children as any).props;
        // The original code expected childProps to have a nested 'props' property
        // Try both: childProps.props (nested) or childProps (direct)
        props = childProps?.props || childProps;
      } else if (typeof children === "object") {
        // children might be the props object directly
        props = children;
      } else {
        // Fallback: use children as-is
        props = children;
      }
    }

    // If props is still undefined, try accessing directly from codeSnippet.props.children
    if (!props && codeSnippetProps?.children) {
      props = (codeSnippetProps.children as any)?.props || codeSnippetProps.children;
    }

    if (!props || typeof props !== "object") {
      console.error("Sandpack: Invalid code snippet structure", { codeSnippet, children, props });
      throw new Error("Code snippet props are missing or invalid");
    }

    let filePath; // path in the folder structure
    let fileHidden = false; // if the file is available as a tab
    let fileActive = false; // if the file tab is shown by default
    let fileReadOnly = false; // if the file is read only

    if (props?.meta) {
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
      if (props?.className === "language-js") {
        filePath = "/App.js";
      } else if (props?.className === "language-css") {
        filePath = "/styles.css";
      } else {
        throw new Error(`Code block is missing a filename: ${props?.children || "unknown"}`);
      }
    }

    if (result[filePath]) {
      throw new Error(`File ${filePath} was defined multiple times. Each file snippet should have a unique path name`);
    }

    result[filePath] = {
      code: props?.children || "",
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

  const isStatic = template === "static";

  return (
    <Card className="my-2 overflow-hidden">
      <SandpackProvider
        files={allFiles}
        customSetup={isStatic ? undefined : {}}
        template={isStatic ? "static" : undefined}
        key={Object.keys(allFiles).join("-")}
        theme={resolvedTheme === "dark" ? "dark" : "light"}
        options={{
          initMode: "user-visible",
          initModeObserverOptions: { rootMargin: `200px 0px` },
          classes: {
            "sp-code-editor": "!bg-background h-full",
            "sp-wrapper": cn(
              "!h-auto !grid",
              orientation === "horizontal" ? "!grid-cols-[4fr,3fr]" : "!grid-rows-[auto,auto]",
              !editorVisible && "!grid-cols-[1fr]",
            ),
            "sp-layout": "!bg-inherit !border-none h-full",
            "sp-navigator": "!h-10 !border-b-border",
            "sp-input": "!h-6 !rounded-[var(--radius)]",
            "sp-editor-viewer": "!bg-background",
          },
        }}
      >
        {editorVisible && <CodeEditor orientation={orientation} />}
        <SandpackPreview
          actionsChildren={
            <>
              {!editorVisible && (
                <IconButton
                  size="sm"
                  variant="tertiary"
                  onClick={() => {
                    setEditorVisible((prev) => !prev);
                  }}
                >
                  <Icon name="code" />
                </IconButton>
              )}
            </>
          }
          showRefreshButton={false}
          showOpenNewtab
          showNavigator={false}
          showOpenInCodeSandbox={false}
          className="min-h-64"
        />
      </SandpackProvider>
    </Card>
  );
}

export default Sandpack;
