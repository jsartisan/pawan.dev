"use client";

import { getMDXComponent } from "mdx-bundler/client";
import React, { useMemo } from "react";
import { CodePen } from "@/components/mdx/Codepen";
import { Playground } from "@/components/mdx/Playground";
import { HTMLCSSPlayground } from "@/components/mdx/HTMLCSSPlayground";
import dynamic from "next/dynamic";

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
