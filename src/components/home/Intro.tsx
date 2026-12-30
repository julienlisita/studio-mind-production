import PhotoReveal from '@/components/animations/PhotoReveal';
import Reveal from '@/components/animations/Reveal';
import Photo from '@/components/ui/Photo';
import { introWave } from '@/data/waves';
import './Intro.css';

export default function Intro() {
  return (
    <section aria-labelledby="titre-intro" className="intro">
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 420"
        preserveAspectRatio="none"
        className="intro__wave"
      >
        {introWave.map(([x, y, width, height]) => (
          <rect key={x} x={x} y={y} width={width} height={height} />
        ))}
      </svg>
      <div className="wrap relative flex flex-wrap items-stretch bureau:flex-nowrap">
        <div className="min-w-0 basis-full px-6 pb-16 pt-[84px] bureau:flex-[1_1_560px] bureau:py-[150px] bureau:pl-16 bureau:pr-[72px]">
          <Reveal
            as="h2"
            id="titre-intro"
            className="title text-[clamp(38px,11vw,68px)] bureau:text-[min(68px,4.72vw)]"
          >
            Ici, on écoute avant d’enregistrer.
          </Reveal>
          <Reveal className="intro__text mt-7 max-w-[560px] bureau:ml-[88px] bureau:mt-11">
            <p className="mb-5">
              Studio Mind Production est un studio indépendant, à taille humaine, installé à
              Villegouge. Mathieu y accueille artistes, groupes et auteurs-compositeurs, du premier
              projet à l’album.
            </p>
            <p>
              Vous échangez directement avec lui, de la première idée au dernier réglage. L’exigence
              technique reste au service de ce que vous avez à dire.
            </p>
          </Reveal>
        </div>
        <PhotoReveal className="relative h-[clamp(380px,100vw,620px)] basis-full bureau:h-auto bureau:min-h-[680px] bureau:max-w-[640px] bureau:flex-[1_1_480px]">
          <Photo
            name="sessionPhotoGroupe01"
            alt="Mathieu et deux artistes, souriants, dans la régie du studio"
            sizes="(min-width: 1081px) 640px, 100vw"
            position="46% 30%"
            mobilePosition="22% 30%"
            filter="grayscale(1) contrast(1.08) brightness(.92)"
          />
        </PhotoReveal>
      </div>
    </section>
  );
}
