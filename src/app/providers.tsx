"use client";

import React, { useEffect } from "react";
import { ThemeProvider } from "next-themes";

export function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = React.useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <>{children}</>;

  return (
    <ThemeProvider disableTransitionOnChange defaultTheme="system" attribute="class">
      {children}
    </ThemeProvider>
  );
}
