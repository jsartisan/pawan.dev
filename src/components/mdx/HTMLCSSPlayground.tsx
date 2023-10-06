"use client";

import clsx from "clsx";
import { Edit } from "react-feather";
import { tomorrow } from "thememirror";
import { basicSetup } from "codemirror";
import "@/styles/playground/html-css.css";
import { EditorView } from "@codemirror/view";
import { EditorState, Compartment } from "@codemirror/state";
import compilePlayground from "@/lib/playground";
import { css as codeMirrorLangCSS } from "@codemirror/lang-css";
import { html as codeMirrorLangHTML } from "@codemirror/lang-html";
import { javascript as codeMirrorLangJavascript } from "@codemirror/lang-javascript";
import React, { FunctionComponent, useEffect, useMemo, useRef, useState } from "react";

export interface IPlaygroundProps {
  html: string;
  css: string;
  js: string;
  iframeHeight?: string;
  resultOnly?: boolean;
  isSass?: boolean;
  extraStyles?: string;
  defaultActiveTab?: "html" | "css" | "js";
  caption?: string;
}

const languageCompartment = new Compartment();

export const HTMLCSSPlayground: FunctionComponent<IPlaygroundProps> = (props: IPlaygroundProps) => {
  const editorHTML = useRef<HTMLDivElement>();
  const editorCSS = useRef<HTMLDivElement>();
  const editorJS = useRef<HTMLDivElement>();
  const {
    html: initialHTML,
    css: initialCSS = "",
    js: initialJS = "",
    iframeHeight,
    defaultActiveTab = "html",
  } = props;
  const [html, setHTML] = useState(initialHTML);
  const [css, setCSS] = useState(initialCSS);
  const [js, setJS] = useState(initialJS);
  const [view, setView] = useState<EditorView>();
  const [resultOnly, setResultOnly] = useState(props.resultOnly);
  const [activeTab, setActiveTab] = useState<IPlaygroundProps["defaultActiveTab"]>(defaultActiveTab);

  useEffect(() => {
    const htmlState = EditorState.create({
      doc: html,
      extensions: [
        basicSetup,
        tomorrow,
        languageCompartment.of(codeMirrorLangHTML()),
        EditorView.updateListener.of((v) => {
          setHTML(v.state.doc.toString());
        }),
      ],
    });
    const htmlView = new EditorView({ state: htmlState, parent: editorHTML.current });

    const jsState = EditorState.create({
      doc: js,
      extensions: [
        basicSetup,
        tomorrow,
        languageCompartment.of(codeMirrorLangJavascript()),
        EditorView.updateListener.of((v) => {
          setJS(v.state.doc.toString());
        }),
      ],
    });
    const jsView = new EditorView({ state: jsState, parent: editorJS.current });

    const cssState = EditorState.create({
      doc: css,
      extensions: [
        basicSetup,
        tomorrow,
        languageCompartment.of(codeMirrorLangCSS()),
        EditorView.updateListener.of((v) => {
          setCSS(v.state.doc.toString());
        }),
      ],
    });
    const cssView = new EditorView({ state: cssState, parent: editorCSS.current });

    return () => {
      htmlView.destroy();
      cssView.destroy();
      jsView.destroy();
    };
  }, []);

  return (
    <div
      className="playground"
      data-orientation={resultOnly ? "results-only" : "vertical"}
      data-result-only={resultOnly ? "" : undefined}
    >
      <main>
        <div className="playground-editor">
          <ul className="playground-editor-tabs">
            <li onClick={() => setActiveTab("html")} className={clsx(activeTab === "html" && "active")}>
              HTML
            </li>
            <li onClick={() => setActiveTab("css")} className={clsx(activeTab === "css" && "active")}>
              CSS
            </li>
            <li onClick={() => setActiveTab("js")} className={clsx(activeTab === "js" && "active")}>
              JS
            </li>
          </ul>
          <div
            ref={editorHTML as any}
            className={clsx({
              "playground-codemirror": true,
              hidden: activeTab !== "html",
            })}
          ></div>
          <div
            ref={editorCSS as any}
            className={clsx({
              "playground-codemirror": true,
              hidden: activeTab !== "css",
            })}
          ></div>
          <div
            ref={editorJS as any}
            className={clsx({
              "playground-codemirror": true,
              hidden: activeTab !== "js",
            })}
          ></div>
        </div>

        <div className="playground-iframe">
          <button
            onClick={() => {
              setResultOnly((prev) => !prev);
            }}
            className="playground-edit-action"
          >
            {resultOnly && (
              <span className="flex items-center gap-1 text-sm">
                <Edit width={16} /> Edit
              </span>
            )}
          </button>
          <iframe
            className=""
            id="playground"
            srcDoc={compilePlayground({
              html: html,
              css: css,
              js: js,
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
      </main>
      {props.caption && <div className="playground-caption">{props.caption}</div>}
    </div>
  );
};
