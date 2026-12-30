'use client';

import { useState } from 'react';
import ArrowLink from '@/components/ui/ArrowLink';
import Pending, { SHOW_PENDING } from '@/components/ui/Pending';
import Photo from '@/components/ui/Photo';
import { featuredArtists } from '@/data/portfolio';
import './FeaturedArtists.css';

/** Survol, clic ou focus élargit un portrait. */
export default function FeaturedArtists({ hasCatalog }: { hasCatalog: boolean }) {
  const [active, setActive] = useState(0);

  return (
    <div className="artists">
      {featuredArtists.map((artist, i) => {
        const open = i === active;
        const id = `artiste-${i}`;
        return (
          <div
            key={artist.instrument}
            className="artists__card"
            data-open={open}
            onMouseEnter={() => setActive(i)}
          >
            <Photo
              name={artist.image}
              alt={artist.alt}
              sizes="(min-width: 1081px) 600px, 100vw"
              position={artist.position}
              mobilePosition={artist.mobilePosition ?? artist.position}
              filter={artist.filter}
            />
            <button
              type="button"
              className="artists__button"
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-expanded={open}
              aria-controls={id}
              aria-label={`Artiste ${i + 1}, ${artist.instrument.toLowerCase()}`}
            />
            <div className="artists__text">
              {SHOW_PENDING && (
                <p className="title title-compact text-[26px]">{artist.name.pending}</p>
              )}
              <p className="artists__instrument">{artist.instrument}</p>
              <div id={id} className="artists__details" data-panel>
                <div className="min-h-0 overflow-hidden">
                  <Pending label={artist.bio.pending} className="mb-2 mt-3.5 max-w-[400px]" />
                  {hasCatalog && (
                    <div>
                      <ArrowLink href="#catalogue" className="mt-2">
                        Voir au catalogue
                      </ArrowLink>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
