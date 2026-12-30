import type { ReactNode } from 'react';
import clsx from 'clsx';
import Reveal from '@/components/animations/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';
import Button from '@/components/ui/Button';
import './FinalCta.css';

type FinalCtaProps = {
  id?: string;
  title: string;
  text: string;
  secondary?: { href: string; label: string };
  /** Photo de fond facultative (accueil). */
  background?: ReactNode;
  className?: string;
  titleClassName: string;
  bodyClassName?: string;
};

/** Appel final d'une page. */
export default function FinalCta({
  id = 'suite',
  title,
  text,
  secondary,
  background,
  className,
  titleClassName,
  bodyClassName = 'bureau:flex-[0_1_400px]',
}: FinalCtaProps) {
  return (
    <section id={id} aria-labelledby={`titre-${id}`} className={clsx('final-cta', className)}>
      {background}
      <div
        className={clsx(
          'wrap relative flex flex-wrap items-end justify-between gap-10 px-6 py-[92px] bureau:flex-nowrap bureau:gap-16 bureau:px-16',
          background && 'final-cta__inner--photo'
        )}
      >
        <Reveal
          as="h2"
          id={`titre-${id}`}
          className={clsx('title min-w-0 basis-full bureau:flex-[1_1_700px]', titleClassName)}
        >
          {title}
        </Reveal>
        <div className={clsx('basis-full', bodyClassName)}>
          <p className="final-cta__text">{text}</p>
          <Button href="/contact" className="w-full bureau:w-auto">
            Parlons de votre projet
          </Button>
          {secondary && (
            <div className="mt-[18px]">
              <ArrowLink href={secondary.href} tone="subtle">
                {secondary.label}
              </ArrowLink>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
