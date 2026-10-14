'use client';

import { Volume2 } from 'lucide-react';

export function PronunciationControl({ audioUrl }: { audioUrl: string }) {
  const playPronunciation = () => {
    const audio = new Audio(audioUrl);
    audio.play().catch(() => undefined);
  };

  return (
    <button
      type="button"
      onClick={playPronunciation}
      className="pronunciation-button"
      aria-label="Listen to pronunciation"
      title="Listen to pronunciation"
    >
      <Volume2 aria-hidden="true" size={14} strokeWidth={1.8} />
    </button>
  );
}
