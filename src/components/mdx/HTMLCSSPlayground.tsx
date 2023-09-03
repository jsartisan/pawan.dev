"use client";

import compilePlayground from "@/lib/playground";
import React, { FunctionComponent, useState } from "react";
import Editor from "react-simple-code-editor";
import { highlight, languages } from "prismjs";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";
import "@/styles/prism-night-owl-theme.css";
import "@/styles/playground/html-css.css";
import clsx from "clsx";

export interface IPlaygroundProps {
  html: string;
  css: string;
  htmlOnly?: boolean;
  iframeHeight?: string;
}

export const HTMLCSSPlayground: FunctionComponent<IPlaygroundProps> = (props: IPlaygroundProps) => {
  const { html: initialHTML, css: initialCSS, htmlOnly, iframeHeight } = props;
  const [html, setHTML] = useState(initialHTML);
  const [css, setCSS] = useState(initialCSS);

  const cssEditor = (() => {
    if (htmlOnly) return null;

    <Editor
      className="flex-grow min-h-[400px] bg-[var(--tw-prose-pre-bg)]"
      value={html}
      onValueChange={(value) => setHTML(value)}
      highlight={(code) => highlight(code, languages.html, "html")}
      padding={10}
      placeholder={"WRITE YOUR CSS HERE"}
    />;

    return;
  })();

  return (
    <div className="playground-wrapper">
      <div
        className={clsx({
          playground: true,
          "html-only": htmlOnly,
        })}
      >
        <div className="playground-html">
          <h4>HTML</h4>
          <Editor
            className="playground-html-editor"
            value={html}
            onValueChange={(value) => setHTML(value)}
            highlight={(code) => highlight(code, languages.html, "html")}
            padding={10}
            placeholder={"WRITE YOUR CSS HERE"}
          />
        </div>
        {cssEditor}
        <iframe
          className="flex-grow playground-iframe"
          id="playground"
          srcDoc={compilePlayground({ html: html, css: css, id: "playground" })}
          frameBorder="0"
          style={{
            height: iframeHeight || "auto",
          }}
        ></iframe>
      </div>
    </div>
  );
};
