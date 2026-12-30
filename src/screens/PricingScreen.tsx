import PhotoReveal from '@/components/animations/PhotoReveal';
import Reveal from '@/components/animations/Reveal';
import PriceCards from '@/components/pricing/PriceCards';
import Questions from '@/components/pricing/Questions';
import QuoteBuilder from '@/components/pricing/QuoteBuilder';
import ArrowLink from '@/components/ui/ArrowLink';
import { SHOW_PENDING } from '@/components/ui/Pending';
import Photo from '@/components/ui/Photo';
import { priceFactors, questions } from '@/data/pricing';
import './PricingScreen.css';

export default function PricingScreen() {
  // En production, seules les questions ayant une réponse sont affichées.
  const visibleQuestions = questions.filter((q) => SHOW_PENDING || typeof q.answer === 'string');

  return (
    <>
      <section
        id="haut"
        aria-labelledby="titre-haut"
        className="relative overflow-hidden bg-[var(--color-black)]"
      >
        <Photo
          name="studioRegiePanoramiqueNb"
          alt=""
          sizes="100vw"
          fill={false}
          eager
          filter="grayscale(1) blur(7px) brightness(.46)"
          className="absolute -left-10 -top-10 h-[calc(100%+80px)] w-[calc(100%+80px)] max-w-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(var(--rgb-black)/.45)_0%,rgb(var(--rgb-black)/.1)_30%,rgb(var(--rgb-black)/.62)_100%)]"
        />
        <div className="wrap relative px-6 pb-[72px] pt-[140px] bureau:px-16 bureau:pb-[120px] bureau:pt-[190px]">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-7">
            <h1
              id="titre-haut"
              className="title display -ml-[3px] text-[clamp(46px,15.7vw,118px)] bureau:-ml-[5px] bureau:text-[clamp(46px,8.9vw,128px)]"
            >
              Tarifs
            </h1>
            <p className="mb-3 max-w-[470px] text-[19px] leading-[1.55]">
              Chaque projet musical est unique. Voici comment se calcule le prix de chaque
              prestation, avant un devis adapté au vôtre.
            </p>
          </div>
          <PriceCards />
        </div>
      </section>

      <section
        id="prix"
        aria-labelledby="titre-prix"
        className="overflow-hidden bg-[var(--color-anthracite)]"
      >
        <div className="wrap flex flex-col items-stretch bureau:flex-row">
          <PhotoReveal className="relative h-[clamp(380px,104vw,720px)] bureau:h-auto bureau:min-h-[760px] bureau:min-w-0 bureau:flex-[1_1_0]">
            <Photo
              name="sessionViolon01"
              alt="Une violoniste joue debout devant son pupitre, dans le studio"
              sizes="(min-width: 1081px) 620px, 100vw"
              position="50% 12%"
              mobilePosition="50% 12%"
              filter="grayscale(1) contrast(1.05)"
            />
          </PhotoReveal>
          <div className="min-w-0 px-6 pb-20 pt-16 bureau:flex-[1.35_1_0] bureau:pb-[110px] bureau:pl-[88px] bureau:pr-16 bureau:pt-[120px]">
            <Reveal
              as="h2"
              id="titre-prix"
              className="title text-[clamp(36px,10.2vw,60px)] bureau:text-[min(60px,4.2vw)]"
            >
              Ce qui fait varier le prix
            </Reveal>
            <dl className="factors">
              {priceFactors.map((factor) => (
                <div key={factor.title}>
                  <dt>{factor.title}</dt>
                  <dd>{factor.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="devis" aria-labelledby="titre-devis" className="on-silver">
        <div className="wrap px-6 py-[84px] bureau:px-16 bureau:py-[120px]">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
            <Reveal
              as="h2"
              id="titre-devis"
              className="title text-[clamp(38px,11vw,68px)] bureau:text-[min(68px,4.72vw)]"
            >
              Préparez votre devis
            </Reveal>
            <p className="mb-1 max-w-[400px] text-lg leading-normal text-[color:var(--color-text-on-silver)]">
              Deux réponses suffisent pour lancer la discussion. Vous pourrez tout préciser ensuite.
            </p>
          </div>
          <QuoteBuilder />
        </div>
      </section>

      {visibleQuestions.length > 0 && (
        <section
          id="questions"
          aria-labelledby="titre-questions"
          className="bg-[var(--color-night)]"
        >
          <div className="wrap flex flex-wrap items-start gap-10 px-6 py-[88px] bureau:flex-nowrap bureau:gap-x-[88px] bureau:px-16 bureau:py-[130px]">
            <div className="min-w-0 basis-full bureau:flex-[1_1_380px]">
              <Reveal
                as="h2"
                id="titre-questions"
                className="title text-[clamp(36px,10.2vw,56px)] bureau:text-[min(56px,3.9vw)]"
              >
                Questions pratiques
              </Reveal>
              <p className="mt-[26px] max-w-[380px] text-lg leading-[1.55] text-[color:var(--color-text-soft)]">
                Une autre question&nbsp;? Posez-la directement à Mathieu.
              </p>
              <div className="mt-[22px]">
                <ArrowLink href="/contact" tone="subtle">
                  Poser une question
                </ArrowLink>
              </div>
            </div>
            <Questions items={visibleQuestions} />
          </div>
        </section>
      )}
    </>
  );
}
