import Image from 'next/image';
import PhotoReveal from '@/components/animations/PhotoReveal';
import Reveal from '@/components/animations/Reveal';
import Button from '@/components/ui/Button';
import { ArrowIcon } from '@/components/ui/Icons';
import { externalProps } from '@/components/ui/links';
import Photo from '@/components/ui/Photo';
import { mapPlaces, studioOnMap } from '@/data/contact';
import { images } from '@/data/images';
import { links, site } from '@/data/site';
import './Access.css';

const external = (href: string, label: string) => (
  <a href={href} {...externalProps}>
    {label}
  </a>
);

export default function Access() {
  const address = `${site.address.street}, ${site.address.postalCode} ${site.address.city}`;

  return (
    <section id="acces" aria-labelledby="titre-acces" className="on-silver access">
      <div className="wrap px-6 pb-[84px] pt-16 bureau:px-16 bureau:pb-28 bureau:pt-24">
        <Reveal as="h2" id="titre-acces" className="title access__city">
          {site.address.city}
        </Reveal>

        <div className="mt-10 flex flex-col items-stretch gap-9 bureau:mt-14 bureau:flex-row bureau:gap-16">
          <PhotoReveal className="relative aspect-square self-stretch bureau:flex-[0_0_min(48.8%,640px)] bureau:self-start">
            <Photo
              name="panneauRoutierStudio"
              alt="Au bord de la route, un panneau fléché indique Studio Mind Production"
              sizes="(min-width: 1081px) 640px, 100vw"
            />
          </PhotoReveal>
          <div className="access__details">
            <p className="access__lead">
              Le studio est en Gironde, à proximité de Libourne. Écrivez, appelez, ou suivez-nous.
            </p>
            <dl>
              <div>
                <dt>E-mail</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="break-all">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Téléphone</dt>
                <dd>
                  <a href={site.phone.href}>{site.phone.label}</a>
                </dd>
              </div>
              <div>
                <dt>Adresse</dt>
                <dd>{external(links.maps.place, address)}</dd>
              </div>
              <div>
                <dt>Le studio</dt>
                <dd>
                  {external(links.studio.instagram, 'Instagram')}
                  {external(links.studio.facebook, 'Facebook')}
                </dd>
              </div>
              <div>
                <dt>Matyeux Mind</dt>
                <dd>
                  {external(links.matyeux.instagram, 'Instagram')}
                  {external(links.matyeux.facebook, 'Facebook')}
                  {external(links.matyeux.youtube, 'YouTube')}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 bureau:mt-[72px]">
          <a
            className="map"
            href={links.maps.place}
            aria-label={`Ouvrir dans Google Maps : ${site.name}, ${address}`}
            {...externalProps}
          >
            <div className="map__canvas">
              <Image
                src={images.planAcces.src}
                width={images.planAcces.width}
                height={images.planAcces.height}
                alt="Plan du secteur : le studio à Villegouge, au nord-ouest de Libourne"
                unoptimized
              />
              {mapPlaces.map((place) => (
                <span
                  key={place.name}
                  aria-hidden="true"
                  data-main={'main' in place}
                  data-secondary={'secondary' in place}
                  style={{ left: `${place.left}%`, top: `${place.top}%` }}
                >
                  {place.name}
                </span>
              ))}
              <span
                aria-hidden="true"
                className="map__pin"
                style={{ left: `${studioOnMap.left}%`, top: `${studioOnMap.top}%` }}
              />
              <span
                aria-hidden="true"
                className="map__tag"
                style={{ left: `${studioOnMap.left}%`, top: `${studioOnMap.top}%` }}
              >
                {studioOnMap.name}
              </span>
            </div>
            <div className="map__open" aria-hidden="true">
              Ouvrir dans Google Maps <ArrowIcon />
            </div>
          </a>
          <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href={links.maps.directions} className="w-full bureau:w-auto">
              Calculer mon itinéraire
            </Button>
            <small className="map__credit bureau:ml-auto">
              <a href={links.maps.attribution} {...externalProps}>
                Plan © les contributeurs d’OpenStreetMap
              </a>
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}
