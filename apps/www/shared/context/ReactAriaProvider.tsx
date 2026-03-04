"use client";

import { useRouter } from "@tanstack/react-router";
import { I18nProvider, RouterProvider } from "ui/Provider";

export function ReactAriaProvider({ children, locale }: { locale: string; children: React.ReactNode }) {
  const router = useRouter();

  return (
    <I18nProvider locale={locale}>
      <RouterProvider navigate={(path) => router.navigate({ to: path })}>{children}</RouterProvider>
    </I18nProvider>
  );
}
