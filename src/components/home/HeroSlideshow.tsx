'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Photo from '@/components/ui/Photo';
import { PauseIcon, PlayIcon } from '@/components/ui/Icons';
import { heroSlides } from '@/data/home';
import { heroWaves, type Bar } from '@/data/waves';
import { usePrefersReducedMotion } from '@/lib/useMediaQuery';
import './HeroSlideshow.css';

const SLIDE_DURATION = 6500;
const TICK = 50;

function Wave({
  bars,
  className,
  ref,
}: {
  bars: readonly Bar[];
  className: string;
  ref?: (element: SVGSVGElement | null) => void;
}) {
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 124 36"
      preserveAspectRatio="none"
      className={className}
    >
      {bars.map(([x, y, width, height]) => (
        <rect key={x} x={x} y={y} width={width} height={height} />
      ))}
    </svg>
  );
}

export default function HeroSlideshow({ children }: { children: ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const [index, setIndex] = useState(0);
  const playing = choice ?? !reducedMotion;
  const progress = useRef(0);
  const waves = useRef<(SVGSVGElement | null)[]>([]);

  useEffect(() => {
    const draw = () => {
      // En pause, l'onde active est pleine.
      const value = playing ? progress.current : 1;
      waves.current.forEach((wave, i) => {
        if (!wave) return;
        wave.style.clipPath = `inset(0 ${i === index ? 100 - value * 100 : 100}% 0 0)`;
      });
    };
    draw();
    if (!playing) return;

    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const elapsed = Math.min(now - last, 200);
      last = now;
      if (document.hidden) return;
      progress.current += elapsed / SLIDE_DURATION;
      if (progress.current >= 1) {
        progress.current = 0;
        setIndex((i) => (i + 1) % heroSlides.length);
        return;
      }
      draw();
    }, TICK);

    return () => window.clearInterval(timer);
  }, [index, playing]);

  const select = (next: number) => {
    progress.current = 0;
    setIndex(next);
  };

  return (
    <section id="accueil" aria-labelledby="titre-accueil" className="hero">
      {heroSlides.map((slide, i) => (
        <Photo
          key={slide.image}
          name={slide.image}
          alt=""
          sizes="100vw"
          eager={i === 0}
          position={slide.position}
          mobilePosition={slide.mobilePosition}
          filter={`grayscale(1) contrast(1.05) brightness(${slide.brightness})`}
          className="hero__photo"
          style={{ opacity: i === index ? 1 : 0 }}
        />
      ))}
      <div aria-hidden="true" className="hero__veil" />

      <div className="wrap relative px-6 pb-7 pt-24 bureau:px-16 bureau:pb-[52px] bureau:pt-[120px]">
        {children}

        <div className="hero__controls" role="group" aria-label="Photos du studio">
          {heroSlides.map((slide, i) => (
            <button
              key={slide.image}
              type="button"
              className="hero__slide"
              onClick={() => select(i)}
              aria-label={`Photo ${i + 1} sur ${heroSlides.length} : ${slide.label}`}
              aria-pressed={i === index}
            >
              <span className="hero__wave">
                <Wave bars={heroWaves[i]} className="hero__wave-rest" />
                <Wave
                  bars={heroWaves[i]}
                  className="hero__wave-progress"
                  ref={(element) => {
                    waves.current[i] = element;
                  }}
                />
              </span>
              <span className="hero__label">{slide.label}</span>
            </button>
          ))}
          <button
            type="button"
            className="hero__toggle"
            onClick={() => setChoice(!playing)}
            aria-label={playing ? 'Mettre le diaporama en pause' : 'Lancer le diaporama'}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
        </div>
      </div>
    </section>
  );
}
