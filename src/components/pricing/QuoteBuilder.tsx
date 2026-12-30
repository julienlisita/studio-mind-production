'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { needs } from '@/data/contact';
import { MAX_TRACKS, QUOTE_KEY, quoteSentence } from '@/lib/quote';
import './QuoteBuilder.css';

export default function QuoteBuilder() {
  const [selected, setSelected] = useState<number[]>([1]);
  const [tracks, setTracks] = useState(3);
  const sentence = quoteSentence(selected, tracks);

  const toggle = (index: number) =>
    setSelected((current) =>
      current.includes(index)
        ? current.filter((i) => i !== index)
        : [...current, index].sort((a, b) => a - b)
    );

  const save = () => {
    if (selected.length === 0) return;
    try {
      sessionStorage.setItem(QUOTE_KEY, JSON.stringify({ texte: sentence, besoins: selected }));
    } catch {
      // Stockage indisponible : le formulaire de contact reste vide.
    }
  };

  return (
    <div className="mt-10 flex flex-col items-stretch gap-11 bureau:mt-14 bureau:flex-row bureau:gap-16">
      <div className="min-w-0 bureau:flex-[1.25_1_0]">
        <fieldset className="min-w-0">
          <legend className="quote__legend">De quoi avez-vous besoin&nbsp;?</legend>
          <div className="grid grid-cols-1 gap-2.5 bureau:grid-cols-2">
            {needs.map((need, i) => (
              <button
                key={need.label}
                type="button"
                className="quote__need"
                onClick={() => toggle(i)}
                aria-pressed={selected.includes(i)}
              >
                {need.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-11">
          <div className="flex items-baseline justify-between gap-5">
            <label htmlFor="nombre-titres" className="quote__legend !mb-0">
              Combien de titres&nbsp;?
            </label>
            <output htmlFor="nombre-titres" className="title title-compact text-[40px]">
              {tracks === MAX_TRACKS ? '12+' : tracks}
            </output>
          </div>
          <input
            id="nombre-titres"
            className="quote__range"
            type="range"
            min={1}
            max={MAX_TRACKS}
            step={1}
            value={tracks}
            onChange={(event) => setTracks(Number(event.target.value))}
            aria-valuetext={
              tracks === MAX_TRACKS
                ? '12 titres ou plus'
                : `${tracks} ${tracks > 1 ? 'titres' : 'titre'}`
            }
          />
          <div aria-hidden="true" className="quote__scale">
            <span>1</span>
            <span>12 et plus</span>
          </div>
        </div>
      </div>

      <div className="quote__summary">
        <div>
          <p className="mb-[18px] text-base text-[color:var(--color-silver)]">Votre demande</p>
          <p aria-live="polite" className="quote__sentence">
            {sentence}
          </p>
        </div>
        <div>
          <p className="mb-5 text-base leading-normal text-[color:var(--color-text-soft)]">
            Vous pourrez la compléter sur la page Contact avant de l’envoyer.
          </p>
          <Button href="/contact" className="w-full bureau:w-auto" onClick={save}>
            Demander un devis
          </Button>
        </div>
      </div>
    </div>
  );
}
