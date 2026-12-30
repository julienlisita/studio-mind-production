'use client';

import { useEffect, useState, type ReactNode } from 'react';
import ArrowLink from '@/components/ui/ArrowLink';
import { ArrowIcon } from '@/components/ui/Icons';
import Pending from '@/components/ui/Pending';
import Photo from '@/components/ui/Photo';
import { orientations, services, type ServiceAnchor } from '@/data/services';
import './ServicesExplorer.css';

const indexOfAnchor = (anchor: string) => services.findIndex((s) => s.anchor === anchor);

/** « Où en êtes-vous ? » et l'accordéon des prestations partagent l'ouverture. */
export default function ServicesExplorer({
  orientationHeader,
  servicesHeader,
}: {
  orientationHeader: ReactNode;
  servicesHeader: ReactNode;
}) {
  const [active, setActive] = useState(0);

  // `/prestations#mixage` ouvre la prestation et défile jusqu'à elle.
  useEffect(() => {
    let timer = 0;
    const openFromHash = () => {
      const anchor = window.location.hash.slice(1);
      const index = indexOfAnchor(anchor);
      if (index < 0) return;
      setActive(index);
      window.clearTimeout(timer);
      // Après la transition : la position dépend des panneaux ouverts au-dessus.
      timer = window.setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView();
      }, 550);
    };

    const frame = window.requestAnimationFrame(openFromHash);
    window.addEventListener('hashchange', openFromHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', openFromHash);
    };
  }, []);

  const select = (anchor: ServiceAnchor) => setActive(indexOfAnchor(anchor));

  return (
    <>
      <section aria-labelledby="titre-orientation" className="on-silver">
        <div className="wrap flex flex-wrap items-start gap-9 px-6 py-20 bureau:flex-nowrap bureau:gap-x-[88px] bureau:px-16 bureau:py-[120px]">
          <div className="min-w-0 basis-full bureau:flex-[1_1_360px]">{orientationHeader}</div>
          <div className="orientation">
            {orientations.map((item) => (
              <a
                key={item.phrase}
                className="orientation__row"
                href="#services"
                onClick={() => select(item.target)}
              >
                <span className="orientation__phrase">{item.phrase}</span>
                <span className="orientation__target">
                  {item.label} <ArrowIcon />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="services" aria-labelledby="titre-services" className="services">
        <div className="wrap flex items-stretch">
          <div className="min-w-0 flex-[1.12_1_0] px-6 pb-[72px] pt-[84px] bureau:py-[120px] bureau:pl-16 bureau:pr-[72px]">
            {servicesHeader}
            <div className="services__list">
              {services.map((service, i) => {
                const open = i === active;
                const id = `detail-${service.anchor}`;
                return (
                  <div
                    key={service.anchor}
                    id={service.anchor}
                    data-anchor
                    className="service"
                    data-open={open}
                  >
                    <h3>
                      <button
                        type="button"
                        className="title service__button"
                        onClick={() => setActive(i)}
                        aria-expanded={open}
                        aria-controls={id}
                      >
                        {service.title}
                      </button>
                    </h3>
                    <div id={id} className="service__panel" data-panel>
                      <div className="min-h-0 overflow-hidden">
                        <div className="relative mb-[22px] mt-1 h-[clamp(250px,70vw,520px)] bureau:hidden">
                          <Photo
                            name={service.photo.image}
                            alt={service.photo.alt}
                            sizes="(min-width: 1081px) 1px, 100vw"
                            position={service.photo.position}
                            mobilePosition={service.photo.position}
                            filter={service.photo.filter}
                          />
                        </div>
                        <p className="service__text">{service.text}</p>
                        <p className="service__audience">{service.audience}</p>
                        {'missing' in service && (
                          <Pending label={service.missing.pending} className="mt-[18px]" />
                        )}
                        <div className="pb-[38px] pt-[18px]">
                          <ArrowLink href="/contact">En parler avec Mathieu</ArrowLink>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div aria-hidden="true" className="services__preview">
            {services.map((service, i) => (
              <Photo
                key={service.anchor}
                name={service.photo.image}
                alt=""
                sizes="(min-width: 1081px) 700px, 1px"
                position={service.photo.position}
                filter={service.photo.filter}
                className="services__photo"
                style={{ opacity: i === active ? 1 : 0 }}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
