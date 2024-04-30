import { Callout } from "./Callout";
import { useTheme } from "next-themes";
import { SandpackCodeViewer, SandpackProvider } from "@codesandbox/sandpack-react";
import dynamic from "next/dynamic";
import { Skeleton } from "../ui/skeleton";

const Sandpack = dynamic(() => import("./Sandpack"), {
  ssr: false,
  loading: () => (
    <div>
      <Skeleton className="h-[400px]" />
    </div>
  ),
});

export const components = {
  Callout,
  Sandpack,
  pre: ({ children }: any) => {
    const { children: code, meta } = children.props;
    const { resolvedTheme } = useTheme();

    const filename = meta?.split(" ")[0];
    const language = filename?.split(".")[1] || "text";

    return (
      <SandpackProvider
        className="!relative !my-2 !text-sm"
        options={{
          classes: {
            "sp-code-editor": "!bg-[var(--color-bg-neutral)] !rounded",
            "sp-editor-viewer": "!bg-[var(--color-bg-neutral)] !rounded",
          },
        }}
        theme={resolvedTheme === "dark" ? "dark" : "light"}
        template="vanilla"
        files={{
          [filename]: {
            code: code ? code.trim() : "",
            active: true,
          },
        }}
      >
        <p className="absolute right-0 top-0 z-10 m-2 rounded-[var(--radius-1)] bg-[var(--color-bg-neutral)] p-1">
          {language}
        </p>
        <SandpackCodeViewer />
      </SandpackProvider>
    );
  },
  h2: (props: any) => <h2 className="not-prose mb-1 mt-8 text-2xl font-bold" {...props} />,
  h4: (props: any) => <h4 className=" mt-3 text-lg font-bold" {...props} />,
  h3: (props: any) => {
    return <h3 className="mb-1 mt-2 text-xl font-bold" {...props} />;
  },
  p: (props: any) => <p className="text-base leading-relaxed" {...props} />,
  h5: (props: any) => <h5 className="mt-2 text-base font-bold" {...props} />,
  ul: (props: any) => <ul className="my-2" {...props} />,
  ol: (props: any) => <ol className="my-2" {...props} />,
  li: (props: any) => <li className="list-item list-outside list-disc text-base leading-relaxed " {...props} />,
  code: (props: any) => (
    <code
      className="not-prose rounded-[var(--radius-1)] bg-[var(--color-bg-accent-subtle)] px-1 py-0.5 text-[var(--color-fg-accent)]"
      {...props}
    />
  ),
  strong: (props: any) => <strong className="font-sans font-bold" {...props} />,
  a: (props: any) => <a className="font-semibold underline underline-offset-2" {...props} />,
};
