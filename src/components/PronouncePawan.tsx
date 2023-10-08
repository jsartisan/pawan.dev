"use client";

import React from "react";
import { IconButton } from "./IconButton";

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

  return <IconButton icon="volume" variant="ghost" color="neutral" size="small" onClick={pronounce} />;
}

export default PronouncePawan;
