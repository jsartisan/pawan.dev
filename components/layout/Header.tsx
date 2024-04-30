"use client";

import { IconButton, Icon } from "../ui";
import { Logo } from "../common/Logo";
import { ThemeChanger } from "../common/ThemeChanger";

export function Header() {
  return (
    <div className="relative z-50 mx-auto w-[calc(min(1024px,100%-4rem))]">
      <div className="flex h-[var(--navbar-height)] items-center md:gap-4">
        <div className="flex items-center justify-start">
          <Logo />
        </div>
        <div className="ms-auto flex items-center gap-1">
          <IconButton asChild variant="tertiary" size="default">
            <a href="https://twitter.com/pawankumar2901">
              <Icon name="x" />
            </a>
          </IconButton>
          <ThemeChanger />
        </div>
      </div>
    </div>
  );
}
