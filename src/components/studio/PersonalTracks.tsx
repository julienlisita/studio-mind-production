import { ArrowIcon } from '@/components/ui/Icons';
import { externalProps } from '@/components/ui/links';
import Photo from '@/components/ui/Photo';
import { personalTracks } from '@/data/home';
import './PersonalTracks.css';

export default function PersonalTracks() {
  return (
    <div className="border-t border-[var(--color-line)]">
      {personalTracks.map((track) => (
        <a key={track.title} className="personal-track" href={track.href} {...externalProps}>
          <span className="personal-track__thumb">
            <Photo
              name={track.image}
              alt=""
              sizes="76px"
              position={track.thumbPosition}
              mobilePosition={track.thumbPosition}
            />
          </span>
          <span className="min-w-0">
            <span className="title title-compact personal-track__title">{track.title}</span>
            <span className="personal-track__type">{track.type}</span>
          </span>
          <span className="personal-track__action">
            {track.action} <ArrowIcon />
          </span>
        </a>
      ))}
    </div>
  );
}
