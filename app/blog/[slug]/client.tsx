"use client";

import * as React from "react";
import { MDXComponent } from "@/components/common/MDXComponent";
import Footer from "@/components/layout/Footer";
import { Card } from "@/components/ui";

export default function Client(props: any) {
  const { blog } = props;
  const { code, ...rest } = blog;

  return (
    <>
      <div className="flex flex-col gap-2 space-y-2 pt-10">
        <h1 className="text-5xl font-extrabold">{rest.title}</h1>
      </div>
      <div className="mt-10  flex flex-col gap-2">
        <MDXComponent code={code} />
      </div>
    </>
  );
}
