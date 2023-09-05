"use client";

import dynamic from "next/dynamic";
import React, { useMemo } from "react";
import { CodePen } from "@/components/mdx/Codepen";
import { getMDXComponent } from "mdx-bundler/client";
import { Playground } from "@/components/mdx/Playground";

const DynamicHTMLCSSPlayground = dynamic(() => import("./mdx/HTMLCSSPlayground").then((mod) => mod.HTMLCSSPlayground), {
  ssr: false,
  loading: () => <div>Loading...</div>,
});

function Component(props: any) {
  const Comp = useMemo(() => getMDXComponent(props.code), [props.code]);

  return (
    <Comp
      components={{
        CodePen,
        Playground,
        HTMLCSSPlayground: DynamicHTMLCSSPlayground,
      }}
    />
  );
}

export { Component };
