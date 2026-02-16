"use client";

import { useRouter } from "next/navigation";
import { I18nProvider, RouterProvider } from "ui/Provider";

// @ts-expect-error - react-aria-components is not typed
declare module "react-aria-components" {
  interface RouterConfig {
    routerOptions: NonNullable<Parameters<ReturnType<typeof useRouter>["push"]>[1]>;
  }
}

export function ReactAriaProvider({ children, locale }: { locale: string; children: React.ReactNode }) {
  const router = useRouter();

  return (
    <I18nProvider locale={locale}>
      <RouterProvider navigate={(path) => router.push(path)}>{children}</RouterProvider>
    </I18nProvider>
  );
}
