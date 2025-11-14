"use client";

import React from "react";
import { Icon } from "@/shared/ui/icon";
import { IconButton } from "@/shared/ui/icon-button";

function PronounceName() {
  const [playing, setPlaying] = React.useState(false);

  /**
   * Pronounce my name
   * if audio is playing, do nothing
   *
   * @returns
   */
  function pronounce() {
    if (playing) return;

    const audio = new Audio("/sounds/pawan.mp3");
    setPlaying(true);
    audio.play();

    audio.onended = () => {
      setPlaying(false);
    };
  }

  return (
    <IconButton size="sm" variant="tertiary" onClick={pronounce} className="animate-fade-in scale-100 opacity-0">
      <Icon name="volumne" />
    </IconButton>
  );
}

export default PronounceName;
