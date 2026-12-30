'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from '@/components/ui/Button';
import { externalProps } from '@/components/ui/links';
import { images } from '@/data/images';
import { links, navigation, site } from '@/data/site';
import { useMediaQuery } from '@/lib/useMediaQuery';
import './Header.css';

const SCROLL_THRESHOLD = 90;

const subscribeScroll = (onChange: () => void) => {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
};

export default function Header() {
  const pathname = usePathname();
  const wide = useMediaQuery('(min-width: 1081px)');
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > SCROLL_THRESHOLD,
    () => false
  );
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Fermeture au changement de page ou au passage en version ordinateur.
  const context = `${pathname}|${wide}`;
  const [lastContext, setLastContext] = useState(context);
  if (context !== lastContext) {
    setLastContext(context);
    setOpen(false);
  }

  // Menu ouvert : page non défilable, contenu et pied de page inertes.
  useEffect(() => {
    if (!open) return;
    const outside = document.querySelectorAll<HTMLElement>('main, footer');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };

    document.documentElement.style.overflow = 'hidden';
    outside.forEach((element) => (element.inert = true));
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.documentElement.style.overflow = '';
      outside.forEach((element) => (element.inert = false));
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);
  const current = (href: string) => (pathname === href ? ('page' as const) : undefined);
  const pages = navigation.filter((item) => item.href !== '/contact');
  const logo = images.logoStudioMindSmall;

  return (
    <header className="site-header" data-solid={scrolled || open}>
      <div className="wrap site-header__bar">
        <Link
          href="/"
          aria-label={`${site.name}, accueil`}
          onClick={close}
          className="leading-none"
        >
          <Image
            src={logo.src}
            alt="Studio Mind"
            width={140}
            height={53}
            loading="eager"
            className="h-[45px] w-[118px] object-contain bureau:h-[53px] bureau:w-[140px]"
          />
        </Link>

        <nav aria-label="Navigation principale" className="site-header__nav">
          {pages.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav"
              aria-current={current(item.href)}
            >
              {item.label}
            </Link>
          ))}
          <Button
            href="/contact"
            arrow={false}
            className="site-header__contact"
            aria-current={current('/contact')}
          >
            Contact
          </Button>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="burger"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          <span />
          <span />
        </button>
      </div>

      <nav id="menu-mobile" className="mobile-menu" data-open={open} aria-label="Menu mobile">
        {pages.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={close}
            className="title title-compact mobile-menu__link"
            aria-current={current(item.href)}
          >
            {item.label}
          </Link>
        ))}
        <Button
          href="/contact"
          className="mt-8 w-full"
          onClick={close}
          aria-current={current('/contact')}
        >
          Parlons de votre projet
        </Button>
        <div className="mt-5 flex flex-col items-start text-base">
          <a href={site.phone.href} className="nav py-2.5 text-xl font-bold">
            {site.phone.label}
          </a>
          <a href={links.maps.place} className="nav py-2.5" {...externalProps}>
            {site.address.street}, {site.address.postalCode} {site.address.city}
          </a>
        </div>
        <div className="mt-1 flex gap-7 text-base">
          <a className="nav py-2.5" href={links.studio.instagram} {...externalProps}>
            Instagram
          </a>
          <a className="nav py-2.5" href={links.studio.facebook} {...externalProps}>
            Facebook
          </a>
        </div>
      </nav>
    </header>
  );
}
