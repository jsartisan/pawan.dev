'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { DemoFile } from '@/lib/blog';

// Runs a post's HTML/CSS/JS demo in a sandboxed iframe, with the files a click
// away. Replaces the CodeSandbox bundler the posts used before: the demos are
// plain HTML, CSS and JavaScript, so the browser can run them directly.

function buildDocument(files: DemoFile[], frameId: string) {
  const html = files.find((f) => f.language === 'html')?.code ?? '';
  const css = files
    .filter((f) => f.language === 'css')
    .map((f) => f.code)
    .join('\n');
  const js = files
    .filter((f) => f.language === 'js' || f.language === 'ts')
    .map((f) =>
      f.code
        // Styles are inlined above, so drop their imports.
        .replace(/^\s*import\s+["'][^"']+\.css["'];?\s*$/gm, '')
        // npm packages load from esm.sh, since there is no bundler.
        .replace(
          /(from\s+|import\s+)(["'])([^./"'][^"']*)\2/g,
          '$1$2https://esm.sh/$3$2',
        ),
    )
    .join('\n');

  // Reports the content height so the frame can grow to fit it: on every
  // resize, and when the page asks (it may hydrate after the frame loaded).
  const resize = `<script>(function(){function s(){parent.postMessage({demoFrame:${JSON.stringify(
    frameId,
  )},height:document.body.scrollHeight},'*')}new ResizeObserver(s).observe(document.documentElement);addEventListener('load',s);addEventListener('message',function(e){if(e.data==='demo-size')s()});s()})()</script>`;
  const style = `<style>${css}</style>`;
  const script = js ? `<script type="module">${js}</script>` : '';

  if (/<html[\s>]/i.test(html)) {
    let doc = html.replace(/<link[^>]+href=["']\/?styles\.css["'][^>]*>/gi, '');
    doc = /<\/head>/i.test(doc)
      ? doc.replace(/<\/head>/i, `${style}</head>`)
      : doc.replace(/<html([^>]*)>/i, `<html$1><head>${style}</head>`);
    return /<\/body>/i.test(doc)
      ? doc.replace(/<\/body>/i, `${script}${resize}</body>`)
      : `${doc}${script}${resize}`;
  }
  return `<!doctype html><html><head><meta charset="utf-8">${style}</head><body><div id="root">${html}</div>${script}${resize}</body></html>`;
}

export function CodeDemo({
  files,
  previewOnly,
}: {
  files: DemoFile[];
  previewOnly: boolean;
}) {
  const frameId = useId();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(previewOnly ? 160 : 320);
  const [showCode, setShowCode] = useState(false);
  const [active, setActive] = useState(() =>
    Math.max(
      0,
      files.filter((f) => !f.hidden).findIndex((f) => f.active),
    ),
  );
  const srcDoc = useMemo(() => buildDocument(files, frameId), [files, frameId]);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.source !== frameRef.current?.contentWindow) return;
      const data = event.data as { demoFrame?: string; height?: number };
      if (data?.demoFrame === frameId && typeof data.height === 'number') {
        setHeight(Math.min(Math.max(data.height, 120), 900));
      }
    }
    window.addEventListener('message', onMessage);
    frameRef.current?.contentWindow?.postMessage('demo-size', '*');
    return () => window.removeEventListener('message', onMessage);
  }, [frameId]);

  const tabs = files.filter((f) => !f.hidden);
  const file = tabs[active];

  return (
    <figure className="code-demo">
      <iframe
        ref={frameRef}
        title="Live demo"
        srcDoc={srcDoc}
        sandbox="allow-scripts"
        loading="lazy"
        onLoad={() =>
          frameRef.current?.contentWindow?.postMessage('demo-size', '*')
        }
        style={{ height }}
      />
      <div className="code-demo-bar">
        {showCode ? (
          <div className="code-demo-tabs" role="tablist" aria-label="Files">
            {tabs.map((f, i) => (
              <button
                key={f.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
              >
                {f.name}
              </button>
            ))}
          </div>
        ) : (
          <span className="code-demo-label">Live demo</span>
        )}
        <button
          type="button"
          className="code-demo-toggle"
          aria-expanded={showCode}
          onClick={() => setShowCode((v) => !v)}
        >
          {showCode ? 'Hide code' : 'Show code'}
        </button>
      </div>
      {showCode && file ? (
        <div
          className="code-demo-code"
          role="tabpanel"
          dangerouslySetInnerHTML={{ __html: file.html }}
        />
      ) : null}
    </figure>
  );
}
