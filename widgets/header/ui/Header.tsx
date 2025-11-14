"use client";

import { Logo } from "@/shared/ui/Logo";
import { ThemeToggle } from "@/features/theme-toggle";

export function Header() {
  return (
    <div className="relative z-50 mx-auto w-[calc(min(1024px,100%-4rem))]">
      <div className="flex h-[var(--navbar-height)] items-center md:gap-4">
        <div className="flex items-center justify-start">
          <Logo />
        </div>
        <div className="ms-auto flex items-center gap-1">
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
