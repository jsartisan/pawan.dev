"use client";

import dynamic from "next/dynamic";
import React, { useMemo } from "react";
import { CodePen } from "@/components/mdx/Codepen";
import { getMDXComponent } from "mdx-bundler/client";
import { Callout } from "@/components/mdx/Callout";
import { Heading, Text } from "@/components";

const DynamicHTMLCSSPlayground = dynamic(() => import("./Playground").then((mod) => mod.Playground), {
  ssr: false,
  loading: () => <div>Loading...</div>,
});

function Component(props: any) {
  const Comp = useMemo(() => getMDXComponent(props.code), [props.code]);

  return (
    <Comp
      components={{
        CodePen,
        Callout,
        p: ({ color, ...rest }) => <Text color="default" {...rest} />,
        h1: (props) => <Heading data-blog="" level="1" {...props} />,
        h2: (props) => <Heading data-blog="" level="2" {...props} />,
        h3: (props) => <Heading data-blog="" level="3" {...props} />,
        HTMLCSSPlayground: DynamicHTMLCSSPlayground,
      }}
    />
  );
}

export { Component };
