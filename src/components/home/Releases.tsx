import Reveal from '@/components/animations/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';
import { ArrowIcon } from '@/components/ui/Icons';
import { externalProps } from '@/components/ui/links';
import Photo from '@/components/ui/Photo';
import { SHOW_PENDING } from '@/components/ui/Pending';
import { personalTracks } from '@/data/home';
import './Releases.css';

export default function Releases() {
  return (
    <section id="realisations" aria-labelledby="titre-realisations" className="releases">
      <div className="wrap px-6 py-20 pt-[88px] bureau:px-16 bureau:pb-[120px] bureau:pt-[140px]">
        <div className="releases__layout">
          <div className="releases__covers">
            <Reveal className="releases__cover-main">
              <Photo
                name="coverCetAstreNoir"
                alt="Visuel de « Cet astre noir », Matyeux Mind"
                sizes="(min-width: 1081px) 640px, 100vw"
              />
            </Reveal>
            <div className="releases__cover-second">
              <Photo
                name="coverGardonsEspoir"
                alt="Pochette de « Gardons espoir », Matyeux Mind"
                sizes="270px"
              />
            </div>
          </div>

          <div className="releases__content">
            <Reveal
              as="h2"
              id="titre-realisations"
              className="title releases__title text-[clamp(38px,11vw,60px)] bureau:text-[min(60px,4.2vw)]"
            >
              Le son parle de lui-même.
            </Reveal>
            <p className="releases__intro">
              Pour commencer, les titres personnels de Mathieu, sous le nom de Matyeux Mind.
            </p>
            <div className="releases__list">
              {personalTracks.map((track) => (
                <a key={track.title} className="track" href={track.href} {...externalProps}>
                  <span className="title title-compact track__title">{track.title}</span>
                  <span className="track__action">
                    {track.action} <ArrowIcon />
                  </span>
                  <span className="track__detail">{track.homeDetail}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="releases__projects">
          {/* Aucun projet client n'est encore fourni : bloc réservé au développement. */}
          {SHOW_PENDING && (
            <>
              <h3 className="mb-8 text-2xl font-bold">Enregistrés, mixés ou produits au studio</h3>
              <div className="mb-12 flex flex-wrap gap-8">
                {[1, 2, 3].map((slot) => (
                  <div key={slot} className="flex flex-[1_1_340px] items-center gap-5">
                    <div className="releases__slot">Pochette</div>
                    <p className="releases__slot-text">
                      <strong>[Titre]</strong>
                      <br />
                      [Artiste]
                      <br />
                      [Crédit exact du studio]
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
          <ArrowLink href="/realisations">Découvrir toutes les réalisations</ArrowLink>
        </div>
      </div>
    </section>
  );
}
