'use client';

import { useState } from 'react';
import Pending from '@/components/ui/Pending';
import Photo from '@/components/ui/Photo';
import { equipment } from '@/data/studio';
import './EquipmentAccordion.css';

/** Une famille de matériel ouverte à la fois, jamais zéro. La photo suit. */
export default function EquipmentAccordion({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-wrap items-start gap-x-[88px] gap-y-14 bureau:flex-nowrap">
      <div className="min-w-0 basis-full bureau:flex-[1.5_1_560px]">
        {children}
        <div className="equipment">
          {equipment.map((family, i) => {
            const open = i === active;
            const id = `materiel-${i}`;
            return (
              <div key={family.title} className="equipment__item" data-open={open}>
                <span aria-hidden="true" className="equipment__cap" />
                <h3>
                  <button
                    type="button"
                    className="title title-compact equipment__button"
                    onClick={() => setActive(i)}
                    aria-expanded={open}
                    aria-controls={id}
                  >
                    {family.title}
                  </button>
                </h3>
                <div id={id} className="equipment__panel" data-panel>
                  <div className="min-h-0 overflow-hidden">
                    <p className="equipment__text">{family.text}</p>
                    <Pending label={family.models.pending} className="mt-3.5" />
                    <div className="relative mt-5 h-[clamp(240px,62vw,460px)] bureau:hidden">
                      <Photo
                        name={family.photo.image}
                        alt={family.photo.alt}
                        sizes="(min-width: 1081px) 1px, 100vw"
                        position={family.photo.position}
                        mobilePosition={family.photo.position}
                        filter={family.photo.filter}
                      />
                    </div>
                    <div className="h-[30px]" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div aria-hidden="true" className="equipment__preview">
        {equipment.map((family, i) => (
          <Photo
            key={family.title}
            name={family.photo.image}
            alt=""
            sizes="(min-width: 1081px) 500px, 1px"
            position={family.photo.position}
            filter={family.photo.filter}
            className="equipment__photo"
            style={{ opacity: i === active ? 1 : 0 }}
          />
        ))}
      </div>
    </div>
  );
}
