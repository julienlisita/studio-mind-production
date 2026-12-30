import Reveal from '@/components/animations/Reveal';
import FinalCta from '@/components/patterns/FinalCta';
import PageHero from '@/components/patterns/PageHero';
import ProcessSteps from '@/components/services/ProcessSteps';
import ServicesExplorer from '@/components/services/ServicesExplorer';
import ArrowLink from '@/components/ui/ArrowLink';
import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';

const H2 = 'title text-[clamp(36px,10.2vw,64px)] bureau:text-[min(64px,4.45vw)]';

export default function ServicesScreen() {
  return (
    <>
      <PageHero
        veil="services"
        className="bureau:min-h-[720px]"
        contentClassName="bureau:pb-14"
        background={
          <Photo
            name="studioMaterielMicrophones"
            alt="Un micro au premier plan, devant la batterie du studio"
            sizes="100vw"
            eager
            position="50% 34%"
            mobilePosition="34% 40%"
            filter="grayscale(1) contrast(1.1) brightness(.72)"
          />
        }
      >
        <h1
          id="titre-haut"
          className="title display -ml-0.5 text-[clamp(28px,10vw,108px)] bureau:-ml-[5px] bureau:text-[clamp(34px,8.7vw,126px)]"
        >
          Prestations
        </h1>
        <div className="mt-[22px] flex flex-wrap items-end justify-between gap-x-16 gap-y-[26px]">
          <p className="max-w-[540px] text-lg leading-[1.55] bureau:text-[19px]">
            De la première idée au morceau terminé, vous pouvez venir pour une seule étape ou pour
            toutes.
          </p>
          <Button href="/contact" className="w-full bureau:w-auto">
            Parlons de votre projet
          </Button>
        </div>
      </PageHero>

      <ServicesExplorer
        orientationHeader={
          <>
            <Reveal as="h2" id="titre-orientation" className={H2}>
              Où en <span className="whitespace-nowrap">êtes-vous&nbsp;?</span>
            </Reveal>
            <p className="mt-[26px] max-w-[380px] text-[19px] leading-[1.55] text-[color:var(--color-text-on-silver)]">
              Choisissez la phrase qui vous ressemble, nous vous montrons par où commencer.
            </p>
          </>
        }
        servicesHeader={
          <Reveal
            as="h2"
            id="titre-services"
            className="title title-compact mb-6 text-[22px] bureau:mb-9 bureau:text-[30px]"
          >
            Ce que nous faisons ici
          </Reveal>
        }
      />

      <section
        id="deroulement"
        aria-labelledby="titre-deroulement"
        className="overflow-hidden bg-[var(--color-black)]"
      >
        <div className="wrap px-6 pt-[88px] bureau:px-16 bureau:pt-[130px]">
          <Reveal as="h2" id="titre-deroulement" className={`${H2} max-w-[820px]`}>
            Du premier échange au morceau fini
          </Reveal>
        </div>
        <ProcessSteps />
      </section>

      <section
        id="ecoute"
        aria-labelledby="titre-ecoute"
        className="relative flex min-h-[520px] items-end overflow-hidden bg-[var(--color-black)] bureau:min-h-[600px]"
      >
        <Photo
          name="sessionGuitareAcoustique02"
          alt="Mains d’un guitariste sur une guitare acoustique, dans la pièce de prise de son"
          sizes="100vw"
          position="50% 44%"
          mobilePosition="50% 44%"
          filter="grayscale(1) contrast(1.05) brightness(.8)"
          className="max-bureau:!-top-[26%] max-bureau:!h-[126%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(0deg,rgb(var(--rgb-black)/.92)_0%,rgb(var(--rgb-black)/.3)_60%,rgb(var(--rgb-black)/.1)_100%)]"
        />
        <div className="wrap relative flex flex-wrap items-end justify-between gap-x-16 gap-y-6 px-6 pb-10 pt-[60px] bureau:px-16 bureau:pb-[60px] bureau:pt-20">
          <Reveal
            as="h2"
            id="titre-ecoute"
            className="title text-[clamp(40px,11.4vw,72px)] bureau:text-[min(72px,5vw)]"
          >
            Le résultat s’écoute.
          </Reveal>
          <ArrowLink href="/realisations" className="mb-1.5">
            Découvrir les réalisations
          </ArrowLink>
        </div>
      </section>

      <FinalCta
        title={'Un projet en tête\u00a0? Parlons-en.'}
        text="Chaque projet est différent. Un premier échange permet de savoir ce dont vous avez besoin, et ce dont vous pouvez vous passer."
        secondary={{ href: '/tarifs', label: 'Voir les tarifs' }}
        className="bg-[var(--color-anthracite)] bureau:[&>div]:py-[130px]"
        titleClassName="text-[clamp(40px,12vw,80px)] bureau:max-w-[860px] bureau:text-[min(76px,5.3vw)]"
      />
    </>
  );
}
