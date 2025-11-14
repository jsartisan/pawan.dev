"use client";

import dynamic from "next/dynamic";

const PronounceNameDynamic = dynamic(
  () => import("@/features/pronounce-name").then((mod) => ({ default: mod.PronounceName })),
  {
    ssr: false,
    loading: () => <span className="h-6 w-6"></span>,
  },
);

export function Hero() {
  return (
    <div className="relative mt-8 flex">
      <div className="not-prose flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <span className="text-md text-muted-foreground">puh · vuhn ku · maar</span>
          <PronounceNameDynamic />
        </div>
        <h1 className="not-prose text-primary text-6xl font-bold">पवन कुमार</h1>
        <p className="text-base">Just another guy who edit text files for living.</p>
      </div>
    </div>
  );
}
