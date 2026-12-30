'use client';

import { useState } from 'react';
import { PauseIcon, PlayIcon } from '@/components/ui/Icons';
import './Marquee.css';

/** Titre géant défilant, décoratif, que l'on peut arrêter. */
export default function Marquee({ text }: { text: string }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="marquee">
      <div aria-hidden="true" className="overflow-hidden">
        <div className="title marquee__track" data-paused={paused}>
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="pr-[0.32em]">
              {text}
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="marquee__toggle"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? 'Relancer le titre défilant' : 'Mettre le titre défilant en pause'}
      >
        {paused ? <PlayIcon /> : <PauseIcon />}
      </button>
    </div>
  );
}
