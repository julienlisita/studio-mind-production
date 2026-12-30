// src/app/(site)/layout.tsx

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MotionProvider from '@/components/animations/MotionProvider';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <Header />
      <main className="flex-1" style={{ paddingTop: 'var(--header-offset)' }}>
        {children}
      </main>
      <div id="modal-root" />
      <Footer />
    </MotionProvider>
  );
}
