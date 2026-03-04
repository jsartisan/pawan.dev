/// <reference types="vite/client" />
import {
  HeadContent,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import { cn } from "ui/lib/utils";
import { Toaster } from "ui/Toaster";

import { ThemeProvider, useTheme } from "~/shared/context/ThemeProvider";
import { ReactAriaProvider } from "~/shared/context/ReactAriaProvider";

import appCss from "~/app/globals.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Pawan Kumar" },
      { name: "description", content: "My portfolio website." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Geist+Mono:wght@100..900&family=Noto+Serif+Devanagari:wght@700;900&display=swap",
      },
    ],
  }),
  shellComponent: RootDocument,
});

function ThemedToaster() {
  const { resolvedTheme } = useTheme();
  return <Toaster theme={resolvedTheme} />;
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="overscroll-none [scrollbar-color:var(--color-border)_transparent]"
    >
      <head>
        <HeadContent />
      </head>
      <body
        className={cn(
          "bg-background flex h-svh flex-col font-sans text-sm antialiased",
        )}
      >
        <ReactAriaProvider locale="en-US">
          <ThemeProvider>
            {children}
            <ThemedToaster />
          </ThemeProvider>
        </ReactAriaProvider>
        <Scripts />
      </body>
    </html>
  );
}
