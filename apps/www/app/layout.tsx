import "./globals.css";

import type { Metadata } from "next";

import { cn } from "ui/lib/utils";
import { Toaster } from "ui/Toaster";
import { headers } from "next/headers";
import { Geist, Geist_Mono, Noto_Serif_Devanagari } from "next/font/google";

import { ThemeProvider } from "~/shared/context/ThemeProvider";
import { ReactAriaProvider } from "~/shared/context/ReactAriaProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["700", "900"],
});

export const metadata: Metadata = {
  title: "Pawan Kumar",
  description: "My portfolio website.",
};

export default async function RootLayout(params: { children: React.ReactNode }) {
  const { children } = params;
  const headersList = await headers();
  const acceptLanguage = headersList.get("Accept-Language");
  const locale = acceptLanguage?.split(",")[0] || "en-US";

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${notoSerifDevanagari.variable} overscroll-none [scrollbar-color:var(--color-border)_transparent]`}
    >
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <body className={cn("bg-background flex h-svh flex-col font-sans text-sm antialiased")}>
        <ReactAriaProvider locale={locale}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
            <Toaster />
          </ThemeProvider>
        </ReactAriaProvider>
      </body>
    </html>
  );
}
