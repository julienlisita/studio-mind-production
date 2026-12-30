import Link from 'next/link';
import type { ReactNode } from 'react';
import clsx from 'clsx';
import { ArrowIcon } from './Icons';
import { isExternal, externalProps } from './links';
import './ArrowLink.css';

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  /** `subtle` : soulignement gris. `dark` : sur fond argent. */
  tone?: 'blue' | 'subtle' | 'dark';
  arrow?: boolean;
  className?: string;
  'aria-label'?: string;
};

export default function ArrowLink({
  href,
  children,
  tone = 'blue',
  arrow = true,
  className,
  ...props
}: ArrowLinkProps) {
  const classes = clsx('arrow-link', `arrow-link--${tone}`, className);
  const content = (
    <>
      {children}
      {arrow && <ArrowIcon />}
    </>
  );

  return isExternal(href) ? (
    <a href={href} className={classes} {...externalProps} {...props}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}
