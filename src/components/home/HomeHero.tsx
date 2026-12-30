import ArrowLink from '@/components/ui/ArrowLink';
import Button from '@/components/ui/Button';
import HeroSlideshow from './HeroSlideshow';

export default function HomeHero() {
  return (
    <HeroSlideshow>
      <p className="mb-[22px] text-lg font-semibold">
        Studio d’enregistrement indépendant en Gironde
      </p>
      <h1
        id="titre-accueil"
        className="title display text-[clamp(46px,15.7vw,118px)] bureau:text-[clamp(52px,8.9vw,134px)]"
      >
        Donnez vie <br className="hidden bureau:inline" />à votre son.
      </h1>
      {/* La largeur laisse la place aux ondes du diaporama, posées à droite. */}
      <div className="mt-[26px] max-w-[560px] bureau:mt-10">
        <p className="mb-7 text-[17px] leading-normal text-[color:var(--color-text)] bureau:text-[19px]">
          Enregistrement, mixage, mastering et production musicale, au service de votre univers
          artistique, à proximité de Libourne.
        </p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 bureau:gap-8">
          <Button href="/contact" className="w-full bureau:w-auto">
            Parlons de votre projet
          </Button>
          <ArrowLink href="#realisations" arrow={false}>
            Écouter nos réalisations
          </ArrowLink>
        </div>
      </div>
    </HeroSlideshow>
  );
}
