"use client";

import { Logo } from "../common/Logo";
import { ThemeChanger } from "../common/ThemeChanger";

export function Header() {
  return (
    <div className="relative z-50 mx-auto w-[calc(min(90ch,100%-4rem))]">
      <div className="flex h-[var(--navbar-height)] items-center md:gap-4">
        <div className="flex items-center justify-start">
          <Logo />
        </div>
        <div className="ms-auto">
          <ThemeChanger />
        </div>
      </div>
    </div>
  );
}
