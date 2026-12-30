import Link from 'next/link';
import type { ReactNode } from 'react';
import clsx from 'clsx';
import { ArrowIcon } from './Icons';
import { isExternal, externalProps } from './links';
import './Button.css';

type ButtonProps = {
  href: string;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
  onClick?: () => void;
  'aria-current'?: 'page';
};

/** Action principale (lien). Les boutons de formulaire utilisent la classe `btn`. */
export default function Button({ href, children, className, arrow = true, ...props }: ButtonProps) {
  const content = (
    <>
      {children}
      {arrow && <ArrowIcon />}
    </>
  );

  return isExternal(href) ? (
    <a href={href} className={clsx('btn', className)} {...externalProps} {...props}>
      {content}
    </a>
  ) : (
    <Link href={href} className={clsx('btn', className)} {...props}>
      {content}
    </Link>
  );
}
