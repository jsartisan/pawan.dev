"use client";

import compilePlayground from "@/lib/playground";
import React, { FunctionComponent, useEffect, useState } from "react";
import styled from "styled-components";
import Editor from "react-simple-code-editor";
import { highlight, languages } from "prismjs/components/prism-core";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";
import "prismjs/themes/prism.css"; //

export interface IPlaygroundProps {
  code: string;
}

export const Playground: FunctionComponent<IPlaygroundProps> = (props: IPlaygroundProps) => {
  const { code: initialCode } = props;
  const [code, setCode] = useState(initialCode);

  return (
    <div className="flex min-h-[400px]">
      <Editor
        className="flex-grow"
        value={code}
        onValueChange={(value) => setCode(value)}
        highlight={(code) => highlight(code, languages.js)}
        padding={10}
        placeholder={"WRITE YOUR CSS HERE"}
      />
      <iframe
        className="flex-grow"
        id="playground"
        srcDoc={compilePlayground({ js: code, id: "playground" })}
        frameBorder="0"
      ></iframe>
    </div>
  );
};
