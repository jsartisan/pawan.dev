"use client";

import React from "react";
import { Volume2 } from "react-feather";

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
    <button className="flex items-center">
      <Volume2 className="w-5 h-5 text-gray-400 hover:text-gray-500" onClick={pronounce} />
    </button>
  );
}

export default PronouncePawan;
