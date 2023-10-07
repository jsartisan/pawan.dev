"use client";

import React from "react";
import { Button } from "./Button";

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

  return <Button icon="volume" variant="ghost" color="neutral" onClick={pronounce} />;
}

export default PronouncePawan;
