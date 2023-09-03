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
  iframeHeight?: string;
  defaultActiveTab?: "html" | "css" | "js";
}

export const HTMLCSSPlayground: FunctionComponent<IPlaygroundProps> = (props: IPlaygroundProps) => {
  const { html: initialHTML, css: initialCSS = "", iframeHeight, defaultActiveTab = "html" } = props;
  const [html, setHTML] = useState(initialHTML);
  const [css, setCSS] = useState(initialCSS);
  const [activeTab, setActiveTab] = useState<IPlaygroundProps["defaultActiveTab"]>(defaultActiveTab);

  const htmlEditor = (() => {
    if (activeTab == "html") {
      return (
        <Editor
          className="playground-html-editor"
          value={html}
          onValueChange={(value) => setHTML(value)}
          highlight={(code) => highlight(code, languages.html, "html")}
          padding={10}
          placeholder={"WRITE YOUR CSS HERE"}
        />
      );
    }

    return null;
  })();

  const cssEditor = (() => {
    if (activeTab === "css") {
      return (
        <Editor
          className="playground-css-editor"
          value={css}
          onValueChange={(value) => setCSS(value)}
          highlight={(code) => highlight(code, languages.css, "css")}
          padding={10}
          placeholder={"WRITE YOUR CSS HERE"}
        />
      );
    }

    return null;
  })();

  return (
    <div className="playground-wrapper">
      <div className="playground">
        <div className="playground-editor">
          <ul className="playground-editor-tab">
            <li onClick={() => setActiveTab("html")} className={clsx(activeTab === "html" && "active")}>
              HTML
            </li>
            <li onClick={() => setActiveTab("css")} className={clsx(activeTab === "css" && "active")}>
              CSS
            </li>
          </ul>
          {htmlEditor}
          {cssEditor}
        </div>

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
