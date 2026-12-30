// src/components/contact/ContactFormSection.tsx

import Section from '../layout/Section';
import SectionWrapper from '../layout/SectionWrapper';
import HeaderBlock from '../patterns/HeaderBlock';
import ContactForm from './ContactForm';

export default function ContactFormSection() {
  return (
    <Section>
      <SectionWrapper>
        <HeaderBlock
          eyebrow="Contact"
          title="Parlez-nous de votre projet"
          subtitle="Remplissez le formulaire, nous revenons vers vous."
          align="left"
        />
        <div className="max-w-2xl">
          <ContactForm />
        </div>
      </SectionWrapper>
    </Section>
  );
}
