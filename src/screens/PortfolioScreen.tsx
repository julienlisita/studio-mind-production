import PhotoReveal from '@/components/animations/PhotoReveal';
import Reveal from '@/components/animations/Reveal';
import FinalCta from '@/components/patterns/FinalCta';
import PageNav from '@/components/patterns/PageNav';
import Catalog, { type CatalogEntry } from '@/components/portfolio/Catalog';
import FeaturedArtists from '@/components/portfolio/FeaturedArtists';
import Mosaic from '@/components/portfolio/Mosaic';
import Videos from '@/components/portfolio/Videos';
import ArrowLink from '@/components/ui/ArrowLink';
import Photo from '@/components/ui/Photo';
import { links } from '@/data/site';
import './PortfolioScreen.css';

const H2 = 'title text-[clamp(36px,10.2vw,64px)]';

export default function PortfolioScreen({ projects }: { projects: readonly CatalogEntry[] }) {
  // Catalogue vide : la section, son lien de sommaire et « Voir au catalogue » disparaissent.
  const hasCatalog = projects.length > 0;
  const nav = [
    ...(hasCatalog ? [{ href: '#catalogue', label: 'Le catalogue' }] : []),
    { href: '#artistes', label: 'Les artistes' },
    { href: '#personnels', label: 'Projets personnels' },
    { href: '#videos', label: 'Les vidéos' },
  ];

  return (
    <>
      <section
        id="haut"
        aria-labelledby="titre-haut"
        className="relative flex min-h-[620px] items-end overflow-hidden bg-[var(--color-black)] bureau:min-h-[776px]"
      >
        <Mosaic
          intro={
            <p className="max-w-[520px] text-lg leading-[1.55] bureau:text-[19px]">
              Des voix, des instruments, des univers différents. Le mieux est encore d’écouter.
            </p>
          }
        />
      </section>
      <PageNav items={nav} />

      {hasCatalog && (
        <section
          id="catalogue"
          aria-labelledby="titre-catalogue"
          className="bg-[var(--color-night)]"
        >
          <div className="wrap px-6 py-[88px] bureau:px-16 bureau:pb-[130px] bureau:pt-[120px]">
            <Reveal as="h2" id="titre-catalogue" className={`${H2} bureau:text-[min(64px,4.45vw)]`}>
              Passés par le studio
            </Reveal>
            <Catalog projects={projects} />
          </div>
        </section>
      )}

      <section id="artistes" aria-labelledby="titre-artistes" className="bg-[var(--color-black)]">
        <div className="wrap px-6 pb-9 pt-[88px] bureau:px-16 bureau:pb-12 bureau:pt-[120px]">
          <Reveal
            as="h2"
            id="titre-artistes"
            className={`${H2} max-w-[760px] bureau:text-[min(60px,4.2vw)]`}
          >
            Derrière les titres, des artistes
          </Reveal>
        </div>
        <FeaturedArtists hasCatalog={hasCatalog} />
      </section>

      <section id="personnels" aria-labelledby="titre-personnels" className="on-silver">
        <div className="wrap flex flex-wrap items-stretch gap-12 px-6 py-[88px] bureau:flex-nowrap bureau:gap-x-[72px] bureau:px-16 bureau:py-[120px]">
          <PhotoReveal className="portrait">
            <Photo
              name="matyeuxPortraitNb01"
              alt="Mathieu en costume, moue complice, une guitare acoustique posée à l’envers sur l’épaule"
              sizes="(min-width: 1081px) 480px, 100vw"
              position="50% 0"
              mobilePosition="50% 0"
              filter="grayscale(1) contrast(1.05)"
            />
          </PhotoReveal>
          <div className="flex min-w-0 basis-full flex-col justify-between gap-12 bureau:flex-[1_1_420px]">
            <div>
              <Reveal
                as="h2"
                id="titre-personnels"
                className={`${H2} bureau:text-[min(60px,4.2vw)]`}
              >
                Mathieu, côté artiste
              </Reveal>
              <p className="mt-7 max-w-[600px] text-[19px] leading-[1.6] text-[color:var(--color-text-on-silver)]">
                Sous le nom de Matyeux Mind, le fondateur du studio écrit et chante ses propres
                titres. Ils sont présentés à part, car ce ne sont pas des projets réalisés pour
                d’autres artistes.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-9 gap-y-3">
                <ArrowLink href={links.matyeux.youtube} tone="dark">
                  Sa chaîne YouTube
                </ArrowLink>
                <ArrowLink href="/studio#matyeux" tone="dark" arrow={false}>
                  Son parcours
                </ArrowLink>
              </div>
            </div>
            <div className="flex max-w-[640px] items-end gap-4 bureau:gap-8">
              <figure className="min-w-0 flex-[480_1_0]">
                <PhotoReveal className="max-w-[480px]">
                  <Photo
                    name="coverCetAstreNoir"
                    alt="Visuel de « Cet astre noir », Matyeux Mind"
                    sizes="(min-width: 1081px) 420px, 65vw"
                    fill={false}
                    className="h-auto w-full"
                  />
                </PhotoReveal>
                <figcaption className="cover-caption">
                  <strong>Cet astre noir</strong>Matyeux Mind
                </figcaption>
              </figure>
              <figure className="min-w-0 flex-[225_1_0]">
                <PhotoReveal className="max-w-[240px]">
                  <Photo
                    name="coverGardonsEspoir"
                    alt="Pochette de « Gardons espoir », Matyeux Mind"
                    sizes="(min-width: 1081px) 225px, 33vw"
                    fill={false}
                    className="h-auto w-full"
                  />
                </PhotoReveal>
                <figcaption className="cover-caption">
                  <strong>Gardons espoir</strong>Matyeux Mind
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section id="videos" aria-labelledby="titre-videos" className="bg-[var(--color-anthracite)]">
        <div className="wrap px-6 py-[88px] bureau:px-16 bureau:py-[130px]">
          <Reveal as="h2" id="titre-videos" className={`${H2} bureau:text-[min(64px,4.45vw)]`}>
            À regarder aussi
          </Reveal>
          <Videos />
        </div>
      </section>

      <FinalCta
        title="Et si le prochain titre était le vôtre ?"
        text="Un morceau vous a parlé ? Dites-nous lequel, c’est un bon point de départ."
        className="bg-[var(--color-black)] bureau:[&>div]:py-[120px]"
        titleClassName="text-[clamp(40px,12vw,80px)] bureau:max-w-[860px] bureau:text-[min(80px,5.6vw)]"
      />
    </>
  );
}
