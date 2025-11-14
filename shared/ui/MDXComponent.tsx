"use client";

import React from "react";
import { getMDXComponent } from "mdx-bundler/client";
import { components } from "./mdx-components";

function MDXComponent(props: any) {
  const Comp = getMDXComponent(props.code);

  return <Comp components={components} />;
}

export { MDXComponent };
