"use client";

import { basicSetup } from "codemirror";
import compilePlayground from "@/lib/playground";
import React, { FunctionComponent, useEffect, useRef, useState } from "react";
import { EditorState } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { javascript as LangJavascript } from "@codemirror/lang-javascript";
import { html as LangHTML } from "@codemirror/lang-html";
import { css as LangCSS } from "@codemirror/lang-css";
import clsx from "clsx";
import { dracula } from "thememirror";
import "@/styles/playground/html-css.css";

export interface IPlaygroundProps {
  html: string;
  css: string;
  iframeHeight?: string;
  resultOnly?: boolean;
  isSass?: boolean;
  extraStyles?: string;
  defaultActiveTab?: "html" | "css" | "js";
}

import dynamic from "next/dynamic";

export const HTMLCSSPlayground: FunctionComponent<IPlaygroundProps> = (props: IPlaygroundProps) => {
  const editor = useRef<HTMLDivElement>();
  const { html: initialHTML, css: initialCSS = "", iframeHeight, defaultActiveTab = "html" } = props;
  const [html, setHTML] = useState(initialHTML);
  const [css, setCSS] = useState(initialCSS);
  const [resultOnly, setResultOnly] = useState(props.resultOnly);
  const [activeTab, setActiveTab] = useState<IPlaygroundProps["defaultActiveTab"]>(defaultActiveTab);

  const currentCode = (() => {
    if (activeTab === "html") return html;

    if (activeTab === "css") return css;
  })();

  const currentExtension = (() => {
    if (activeTab === "html") return LangHTML();

    if (activeTab === "css") return LangCSS();

    return LangJavascript();
  })();

  useEffect(() => {
    // const log = (event) => console.log(event);
    // editor.current.addEventListener("input", log);

    const state = EditorState.create({
      doc: currentCode,
      extensions: [basicSetup, currentExtension, dracula],
    });
    const view = new EditorView({ state, parent: editor.current });
    return () => {
      view.destroy();
      // editor.current.removeEventListener("input", log);
    };
  }, [html, css, activeTab]);

  return (
    <div className="playground" data-result-only={resultOnly ? "" : undefined}>
      <div className="playground-editor">
        <ul className="playground-tabs">
          <li onClick={() => setActiveTab("html")} className={clsx(activeTab === "html" && "active")}>
            HTML
          </li>
          <li onClick={() => setActiveTab("css")} className={clsx(activeTab === "css" && "active")}>
            CSS
          </li>
        </ul>
        <div ref={editor as any}></div>
      </div>

      <div className="playground-iframe">
        <ul className="playground-tabs">
          <li onClick={() => setActiveTab("html")}>Result</li>
        </ul>
        <div className="playground-actions">
          <button onClick={() => setResultOnly(!resultOnly)}>{resultOnly ? "Show Editor" : "Show Result"}</button>
        </div>
        <iframe
          className=""
          id="playground"
          srcDoc={compilePlayground({
            html: html,
            css: css,
            id: "playground",
            isSass: props.isSass,
            extraStyles: props.extraStyles,
          })}
          frameBorder="0"
          style={{
            height: iframeHeight || "auto",
          }}
        ></iframe>
      </div>
    </div>
  );
};
