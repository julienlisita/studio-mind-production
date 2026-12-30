'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PauseIcon, PlayIcon } from '@/components/ui/Icons';
import SquareButton from '@/components/ui/SquareButton';
import { images, type ImageName } from '@/data/images';
import { mosaicRows } from '@/data/portfolio';
import '@/components/patterns/PageHero.css';
import './Mosaic.css';

// Une rangée par ligne : durée, sens et départ.
const ROWS = [
  { duration: '90s', direction: 'normal', delay: '-8s' },
  { duration: '104s', direction: 'reverse', delay: '-31s' },
  { duration: '82s', direction: 'normal', delay: '-55s' },
  { duration: '98s', direction: 'reverse', delay: '-19s' },
];

// Les pochettes gardent leurs proportions et leurs couleurs.
const isCover = (name: ImageName) => name.startsWith('cover');

/** Fond défilant de l'ouverture, avec son bouton de pause. */
export default function Mosaic({ intro }: { intro: React.ReactNode }) {
  const [paused, setPaused] = useState(false);

  return (
    <>
      <div className="mosaic" data-paused={paused} aria-hidden="true">
        {mosaicRows.map((row, r) => (
          <div
            key={r}
            className="mosaic__row"
            style={{
              animationDuration: ROWS[r].duration,
              animationDirection: ROWS[r].direction,
              animationDelay: ROWS[r].delay,
            }}
          >
            {[...row, ...row].map((name, i) => (
              <span key={i} className="mosaic__tile" data-cover={isCover(name)}>
                <Image
                  src={images[name].src}
                  alt=""
                  width={images[name].width}
                  height={images[name].height}
                  sizes={isCover(name) ? '260px' : '188px'}
                  draggable={false}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="page-hero__veil page-hero__veil--portfolio" />
      <div className="wrap relative px-6 pb-9 pt-[120px] bureau:px-16 bureau:pb-[52px] bureau:pt-[150px]">
        <h1
          id="titre-haut"
          className="title display -ml-0.5 text-[clamp(28px,9.5vw,102px)] bureau:-ml-[5px] bureau:text-[clamp(34px,8.6vw,124px)]"
        >
          Réalisations
        </h1>
        <div className="mt-[22px] flex items-end justify-between gap-6">
          {intro}
          <SquareButton
            className="square-button--small mosaic__toggle"
            onClick={() => setPaused((value) => !value)}
            aria-label={
              paused
                ? 'Relancer le défilement des pochettes'
                : 'Mettre en pause le défilement des pochettes'
            }
          >
            {paused ? <PlayIcon /> : <PauseIcon />}
          </SquareButton>
        </div>
      </div>
    </>
  );
}
