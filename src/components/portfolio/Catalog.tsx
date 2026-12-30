'use client';

import { useState } from 'react';
import Image from 'next/image';
import { externalProps } from '@/components/ui/links';
import { catalogFilters, type Project } from '@/data/portfolio';
import '@/components/ui/ArrowLink.css';
import './Catalog.css';

/** Projet sans pochette : emplacement réservé au développement. */
export type CatalogEntry = Omit<Project, 'cover' | 'spotify' | 'youtube'> & {
  cover?: Project['cover'];
  spotify?: string;
  youtube?: string;
};

const SLOT_COLORS = ['var(--color-surface)', 'var(--color-anthracite)', 'var(--color-slot-alt)'];

export default function Catalog({ projects }: { projects: readonly CatalogEntry[] }) {
  const [filter, setFilter] = useState<(typeof catalogFilters)[number]>('Tous');
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [player, setPlayer] = useState<string | null>(null);

  const visible = projects
    .map((project, i) => ({ ...project, number: i + 1 }))
    .filter(
      (p) =>
        (filter === 'Tous' || p.credits.includes(filter)) && (!onlineOnly || p.spotify || p.youtube)
    );
  const count = visible.length;

  return (
    <>
      <div className="mt-9 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 bureau:mt-[52px]">
        <div role="group" aria-label="Filtrer par prestation" className="catalog__filters">
          {catalogFilters.map((name) => (
            <button
              key={name}
              type="button"
              className="catalog__filter"
              onClick={() => setFilter(name)}
              aria-pressed={filter === name}
            >
              {name}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="catalog__switch"
          role="switch"
          onClick={() => setOnlineOnly((value) => !value)}
          aria-checked={onlineOnly}
        >
          <span aria-hidden="true" className="catalog__switch-track" />À écouter en ligne
        </button>
      </div>

      <p role="status" className="catalog__count">
        {count} {count > 1 ? 'projets' : 'projet'}
      </p>

      {count === 0 ? (
        <div className="catalog__empty">
          <p className="title title-compact text-[32px]">Aucun projet ne correspond à ce choix.</p>
          <button
            type="button"
            className="arrow-link arrow-link--blue mt-5"
            onClick={() => {
              setFilter('Tous');
              setOnlineOnly(false);
            }}
          >
            Voir tout le catalogue
          </button>
        </div>
      ) : (
        <ul className="catalog__grid">
          {visible.map((project, i) => {
            const credits = project.credits.join(', ').toLowerCase();
            const spotifyId = project.spotify?.match(
              /open\.spotify\.com\/(?:intl-\w+\/)?(\w+)\/(\w+)/
            );
            return (
              <li key={project.number} className="project">
                <div
                  className="project__cover"
                  style={
                    project.cover
                      ? undefined
                      : { background: SLOT_COLORS[(project.number - 1) % 3] }
                  }
                  data-empty={!project.cover}
                >
                  {project.cover ? (
                    <Image
                      src={project.cover.src}
                      alt={project.cover.alt}
                      fill
                      sizes="(min-width: 1081px) 640px, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <>
                      <span aria-hidden="true" className="project__number">
                        {project.number}
                      </span>
                      <span className="project__slot">Pochette à fournir</span>
                    </>
                  )}
                </div>
                <div className="pt-4">
                  <h3 className="title-compact project__title">{project.title}</h3>
                  <p className="project__artist">{project.artist}</p>
                  <p className="project__credits">
                    {credits.charAt(0).toUpperCase() + credits.slice(1)}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-x-[22px]">
                    {project.spotify && (
                      <a
                        className="project__link"
                        href={project.spotify}
                        aria-label={`Écouter ${project.title} sur Spotify`}
                        {...externalProps}
                      >
                        Spotify
                      </a>
                    )}
                    {project.youtube && (
                      <a
                        className="project__link"
                        href={project.youtube}
                        aria-label={`Voir ${project.title} sur YouTube`}
                        {...externalProps}
                      >
                        YouTube
                      </a>
                    )}
                    {!project.spotify && !project.youtube && (
                      <span className="project__offline">Pas d’écoute en ligne</span>
                    )}
                  </div>
                </div>
                {/* Le lecteur Spotify n'est chargé qu'après un clic. */}
                {i === 0 &&
                  spotifyId &&
                  (player === project.spotify ? (
                    <iframe
                      title={`Lecteur Spotify : ${project.title}`}
                      src={`https://open.spotify.com/embed/${spotifyId[1]}/${spotifyId[2]}`}
                      className="mt-4 h-[152px] w-full border-0"
                      allow="encrypted-media"
                    />
                  ) : (
                    <button
                      type="button"
                      className="project__player"
                      onClick={() => setPlayer(project.spotify ?? null)}
                    >
                      Afficher le lecteur Spotify
                    </button>
                  ))}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
