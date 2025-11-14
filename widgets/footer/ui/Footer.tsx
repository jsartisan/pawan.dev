"use client";

import Link from "next/link";
import { Logo } from "@/shared/ui/Logo";

export function Footer() {
  return (
    <div className="bg-secondary flex flex-col items-center gap-4 py-4 sm:py-6">
      <Logo />
      <p className="flex flex-wrap justify-center gap-2 px-4 font-medium sm:gap-4">
        <Link className="text-muted-foreground hover:text-foreground" href="/challenges">
          Challenges
        </Link>
        <Link className="text-muted-foreground hover:text-foreground" href="/play">
          Playground
        </Link>
        <Link className="text-muted-foreground hover:text-foreground" href="/submit/question">
          Submit
        </Link>
        <Link className="text-muted-foreground hover:text-foreground" href="/blog">
          Blog
        </Link>
        <a className="text-muted-foreground hover:text-foreground" href="/blog/how-to-contribute">
          Contribute
        </a>
      </p>
      <p className="text-muted-foreground">&copy; 2024 FrontendChallenges. All rights reserved </p>
    </div>
  );
}
