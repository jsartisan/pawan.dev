import React from "react";

import "@/styles/normalize.css";
import "@/styles/tokens.css";
import "@/styles/globals.css";
import { Providers } from "./providers";
import { Link, Center, Stack, Box } from "@/components";

export const metadata = {
  title: "Pawan Kumar",
  description: "Pawan Kumar's personal website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <Providers>
        <body>
          <Center gutters="8">
            <Stack space="8">
              <Box as="nav" paddingBlock="4">
                <Link href="/">pawan.dev</Link>
              </Box>
              <main>{children}</main>
            </Stack>
          </Center>
        </body>
      </Providers>
    </html>
    // </MDXProvider>
  );
}
