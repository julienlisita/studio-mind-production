import { PlayIcon } from '@/components/ui/Icons';
import { externalProps } from '@/components/ui/links';
import Photo from '@/components/ui/Photo';
import { filmedSessions } from '@/data/studio';
import '@/components/ui/PlaySquare.css';
import './FilmedSessions.css';

export default function FilmedSessions() {
  return (
    <>
      <div className="mt-12 flex flex-wrap items-baseline justify-between gap-x-16 gap-y-2 bureau:mt-16">
        <h3 className="title-compact text-[28px] font-extrabold bureau:text-[34px]">
          Et avec le son
        </h3>
        <p className="filmed__intro">Deux prises filmées au studio, à voir sur YouTube.</p>
      </div>
      <div className="filmed">
        {filmedSessions.map((session) => (
          <a
            key={session.href}
            className="filmed__card"
            href={session.href}
            aria-label={session.accessibleName}
            {...externalProps}
          >
            <Photo
              name={session.image}
              alt=""
              sizes="(min-width: 1081px) 650px, 100vw"
              filter="grayscale(1) contrast(1.05)"
              className="filmed__photo"
            />
            <span className="filmed__label">
              <span className="play-square" aria-hidden="true">
                <PlayIcon size={24} />
              </span>
              <span>
                <strong>{session.title}</strong>
                {session.detail}
              </span>
            </span>
          </a>
        ))}
      </div>
    </>
  );
}
