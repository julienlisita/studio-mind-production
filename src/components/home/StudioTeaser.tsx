import PhotoReveal from '@/components/animations/PhotoReveal';
import Reveal from '@/components/animations/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';
import Photo from '@/components/ui/Photo';
import Marquee from './Marquee';

export default function StudioTeaser() {
  return (
    <section id="studio" aria-labelledby="titre-studio" className="on-silver overflow-hidden">
      <Marquee text="Le studio" />
      <div className="wrap flex flex-wrap items-start px-6 pb-[84px] bureau:flex-nowrap bureau:gap-16 bureau:px-16 bureau:pb-[130px]">
        <PhotoReveal className="relative -mx-6 -mt-[18px] h-[clamp(400px,108vw,680px)] w-[calc(100%+48px)] flex-none bureau:mx-0 bureau:-mt-[34px] bureau:h-[720px] bureau:w-auto bureau:min-w-0 bureau:flex-[1_1_640px]">
          <Photo
            name="studioInstrumentBatterie2"
            alt="Batterie installée dans la pièce de prise de son, sur un sol en terre cuite"
            sizes="(min-width: 1081px) 750px, 100vw"
            position="50% 78%"
            mobilePosition="50% 78%"
            filter="grayscale(1) contrast(1.12)"
          />
        </PhotoReveal>
        <div className="min-w-0 basis-full pt-11 bureau:flex-[1_1_440px] bureau:pt-[72px]">
          <Reveal
            as="h2"
            id="titre-studio"
            className="title text-[clamp(34px,9.6vw,50px)] bureau:text-[min(50px,3.5vw)]"
          >
            Un espace dédié à la création
          </Reveal>
          <p className="mb-[30px] mt-[26px] text-[19px] leading-[1.6] text-[color:var(--color-text-on-silver)]">
            Une régie, des instruments à portée de main, une pièce qui a son caractère. Le matériel
            est là pour servir la musique, et vous pour la jouer.
          </p>
          <ArrowLink href="/studio" tone="dark">
            Découvrir le studio
          </ArrowLink>
          <div className="mt-16 flex items-start gap-5">
            <PhotoReveal className="relative aspect-square w-[58%]">
              <Photo
                name="studioMaterielRackAnalogique"
                alt="Rack de traitement analogique"
                sizes="(min-width: 1081px) 320px, 55vw"
                filter="grayscale(1) contrast(1.1)"
              />
            </PhotoReveal>
            <PhotoReveal className="relative mt-[72px] aspect-[3/4] w-[calc(42%-20px)]">
              <Photo
                name="studioMaterielAmplis"
                alt="Micro placé devant un ampli guitare"
                sizes="(min-width: 1081px) 230px, 40vw"
                filter="grayscale(1) contrast(1.1)"
              />
            </PhotoReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
