import type { CSSProperties } from 'react';
import Image from 'next/image';
import clsx from 'clsx';
import { images, type ImageName } from '@/data/images';
import './Photo.css';

type PhotoProps = {
  name: ImageName;
  alt: string;
  /** Largeur d'affichage réaliste, pour le choix du fichier servi. */
  sizes: string;
  position?: string;
  mobilePosition?: string;
  filter?: string;
  /** Première image d'ouverture seulement. */
  eager?: boolean;
  /** Remplit son parent positionné (défaut) ou garde ses dimensions naturelles. */
  fill?: boolean;
  className?: string;
  style?: CSSProperties;
};

export default function Photo({
  name,
  alt,
  sizes,
  position,
  mobilePosition,
  filter,
  eager = false,
  fill = true,
  className,
  style,
}: PhotoProps) {
  const image = images[name];
  const vars = {
    '--pos': position,
    '--pos-mobile': mobilePosition ?? position,
  } as CSSProperties;

  return (
    <Image
      src={image.src}
      alt={alt}
      sizes={sizes}
      {...(fill ? { fill: true } : { width: image.width, height: image.height })}
      {...(eager && { loading: 'eager', fetchPriority: 'high' })}
      className={clsx('photo', className)}
      style={{ ...vars, filter, ...style }}
    />
  );
}
