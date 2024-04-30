import "./globals.css";

import type { Metadata } from "next";
import { cn } from "@/utils/helpers";
import { Roboto_Slab as FontSans } from "next/font/google";

import { TooltipProvider } from "@/components/ui";
import { Header } from "@/components/layout/Header";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { LayoutProvider } from "@/providers/LayoutProvider";

const fontSans = FontSans({
  weight: ["400", "500", "600", "800"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pawan Kumar",
  description: "Just another guy who edit text files for living.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <link rel="icon" href="/icon?<generated>" type="image/png" sizes="32x32" />
      <body className={cn("bg-[var(--color-bg)] text-sm text-[var(--color-fg)] antialiased", fontSans.className)}>
        <LayoutProvider>
          <TooltipProvider>
            <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
              <Header />
              <div className="mx-auto w-[calc(min(1024px,100%-4rem))]">{children}</div>
            </ThemeProvider>
          </TooltipProvider>
        </LayoutProvider>
      </body>
    </html>
  );
}
