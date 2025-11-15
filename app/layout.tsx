import "./globals.css";

import type { Metadata } from "next";
import { cn } from "@/shared/lib/helpers";
import { Roboto_Slab as FontSans } from "next/font/google";

import { TooltipProvider } from "@/shared/ui/tooltip";
import { Header } from "@/widgets/header";
import { ThemeProvider } from "@/providers/ThemeProvider";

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
      <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="shortcut icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <meta name="apple-mobile-web-app-title" content="MyWebSite" />
      <link rel="manifest" href="/site.webmanifest" />
      <body className={cn("text-foreground bg-background text-sm antialiased", fontSans.className)}>
        <TooltipProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            <Header />
            <div className="mx-auto w-[calc(min(1024px,100%-4rem))]">{children}</div>
          </ThemeProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
