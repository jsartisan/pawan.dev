"use client";

import clsx from "clsx";
import { Edit } from "react-feather";
import { tomorrow } from "thememirror";
import { basicSetup } from "codemirror";
import { EditorView } from "@codemirror/view";
import { EditorState, Compartment } from "@codemirror/state";
import compilePlayground from "@/lib/playground";
import { css as codeMirrorLangCSS } from "@codemirror/lang-css";
import { html as codeMirrorLangHTML } from "@codemirror/lang-html";
import { javascript as codeMirrorLangJavascript } from "@codemirror/lang-javascript";
import React, { FunctionComponent, useEffect, useMemo, useRef, useState } from "react";

import styles from "./styles.module.css";
import { TabNav } from "../TabNav";
import { Button } from "../Button";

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

export const Playground: FunctionComponent<IPlaygroundProps> = (props: IPlaygroundProps) => {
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
    <div className={styles.playground} data-result-only={resultOnly ? "" : undefined}>
      <main>
        <div data-editor="">
          <TabNav>
            <TabNav.Link data-selected={activeTab === "html" ? "" : undefined} onClick={() => setActiveTab("html")}>
              HTML
            </TabNav.Link>
            <TabNav.Link data-selected={activeTab === "css" ? "" : undefined} onClick={() => setActiveTab("css")}>
              CSS
            </TabNav.Link>
            <TabNav.Link data-selected={activeTab === "js" ? "" : undefined} onClick={() => setActiveTab("js")}>
              JS
            </TabNav.Link>
          </TabNav>
          <div ref={editorHTML as any} data-code="" data-hidden={activeTab !== "html" ? "" : undefined}></div>
          <div ref={editorCSS as any} data-code="" data-hidden={activeTab !== "css" ? "" : undefined}></div>
          <div ref={editorJS as any} data-code="" data-hidden={activeTab !== "js" ? "" : undefined}></div>
        </div>

        <div data-result="" style={{ position: "relative" }}>
          <iframe
            data-iframe=""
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
          <Button
            icon="edit"
            data-edit-action=""
            variant="ghost"
            color="neutral"
            onClick={() => {
              setResultOnly((prev) => !prev);
            }}
          >
            Edit
          </Button>
        </div>
      </main>
      {props.caption && <div className="playground-caption">{props.caption}</div>}
    </div>
  );
};
