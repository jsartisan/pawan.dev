"use client";

import { Link } from "@tanstack/react-router";

import { Logo } from "~/shared/ui/Logo";

type HeaderProps = {
  showLogo?: boolean;
};

export function Header({ showLogo = true }: HeaderProps) {
  return (
    <div className="bg-transaprent sticky top-0 z-30 w-full transition-[background-color]">
      <div className="mx-auto px-4">
        <div className="h-(--navbar-height) flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {showLogo && (
              <Link to="/" className="hover:bg-muted rounded-sm p-1.5">
                <Logo className="size-6" />
              </Link>
            )}
          </div>
          <div className="flex items-center gap-2"></div>
        </div>
      </div>
    </div>
  );
}
