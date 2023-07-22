"use client";

import React, { FunctionComponent, useRef, useEffect, useState, RefObject } from "react";

export interface ICodePenProps {
  /** CodePen id */
  codePenId: string;
  /** Height for the iFrame */
  height?: number;
  /** Which tabs to display */
  tabs?: string[] | "js" | "css" | "scss" | "less" | "result";
  /** Load pen in a preview state? **/
  clickToLoad?: boolean;
  /** Make the CodePen editable **/
  editable?: boolean;
  /** Theme of the CodePen **/
  theme?: string | "light" | "dark" | "default";
}

export const CodePen: FunctionComponent<ICodePenProps> = ({
  codePenId,
  height = 500,
  tabs = "result",
  clickToLoad = false,
  editable = false,
  theme = "default",
}: ICodePenProps) => (
  <GeneralObserver height={height}>
    <iframe
      data-testid="codepen"
      title={`codepen-${codePenId}`}
      className="codepen-mdx-embed"
      height={height}
      style={{
        width: "100%",
      }}
      scrolling="no"
      src={`https://codepen.io/team/codepen/embed${
        clickToLoad ? "/preview" : ""
      }/${codePenId}?height=265&theme-id=${theme}&default-tab=${tabs}${editable ? "&editable=true" : ""}`}
      allowFullScreen
    />
  </GeneralObserver>
);

interface IGeneralObserverProps {
  /** React Children */
  children: React.ReactNode;
  /** Fires when IntersectionObserver enters viewport */
  onEnter?: (id?: string) => void;
  /** The height of the placeholder div before the component renders in */
  height?: number;
}

export const GeneralObserver: FunctionComponent<IGeneralObserverProps> = ({ children, onEnter, height = 0 }) => {
  const ref = useRef<HTMLElement>(null);
  const [isChildVisible, setIsChildVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio > 0) {
          setIsChildVisible(true);
          onEnter && onEnter();
        }
      },
      {
        root: null,
        rootMargin: "400px",
        threshold: 0,
      },
    );
    if (ref && ref.current) {
      observer.observe(ref.current);
    }
  }, [ref]);

  return (
    <div ref={ref as RefObject<HTMLDivElement>} data-testid="general-observer" className="mdx-embed">
      {isChildVisible ? children : <div style={{ height, width: "100%" }} />}
    </div>
  );
};
