"use client";

import React from "react";
import { Icon, IconButton } from "../ui";

function PronouncePawan() {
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
    <IconButton size="sm" variant="tertiary" onClick={pronounce} className="scale-100 animate-fade-in opacity-0">
      <Icon name="volumne" />
    </IconButton>
  );
}

export default PronouncePawan;
