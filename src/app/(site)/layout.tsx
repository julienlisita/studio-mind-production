import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MotionProvider from '@/components/animations/MotionProvider';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      {/* Sans JavaScript, les accordéons restent lisibles en entier. */}
      <noscript>
        <style>{`[data-panel]{grid-template-rows:1fr!important;visibility:visible!important;opacity:1!important}`}</style>
      </noscript>
      {/* `clip` et non `hidden` : l'en-tête doit rester collant. */}
      <div className="overflow-x-clip">
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
