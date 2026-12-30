// src/screens/ContactScreen.tsx

import ContactFormSection from '@/components/contact/ContactFormSection';
import PageHero from '@/components/patterns/PageHero';

export default function ContactScreen() {
  return (
    <div>
      <PageHero title="Contact" align="center" />
      <ContactFormSection />
    </div>
  );
}
