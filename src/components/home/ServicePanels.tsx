'use client';

import { useState } from 'react';
import ArrowLink from '@/components/ui/ArrowLink';
import Photo from '@/components/ui/Photo';
import { servicePanels } from '@/data/home';
import './ServicePanels.css';

// Recadrage rapproché propre au panneau Mastering.
const PHOTO_STYLES: Partial<Record<string, { transform: string; transformOrigin: string }>> = {
  mastering: { transform: 'scale(1.5)', transformOrigin: '100% 78%' },
};

export default function ServicePanels() {
  const [active, setActive] = useState(0);

  return (
    <section id="prestations" aria-labelledby="titre-prestations" className="panels">
      {servicePanels.map((panel, i) => (
        <Photo
          key={panel.anchor}
          name={panel.image}
          alt=""
          sizes="100vw"
          position={panel.position}
          mobilePosition={panel.position}
          filter="grayscale(1) contrast(1.08) brightness(.8)"
          className="panels__photo"
          style={{ opacity: i === active ? 1 : 0, ...PHOTO_STYLES[panel.anchor] }}
        />
      ))}
      <div aria-hidden="true" className="panels__veil" />
      <h2 id="titre-prestations" className="title panels__title">
        De l’idée au son
      </h2>

      <div className="panels__wrap">
        <div className="panels__row">
          {servicePanels.map((panel, i) => {
            const open = i === active;
            return (
              <div
                key={panel.anchor}
                className="panel"
                data-open={open}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span aria-hidden="true" className="panel__rule" />
                <span aria-hidden="true" className="panel__cap" />
                <div className="panel__body">
                  <h3>
                    <button
                      type="button"
                      className="title title-compact panel__button"
                      onFocus={() => setActive(i)}
                      aria-expanded={open}
                      aria-controls={`panneau-${panel.anchor}`}
                    >
                      {panel.title}
                    </button>
                  </h3>
                  <div id={`panneau-${panel.anchor}`} className="panel__details" data-panel>
                    <div className="min-h-0 overflow-hidden">
                      <p className="panel__text">{panel.text}</p>
                      <ArrowLink
                        href={`/prestations#${panel.anchor}`}
                        aria-label={`Voir la prestation ${panel.title}`}
                      >
                        Voir la prestation
                      </ArrowLink>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
