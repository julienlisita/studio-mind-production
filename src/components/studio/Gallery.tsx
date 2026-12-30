'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from '@/components/ui/Icons';
import Photo from '@/components/ui/Photo';
import SquareButton from '@/components/ui/SquareButton';
import { gallery } from '@/data/studio';
import './Gallery.css';

const setPageScroll = (locked: boolean) => {
  document.documentElement.style.overflow = locked ? 'hidden' : '';
};

/**
 * Grille de photos agrandissables. `<dialog>` modal : le reste de la page est
 * inerte, le focus reste dans la fenêtre et Échap la ferme.
 */
export default function Gallery() {
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const thumbnails = useRef<(HTMLButtonElement | null)[]>([]);
  const photo = gallery[index];

  const show = (next: number) => setIndex((next + gallery.length) % gallery.length);

  const openAt = (i: number) => {
    setIndex(i);
    setPageScroll(true);
    dialogRef.current?.showModal();
    closeRef.current?.focus();
  };

  // Appelé à la fermeture, quelle qu'en soit la cause (bouton ou Échap).
  const onClose = () => {
    setPageScroll(false);
    thumbnails.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowLeft') show(index - 1);
    else if (event.key === 'ArrowRight') show(index + 1);
    else if (event.key === 'Tab') {
      const buttons = event.currentTarget.querySelectorAll('button');
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <>
      <div className="gallery">
        {gallery.map((item, i) => (
          <button
            key={item.image}
            ref={(element) => {
              thumbnails.current[i] = element;
            }}
            type="button"
            className="gallery__item"
            style={{ '--columns': item.columns, '--row': item.row } as React.CSSProperties}
            onClick={() => openAt(i)}
            aria-label={`Agrandir la photo : ${item.caption}`}
          >
            <Photo
              name={item.image}
              alt={item.alt}
              sizes="(min-width: 1081px) 560px, 100vw"
              position={item.position}
              mobilePosition={item.position}
              filter={item.filter}
              className="gallery__photo"
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Photo agrandie"
        onClose={onClose}
        onKeyDown={onKeyDown}
      >
        <div className="lightbox__content">
          <div className="lightbox__frame">
            <Photo
              name={photo.image}
              alt={photo.alt}
              sizes="(min-width: 900px) 900px, 100vw"
              filter={photo.filter}
              className="!object-contain"
            />
          </div>
          <div className="mt-4 flex items-center justify-between gap-5">
            <p aria-live="polite" className="text-[17px] leading-[1.4]">
              {photo.caption}
              <br />
              <span className="lightbox__count">
                {index + 1} sur {gallery.length}
              </span>
            </p>
            <div className="flex gap-2.5">
              <SquareButton onClick={() => show(index - 1)} aria-label="Photo précédente">
                <ChevronLeftIcon />
              </SquareButton>
              <SquareButton onClick={() => show(index + 1)} aria-label="Photo suivante">
                <ChevronRightIcon />
              </SquareButton>
              <SquareButton
                ref={closeRef}
                onClick={() => dialogRef.current?.close()}
                aria-label="Fermer"
              >
                <CloseIcon />
              </SquareButton>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
