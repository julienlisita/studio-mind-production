'use client';

import { useRef } from 'react';
import Link from 'next/link';
import ArrowLink from '@/components/ui/ArrowLink';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons';
import Pending from '@/components/ui/Pending';
import Photo from '@/components/ui/Photo';
import SquareButton from '@/components/ui/SquareButton';
import { carouselSessions } from '@/data/home';
import { sessionFilter } from '@/data/filters';
import { usePrefersReducedMotion } from '@/lib/useMediaQuery';
import './SessionsCarousel.css';

export default function SessionsCarousel({ children }: { children: React.ReactNode }) {
  const railRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const slide = (direction: 1 | -1) => {
    const step = window.matchMedia('(min-width: 1081px)').matches ? 480 : 304;
    railRef.current?.scrollBy({
      left: direction * step,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const onScroll = () => {
    const rail = railRef.current;
    if (!rail || !barRef.current) return;
    const range = rail.scrollWidth - rail.clientWidth;
    if (range > 0) {
      barRef.current.style.transform = `translateX(${(rail.scrollLeft / range) * 194}%)`;
    }
  };

  return (
    <section id="artistes" aria-labelledby="titre-artistes" className="sessions">
      <div className="wrap flex flex-wrap items-end justify-between gap-8 px-6 bureau:px-16">
        {children}
        <div className="flex gap-3">
          <SquareButton onClick={() => slide(-1)} aria-label="Sessions précédentes">
            <ChevronLeftIcon />
          </SquareButton>
          <SquareButton onClick={() => slide(1)} aria-label="Sessions suivantes">
            <ChevronRightIcon />
          </SquareButton>
        </div>
      </div>

      <div ref={railRef} onScroll={onScroll} className="sessions__rail">
        {carouselSessions.map((session) => (
          <Link
            key={session.title}
            href="/realisations"
            className="session-card"
            style={{ '--card-width': `${session.width}px` } as React.CSSProperties}
          >
            <Photo
              name={session.image}
              alt={`Session au studio : ${session.title.toLowerCase()}`}
              sizes={`(min-width: 1081px) ${session.width}px, 292px`}
              position={session.position}
              mobilePosition={session.position}
              filter={sessionFilter}
              className="session-card__photo"
            />
            <span aria-hidden="true" className="session-card__veil" />
            <span className="session-card__caption">
              <span className="title title-compact session-card__title">{session.title}</span>
              <span className="session-card__more">
                <span className="block pt-2.5 text-base leading-[1.45]">
                  Session d’enregistrement au studio.
                  <br />
                  <Pending inline label={session.artist.pending} />
                </span>
              </span>
            </span>
          </Link>
        ))}
      </div>

      <div className="wrap mt-7 flex flex-col items-stretch gap-6 px-6 bureau:mt-9 bureau:flex-row bureau:items-center bureau:justify-between bureau:gap-12 bureau:px-16">
        <div aria-hidden="true" className="sessions__track">
          <div ref={barRef} className="sessions__bar" />
        </div>
        <ArrowLink href="/realisations" className="self-start">
          Artistes et collaborations
        </ArrowLink>
      </div>
    </section>
  );
}
