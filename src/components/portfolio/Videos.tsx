import ArrowLink from '@/components/ui/ArrowLink';
import { PlayIcon } from '@/components/ui/Icons';
import { externalProps } from '@/components/ui/links';
import Photo from '@/components/ui/Photo';
import { links } from '@/data/site';
import { filmedSessions } from '@/data/studio';
import '@/components/ui/PlaySquare.css';
import './Videos.css';

const CLIPS = [
  { title: 'Fragile', image: 'clipFragile', href: links.youtube.fragile },
  { title: 'Extra', image: 'clipExtra', href: links.youtube.extra },
] as const;

export default function Videos() {
  return (
    <>
      <div className="clips">
        {CLIPS.map((clip) => (
          <a
            key={clip.title}
            className={`clip clip--${clip.title.toLowerCase()}`}
            href={clip.href}
            aria-label={`Voir le clip ${clip.title} de Matyeux Mind sur YouTube`}
            {...externalProps}
          >
            <Photo
              name={clip.image}
              alt=""
              sizes="(min-width: 1081px) 800px, 100vw"
              className="clip__photo"
            />
            <span className="title clip__title">{clip.title}</span>
            <span className="clip__label">
              <span className="play-square" aria-hidden="true">
                <PlayIcon size={24} />
              </span>
              <span>
                Clip personnel de Matyeux Mind
                <br />
                <span className="text-[color:var(--color-silver)]">Voir sur YouTube</span>
              </span>
            </span>
          </a>
        ))}
      </div>
      <div className="mt-14 border-t border-[var(--color-line)]">
        {filmedSessions.map((session) => (
          <div key={session.href} className="video-row">
            <div>
              <h3 className="title-compact text-[26px] font-extrabold">{session.title}</h3>
              <p className="video-row__detail">
                {session.detail.replace('Ballade rock,', 'Ballade rock, prise filmée au studio,')}
              </p>
            </div>
            <ArrowLink
              href={session.href}
              tone="subtle"
              aria-label={session.accessibleName.replace('Voir sur', 'Voir la vidéo sur')}
            >
              Voir la vidéo
            </ArrowLink>
          </div>
        ))}
      </div>
    </>
  );
}
