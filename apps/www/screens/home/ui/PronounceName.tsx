"use client";

import { Button } from "ui/Button";
import { Volume2 } from "lucide-react";
import { useRef, useCallback } from "react";

export function PronounceName() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const play = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/sounds/pawan.mp3");
    }
    audioRef.current.currentTime = 0;
    audioRef.current.play();
  }, []);

  return (
    <Button type="button" onClick={play} size="icon-sm" variant="ghost" aria-label="Listen to pronunciation">
      <Volume2 className="size-3.5" />
    </Button>
  );
}
