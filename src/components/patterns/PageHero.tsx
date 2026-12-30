import type { ReactNode } from 'react';
import clsx from 'clsx';
import './PageHero.css';

/** Ouverture d'une page : fond plein cadre, voile et contenu aligné en bas. */
export default function PageHero({
  background,
  veil,
  className,
  contentClassName,
  children,
}: {
  background: ReactNode;
  veil: 'studio' | 'services' | 'portfolio';
  className?: string;
  contentClassName?: string;
  children: ReactNode;
}) {
  return (
    <section id="haut" aria-labelledby="titre-haut" className={clsx('page-hero', className)}>
      {background}
      <div aria-hidden="true" className={`page-hero__veil page-hero__veil--${veil}`} />
      <div
        className={clsx(
          'wrap relative px-6 pb-9 pt-[120px] bureau:px-16 bureau:pt-[150px]',
          contentClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}
