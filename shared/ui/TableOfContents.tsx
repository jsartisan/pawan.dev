"use client";

import { cn } from "@/shared/lib/helpers";
import { CSSProperties, useEffect, useRef, useState } from "react";

type TableOfContentProps = {
  toc: {
    text: string;
    depth: number;
    url: string;
    id: string;
  }[];
};

export function TableOfContent(props: TableOfContentProps) {
  const { toc } = props;
  const scrollRef = useRef(0);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const ids = toc.map((e) => e.id);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute("id") ?? "";

          if (entry.isIntersecting) {
            setActive(id);
            scrollRef.current = window.scrollY;
            return;
          }
          const diff = scrollRef.current - window.scrollY;
          const isScrollingUp = diff > 0;
          const currentIndex = ids.indexOf(id);
          const prevEntry = ids[currentIndex - 1];
          if (isScrollingUp) {
            const id = prevEntry;
            setActive(id);
          }
        });
      },
      {
        rootMargin: "0px",
        threshold: 0.2,
      },
    );
    toc.map((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });
  }, []);

  return (
    <aside className="w-3/12">
      <div className="sticky top-5">
        <h3 className="text-lg font-semibold">Table of Contents</h3>
        <div className="mt-2 flex flex-col gap-1">
          {toc.map((item) => (
            <a
              key={item.url}
              href={item.url}
              className={cn(`block text-sm ${active === item.id ? "text-[var(--color-fg-accent)]" : ""}`)}
              style={{ marginLeft: `${item.depth - 2 * 1}rem` } as CSSProperties}
            >
              {item.text}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
