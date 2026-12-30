// src/screens/HomeScreen.tsx
// Page d’attente : remplacée lors de l’intégration de la maquette.

import Section from '@/components/layout/Section';
import SectionWrapper from '@/components/layout/SectionWrapper';
import Button from '@/components/ui/Button';
import PageTitle from '@/components/ui/PageTitle';

export default function HomeScreen() {
  return (
    <Section>
      <SectionWrapper className="flex flex-col items-center text-center">
        <PageTitle>Studio Mind Production</PageTitle>
        <p>Donnez vie à votre son</p>
        <Button href="/contact">Parlons de votre projet</Button>
      </SectionWrapper>
    </Section>
  );
}
