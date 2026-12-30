import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { externalProps, isExternal } from '@/components/ui/links';
import { images } from '@/data/images';
import { legalPages, links, navigation, site } from '@/data/site';
import './Footer.css';

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  const className = 'nav footer__link';
  if (isExternal(href)) {
    return (
      <a href={href} className={className} {...externalProps}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <h2 className="mb-3.5 text-base font-bold">{title}</h2>
      <div className="footer__list">{children}</div>
    </div>
  );
}

export default function Footer() {
  const logo = images.logoStudioMind;
  const [emailUser, emailDomain] = site.email.split('@');

  return (
    <footer className="footer">
      <div className="wrap px-6 pb-7 pt-14 bureau:px-16 bureau:pb-10 bureau:pt-[84px]">
        <div className="footer__columns">
          <div className="col-span-2 min-w-0 bureau:col-span-1">
            <Image
              src={logo.src}
              alt={`${site.name}, ${site.tagline}`}
              width={330}
              height={220}
              sizes="330px"
              className="-ml-[26px] -mt-[30px] h-[220px] w-[330px] max-w-none object-contain bureau:max-w-[calc(100%+26px)]"
            />
          </div>

          <Column title="Le site">
            {navigation.map((item) => (
              <FooterLink key={item.href} href={item.href}>
                {item.label}
              </FooterLink>
            ))}
          </Column>
          <Column title="Suivre le studio">
            <FooterLink href={links.studio.instagram}>Instagram</FooterLink>
            <FooterLink href={links.studio.facebook}>Facebook</FooterLink>
          </Column>
          <Column title="Matyeux Mind">
            <FooterLink href={links.matyeux.instagram}>Instagram</FooterLink>
            <FooterLink href={links.matyeux.facebook}>Facebook</FooterLink>
            <FooterLink href={links.matyeux.youtube}>YouTube</FooterLink>
          </Column>
          <Column title="Nous trouver">
            <FooterLink href={links.maps.place}>
              {site.address.street}
              <br />
              {site.address.postalCode} {site.address.city}
            </FooterLink>
            <a href={site.phone.href} className="nav footer__link">
              {site.phone.label}
            </a>
            <a href={`mailto:${site.email}`} className="nav footer__link break-words">
              {emailUser}
              <wbr />@{emailDomain}
            </a>
          </Column>
        </div>

        <div className="footer__bottom">
          <span className="basis-full bureau:mr-auto bureau:basis-auto">{site.name}</span>
          {legalPages.map((page) => (
            <FooterLink key={page.href} href={page.href}>
              {page.label}
            </FooterLink>
          ))}
        </div>
      </div>
    </footer>
  );
}
