import { Archivo } from 'next/font/google';
import './globals.css';

export { metadata } from './metadata';
export { viewport } from './viewport';

// L'axe de largeur est indispensable : les titres sont étendus (112 % et 125 %).
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={archivo.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
