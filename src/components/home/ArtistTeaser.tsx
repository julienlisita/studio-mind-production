import PhotoReveal from '@/components/animations/PhotoReveal';
import Reveal from '@/components/animations/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';
import Photo from '@/components/ui/Photo';
import { links } from '@/data/site';
import './ArtistTeaser.css';

export default function ArtistTeaser() {
  return (
    <section id="matyeux" aria-labelledby="titre-matyeux" className="artist">
      <div className="wrap relative flex flex-wrap bureau:flex-nowrap">
        <div className="relative min-h-[clamp(500px,130vw,820px)] basis-full bureau:min-h-[900px] bureau:max-w-[790px] bureau:flex-[1_1_620px]">
          <Photo
            name="matyeuxConcertGuitareBleu"
            alt="Matyeux Mind sur scène à la guitare électrique, dans une lumière bleue"
            sizes="(min-width: 1081px) 790px, 100vw"
            position="30% 50%"
            mobilePosition="22% 30%"
          />
          <div aria-hidden="true" className="artist__veil" />
        </div>
        <div className="relative -mt-[104px] min-w-0 basis-full px-6 bureau:mt-0 bureau:flex-[1_1_560px] bureau:pb-[120px] bureau:pl-0 bureau:pr-16 bureau:pt-32">
          <Reveal
            as="h2"
            id="titre-matyeux"
            className="title text-[clamp(40px,11.6vw,72px)] bureau:-ml-24 bureau:text-[min(72px,5vw)]"
          >
            Un artiste au service des artistes.
          </Reveal>
          <Reveal className="artist__text mt-[26px] max-w-[500px] bureau:mt-10">
            <p className="mb-[18px]">
              Avant d’être à la console, Mathieu est au micro. Sous le nom de Matyeux Mind, il
              écrit, chante et joue de la guitare.
            </p>
            <p>
              Il connaît les deux places, celle de l’artiste et celle du technicien. C’est ce qui
              guide son écoute quand il travaille sur vos morceaux.
            </p>
          </Reveal>
          <div className="mt-[34px] flex flex-wrap gap-9">
            <ArrowLink href="/studio#matyeux">Découvrir son parcours</ArrowLink>
            <ArrowLink href={links.matyeux.youtube} tone="subtle" arrow={false}>
              Sa chaîne YouTube
            </ArrowLink>
          </div>
          <PhotoReveal className="relative -ml-6 mt-14 h-[clamp(240px,64vw,420px)] w-[calc(100%+48px)] bureau:ml-0 bureau:mt-16 bureau:h-[300px] bureau:w-[calc(100%+64px)]">
            <Photo
              name="matyeuxChantGuitareAcoustiqueNb"
              alt="Matyeux Mind chante en s’accompagnant à la guitare acoustique, en noir et blanc"
              sizes="(min-width: 1081px) 640px, 100vw"
              position="40% 30%"
              mobilePosition="40% 30%"
            />
          </PhotoReveal>
        </div>
      </div>
    </section>
  );
}
