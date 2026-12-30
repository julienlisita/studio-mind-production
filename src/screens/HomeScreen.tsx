import Reveal from '@/components/animations/Reveal';
import ArtistTeaser from '@/components/home/ArtistTeaser';
import HomeHero from '@/components/home/HomeHero';
import Intro from '@/components/home/Intro';
import Releases from '@/components/home/Releases';
import ServicePanels from '@/components/home/ServicePanels';
import SessionsCarousel from '@/components/home/SessionsCarousel';
import StudioTeaser from '@/components/home/StudioTeaser';
import FinalCta from '@/components/patterns/FinalCta';
import Photo from '@/components/ui/Photo';

export default function HomeScreen() {
  return (
    <>
      <HomeHero />
      <Intro />
      <ServicePanels />
      <Releases />
      <StudioTeaser />
      <ArtistTeaser />
      <SessionsCarousel>
        <Reveal
          as="h2"
          id="titre-artistes"
          className="title max-w-[820px] text-[clamp(34px,9.6vw,60px)] bureau:text-[min(60px,4.2vw)]"
        >
          Ils sont passés derrière le micro.
        </Reveal>
      </SessionsCarousel>
      <FinalCta
        id="contact"
        title="Et si on parlait de votre projet ?"
        text="Une maquette, un texte, une simple envie : dites-nous où vous en êtes."
        className="bg-[var(--color-black)] bureau:[&>div]:py-[170px]"
        titleClassName="text-[clamp(44px,13vw,92px)] bureau:max-w-[900px] bureau:text-[min(92px,6.4vw)]"
        bodyClassName="bureau:flex-[0_1_330px]"
        background={
          <Photo
            name="studioRegiePanoramiqueCouleur"
            alt=""
            sizes="50vw"
            fill={false}
            filter="grayscale(1) blur(12px) brightness(.36)"
            className="absolute -left-10 -top-10 h-[calc(100%+80px)] w-[calc(100%+80px)] max-w-none"
          />
        }
      />
    </>
  );
}
