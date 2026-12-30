'use client';

import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { VIEWPORT } from '@/lib/motion';
import { useRevealGate } from './Reveal';
import './PhotoReveal.css';

/**
 * Dévoilement d'une photo de haut en bas, même principe que `Reveal`.
 *
 * La figure est observée, son contenu est rogné : un élément entièrement rogné
 * par `clip-path` n'est jamais considéré comme visible par le navigateur.
 */
export default function PhotoReveal({
  className = '',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const [ref, isHidden] = useRevealGate();
  const [seen, setSeen] = useState(false);

  return (
    <motion.figure
      ref={ref}
      className={`photo-reveal ${className}`}
      data-hidden={isHidden && !seen}
      viewport={VIEWPORT}
      onViewportEnter={() => setSeen(true)}
    >
      {children}
    </motion.figure>
  );
}
