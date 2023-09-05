type CompilerProps = {
  id: string;
  css?: string;
  js?: string;
  html?: string;
  isReact?: boolean;
  isSass?: boolean;
  extraStyles?: string;
};

const presets = ["react"];

function compilePlayground(props: CompilerProps) {
  const { html, js = "", css = "", id, isReact = false, isSass } = props;

  // add react, reat-dom, styled component
  const mutatedJS = (() => {
    if (!isReact) return js;

    let mutatedJS = js;

    const renderFunction = js.match(/render\((.*)\)/);

    if (renderFunction) {
      const mutatedRenderFunction = renderFunction[0].replace("render", "ReactDOM.render");

      mutatedJS = mutatedJS.replace(renderFunction[0], mutatedRenderFunction);

      // add root element if it doesn't exist
      if (!js.match(/document.getElementById\('app'\)/)) {
        mutatedJS = mutatedJS.replace(renderFunction[1], `${renderFunction[1]}, document.getElementById('app')`);
      }
    }

    return `
      import React from 'https://cdn.skypack.dev/react';
      import ReactDOM from 'https://cdn.skypack.dev/react-dom';
      import styled from 'https://cdn.skypack.dev/styled-components';

      ${mutatedJS}
  `;
  })();

  const compileSas = (() => {
    if (!isSass) return "";

    return `<script type="module">
      import * as sass from 'https://jspm.dev/sass';
  
      const result = sass.compileString(\`${css}\`);
      const style = document.getElementById('style');
      style.innerHTML = result.css;
    </script>
  `;
  })();

  function constructJavaScript() {
    if (!js) return "";

    return `
      <script type="module"> 
        const code = Babel.transform(decodeURI(\`${encodeURI(isReact ? mutatedJS : js)}\`), {
          presets: ${JSON.stringify(presets)}
        }).code;
        const script = document.createElement("script");
        script.type = "module";
        script.innerHTML = code;
        document.body.appendChild(script);
      </script>
    `;
  }

  return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <meta http-equiv="X-UA-Compatible" content="ie=edge"/>
        <title>Document</title>
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji";
          }
          
          html, body {
            margin: 0;
            padding: 0;
            height: 100%;
            width: 100%;
          }
        </style>
        ${!isSass ? `<style>${css}</style>` : ""}
        <style id="style"></style>
        ${props.extraStyles ? `<style>${props.extraStyles}</style>` : ""}
        ${compileSas}
      </head>
      <body>
        ${isReact ? `<div id="app"></div>` : html}
        <span></span>
        <script>
          var _privateLog = console.log;
          console.log = function(...rest) {
            if(typeof window !== 'undefined') {
              window.parent.postMessage({
                source: "frame-${id}",
                message: {
                  type: "log",
                  data: rest
                },
              }, "*");
            }
            _privateLog.apply(console, arguments);
          }
          window.onerror = function(message) {
            if(typeof window !== 'undefined') {
              window.parent.postMessage({
                source: "frame-${id}",
                message: {
                  type: "error",
                  data: message
                },
              }, "*");
            }
          }
          
        </script>
        <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
        ${constructJavaScript()}
      </body>
      </html>
    `;
}

export default compilePlayground;
