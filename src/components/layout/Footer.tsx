// src/components/layout/Footer.tsx

import Link from 'next/link';
import Image from 'next/image';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      {/* Bloc principal */}
      <div className="footer-top">
        {/* Logo */}
        <div className="footer-logo">
          <Image
            src="/images/logo-white.png"
            alt="Logo du site"
            width={226}
            height={100}
            className="h-full w-auto"
          />
        </div>

        {/* Menu principal */}
        <nav className="footer-nav">
          <Link href="/">Accueil</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>

      {/* Séparateur */}
      <div className="footer-separator" />

      {/* Bloc inférieur */}
      <div className="footer-bottom">
        <p className="footer-copy">
          © {new Date().getFullYear()} Studio Mind Production – Tous droits réservés
        </p>
        <nav className="footer-legal">
          <Link href="/legal/imprint">Mentions légales</Link>
          <Link href="/legal/privacy">Politique de confidentialité</Link>
        </nav>
      </div>
    </footer>
  );
}
