import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import NotFound from './(site)/not-found';

/** Adresses inconnues : même habillage que le reste du site. */
export default function RootNotFound() {
  return (
    <>
      <Header />
      <main>
        <NotFound />
      </main>
      <Footer />
    </>
  );
}
