"use client";

import * as React from "react";
import { MDXComponent } from "@/shared/ui/MDXComponent";
import { TableOfContent } from "@/shared/ui/TableOfContents";
import { Blog } from "@/entities/blog/model";

type BlogViewProps = {
  blog: Blog;
};

export function BlogView(props: BlogViewProps) {
  const { blog } = props;
  const { code, toc, ...rest } = blog;

  return (
    <>
      <div className="flex flex-col gap-2 space-y-2 pt-10">
        <h1 className="text-5xl font-extrabold">{rest.title}</h1>
      </div>
      <div className="my-10 flex flex-row justify-between gap-2">
        <div className="flex max-w-[90ch] flex-grow flex-col gap-2">
          <MDXComponent code={code} />
        </div>
        <TableOfContent toc={toc} />
      </div>
    </>
  );
}
