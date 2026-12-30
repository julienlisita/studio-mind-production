import PhotoReveal from '@/components/animations/PhotoReveal';
import Reveal from '@/components/animations/Reveal';
import FinalCta from '@/components/patterns/FinalCta';
import PageHero from '@/components/patterns/PageHero';
import PageNav from '@/components/patterns/PageNav';
import EquipmentAccordion from '@/components/studio/EquipmentAccordion';
import FilmedSessions from '@/components/studio/FilmedSessions';
import Gallery from '@/components/studio/Gallery';
import PersonalTracks from '@/components/studio/PersonalTracks';
import ArrowLink from '@/components/ui/ArrowLink';
import Pending from '@/components/ui/Pending';
import Photo from '@/components/ui/Photo';
import { links } from '@/data/site';
import './StudioScreen.css';

const NAV = [
  { href: '#lieu', label: 'Le lieu' },
  { href: '#materiel', label: 'Le matériel' },
  { href: '#matyeux', label: 'Matyeux Mind' },
  { href: '#galerie', label: 'La galerie' },
];

const H2 = 'title text-[clamp(34px,9.8vw,60px)]';

export default function StudioScreen() {
  return (
    <>
      <PageHero
        veil="studio"
        className="bureau:min-h-[780px]"
        contentClassName="flex flex-wrap items-end justify-between gap-x-16 gap-y-8 bureau:pb-14"
        background={
          <Photo
            name="studioRegiePanoramiqueCouleur"
            alt="La régie du studio : écrans, enceintes et appareils en rack, dans une lumière chaude"
            sizes="100vw"
            eager
            position="50% 45%"
            mobilePosition="50% 45%"
          />
        }
      >
        <h1
          id="titre-haut"
          className="title display text-[clamp(46px,14.6vw,118px)] bureau:text-[clamp(46px,8.9vw,134px)]"
        >
          Le studio
        </h1>
        <p className="mb-3.5 max-w-[430px] text-lg leading-[1.55] bureau:text-[19px]">
          À Villegouge, près de Libourne, un lieu à taille humaine pour jouer, chercher et
          enregistrer.
        </p>
      </PageHero>
      <PageNav items={NAV} />

      <section id="lieu" aria-labelledby="titre-lieu" className="studio-place">
        <div className="wrap flex flex-wrap items-stretch bureau:flex-nowrap">
          <div className="min-w-0 basis-full px-6 pb-14 pt-[84px] bureau:flex-[1_1_460px] bureau:pb-[110px] bureau:pl-16 bureau:pr-[72px] bureau:pt-[140px]">
            <Reveal as="h2" id="titre-lieu" className={`${H2} bureau:text-[min(56px,4vw)]`}>
              Un espace dédié à la création
            </Reveal>
            <Reveal className="studio-text mt-9 max-w-[480px]">
              <p className="mb-[18px]">
                Des instruments à portée de main, un sol en terre cuite, de la lumière. On y entre
                pour faire de la musique, simplement.
              </p>
              <p>
                Vous commencez par parler de votre projet avec Mathieu. Ensuite, vous vous
                installez, vous jouez, puis vous écoutez ensemble.
              </p>
            </Reveal>
            <Pending label="Histoire et création du studio à compléter" className="mt-7" />
          </div>
          <PhotoReveal className="relative h-[clamp(320px,82vw,640px)] basis-full bureau:h-auto bureau:min-h-[720px] bureau:min-w-0 bureau:flex-[1.45_1_640px]">
            <Photo
              name="studioMaterielPedalesEffets"
              alt="La pièce de prise de son : un ampli, un micro sur pied et des pédales sur un sol en terre cuite"
              sizes="(min-width: 1081px) 850px, 100vw"
              position="60% 60%"
              mobilePosition="60% 60%"
            />
          </PhotoReveal>
        </div>
      </section>

      <section aria-labelledby="titre-espaces" className="bg-[var(--color-black)]">
        <div className="wrap px-6 py-[88px] bureau:px-16 bureau:py-[110px]">
          <Reveal
            as="h2"
            id="titre-espaces"
            className={`${H2} max-w-[900px] bureau:text-[min(60px,4.2vw)]`}
          >
            D’un côté on joue, de l’autre on écoute.
          </Reveal>
          <div className="mt-10 flex flex-wrap items-start gap-x-[72px] gap-y-[52px] bureau:mt-16 bureau:flex-nowrap">
            <div className="min-w-0 basis-full bureau:flex-[1.55_1_560px]">
              <PhotoReveal className="relative -ml-6 h-[62vw] w-[calc(100%+24px)] bureau:ml-0 bureau:h-[500px] bureau:w-full">
                <Photo
                  name="studioInstrumentBatterie"
                  alt="Batterie installée dans la pièce de prise de son"
                  sizes="(min-width: 1081px) 750px, 100vw"
                  position="50% 100%"
                  mobilePosition="50% 100%"
                  filter="grayscale(1) contrast(1.1)"
                />
              </PhotoReveal>
              <h3 className="studio-room__title">La prise de son</h3>
              <p className="studio-room__text">
                Voix, guitare, batterie, trompette, violon : les instruments prennent place, et les
                micros s’installent autour d’eux.
              </p>
            </div>
            <div className="min-w-0 basis-full bureau:mt-[120px] bureau:flex-[1_1_400px]">
              <PhotoReveal className="relative aspect-square w-full">
                <Photo
                  name="sessionPhotoGroupe01"
                  alt="Trois personnes souriantes dans la régie du studio"
                  sizes="(min-width: 1081px) 500px, 100vw"
                  filter="grayscale(1) contrast(1.05)"
                />
              </PhotoReveal>
              <h3 className="studio-room__title">La régie</h3>
              <p className="studio-room__text">
                On y réécoute les prises, on compare, on choisit. C’est aussi là que se font le
                mixage et le mastering.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="materiel" aria-labelledby="titre-materiel" className="studio-gear">
        <Photo
          name="studioRegiePanoramiqueNb"
          alt=""
          sizes="50vw"
          fill={false}
          filter="grayscale(1) blur(12px) brightness(.3)"
          className="absolute -left-10 -top-10 h-[calc(100%+80px)] w-[calc(100%+80px)] max-w-none"
        />
        <div className="wrap relative px-6 py-[88px] bureau:px-16 bureau:py-[130px]">
          <EquipmentAccordion>
            <Reveal as="h2" id="titre-materiel" className={`${H2} bureau:text-[min(60px,4.2vw)]`}>
              Le matériel, au service de la musique
            </Reveal>
            <p className="mb-11 mt-[26px] max-w-[520px] text-[19px] leading-[1.55] text-[color:var(--color-text)]">
              Aucun appareil ne remplace une bonne prise. Bien choisi, il la met en valeur.
            </p>
          </EquipmentAccordion>
          <div className="mt-10">
            <ArrowLink href="/prestations">Voir les prestations</ArrowLink>
          </div>
        </div>
      </section>

      <section id="matyeux" aria-labelledby="titre-matyeux" className="studio-artist">
        <div className="wrap relative flex flex-row-reverse flex-wrap bureau:flex-nowrap">
          <div className="relative z-[1] order-2 -mt-24 min-w-0 basis-full px-6 pb-10 bureau:order-none bureau:mt-0 bureau:flex-[1_1_500px] bureau:pb-20 bureau:pl-0 bureau:pr-16 bureau:pt-[130px]">
            <Reveal
              as="h2"
              id="titre-matyeux"
              className="title text-[clamp(36px,10.4vw,72px)] bureau:text-[min(72px,5vw)]"
            >
              Mathieu à la console, Matyeux sur scène.
            </Reveal>
            <Reveal className="studio-text mt-10 max-w-[500px]">
              <p className="mb-[18px]">
                Le fondateur du studio est aussi auteur, chanteur et guitariste. Il signe ses
                chansons sous le nom de Matyeux Mind.
              </p>
              <p>
                Son univers réunit rock, acoustique et chanson française. Le vôtre peut être tout
                autre.
              </p>
            </Reveal>
            <Pending label="Parcours, dates et projets marquants à compléter" className="mt-7" />
          </div>
          <div className="relative order-1 min-h-[clamp(460px,118vw,820px)] basis-full bureau:order-none bureau:min-h-[760px] bureau:flex-[1_1_460px]">
            <Photo
              name="matyeuxConcertMicroNb"
              alt="Matyeux Mind sur scène, de profil devant le micro, une guitare électrique en bandoulière"
              sizes="(min-width: 1081px) 720px, 100vw"
              position="40% 30%"
              mobilePosition="40% 30%"
              filter="grayscale(1) contrast(1.05) brightness(1.08)"
            />
            <div aria-hidden="true" className="studio-artist__veil" />
          </div>
        </div>

        <div className="wrap flex flex-row-reverse flex-wrap items-center gap-9 px-6 pb-[72px] pt-6 bureau:flex-nowrap bureau:gap-x-[72px] bureau:px-16 bureau:pb-24 bureau:pt-[30px]">
          <PhotoReveal className="relative -mx-6 h-[clamp(240px,64vw,460px)] w-[calc(100%+48px)] flex-none bureau:-mr-16 bureau:ml-0 bureau:h-[400px] bureau:w-auto bureau:min-w-0 bureau:flex-[1.5_1_560px]">
            <Photo
              name="matyeuxPortraitStudioNb"
              alt="Portrait de Mathieu en studio, souriant, près d’un micro"
              sizes="(min-width: 1081px) 850px, 100vw"
              position="60% 40%"
              mobilePosition="60% 40%"
            />
          </PhotoReveal>
          <div className="min-w-0 basis-full bureau:flex-[1_1_380px]">
            <Reveal as="h3" className="title text-[30px] leading-[1.05] bureau:text-4xl">
              Il sait ce que c’est, d’être derrière le micro.
            </Reveal>
            <p className="studio-text studio-text--small mt-[22px]">
              Mathieu enregistre et joue ses propres chansons. Cette expérience d’artiste nourrit
              son écoute quand il travaille sur vos morceaux.
            </p>
          </div>
        </div>

        <div className="wrap flex flex-row-reverse flex-wrap items-start gap-x-[72px] gap-y-12 px-6 pb-[88px] bureau:flex-nowrap bureau:px-16 bureau:pb-[110px]">
          <div className="min-w-0 basis-full bureau:flex-[1.7_1_600px]">
            <h3 className="mb-2 text-2xl font-bold">Ses titres personnels</h3>
            <p className="mb-6 text-[17px] leading-normal text-[color:var(--color-silver)]">
              Ces morceaux sont ceux de Matyeux Mind, pas des projets réalisés pour d’autres
              artistes.
            </p>
            <PersonalTracks />
            <div className="mt-8 flex flex-wrap gap-x-9 gap-y-3">
              <ArrowLink href={links.matyeux.youtube} arrow={false}>
                Sa chaîne YouTube
              </ArrowLink>
              <ArrowLink href={links.matyeux.instagram} tone="subtle" arrow={false}>
                Son Instagram
              </ArrowLink>
              <ArrowLink href={links.matyeux.facebook} tone="subtle" arrow={false}>
                Son Facebook
              </ArrowLink>
            </div>
          </div>
          <PhotoReveal className="relative h-[clamp(320px,90vw,620px)] min-w-0 basis-full bureau:h-[560px] bureau:flex-[1_1_360px]">
            <Photo
              name="matyeuxSessionGuitareAcoustiqueNb02"
              alt="Mathieu joue de la guitare acoustique dans un studio, casque autour du cou"
              sizes="(min-width: 1081px) 480px, 100vw"
              position="42% 50%"
              mobilePosition="42% 50%"
              filter="grayscale(1) contrast(1.05)"
            />
          </PhotoReveal>
        </div>
      </section>

      <section id="galerie" aria-labelledby="titre-galerie" className="on-silver">
        <div className="wrap px-6 py-[84px] bureau:px-16 bureau:py-[120px]">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
            <Reveal
              as="h2"
              id="titre-galerie"
              className="title text-[clamp(38px,11vw,68px)] bureau:text-[min(68px,4.72vw)]"
            >
              En session
            </Reveal>
            <p className="mb-1.5 max-w-[380px] text-lg leading-normal text-[color:var(--color-text-on-silver)]">
              Des musiciens, leurs instruments et leurs micros. Choisissez une photo pour
              l’agrandir.
            </p>
          </div>
          <Gallery />
          <FilmedSessions />
        </div>
      </section>

      <FinalCta
        title="Et votre musique, elle en est où ?"
        text="Racontez-nous votre projet, même s’il tient encore en quelques notes."
        secondary={{ href: '/prestations', label: 'Voir les prestations' }}
        className="bg-[var(--color-anthracite)] bureau:[&>div]:py-[106px]"
        titleClassName="text-[clamp(40px,12vw,80px)] bureau:max-w-[820px] bureau:text-[min(80px,5.6vw)]"
      />
    </>
  );
}
