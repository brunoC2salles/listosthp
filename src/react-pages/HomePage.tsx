import React from 'react';
import { TopNav } from '../sections/TopNav';
import { Hero } from '../sections/Hero';
import { Trajectory } from '../sections/Trajectory';
import { EmotionalSection } from '../sections/EmotionalSection';
import { Benefits } from '../sections/Benefits';
import { Method } from '../sections/Method';
import { SpeedBanner } from '../sections/SpeedBanner';
import { Commitment } from '../sections/Commitment';
import { Testimonials } from '../sections/Testimonials';
import { LeadForm } from '../sections/LeadForm';
import { Faq } from '../sections/Faq';
import { Footer } from '../sections/Footer';
import { SectionNode } from '../ui/SectionNode';
import { goToTally } from '../constants';

const HEADLINE = '¿No llegas a pagar tu hipoteca y el banco te ha cerrado las puertas?';
const NAV_CTA = 'Solicitar estudio';
const HERO_CTA = 'Quiero que estudiéis mi caso';
const FORM_CTA = 'Solicitar valoración';

export function HomePage() {
  return (
    <div className="thp">
      <TopNav cta={NAV_CTA} onCTA={goToTally} />
      <Hero headline={HEADLINE} cta={HERO_CTA} onCTA={goToTally} />
      <Trajectory />
      <EmotionalSection onCTA={goToTally} />
      <Benefits />
      <Method />
      <SpeedBanner />
      <Commitment />
      <Testimonials cta={HERO_CTA} onCTA={goToTally} />
      <div style={{ position: 'relative' }}>
        <SectionNode />
        <LeadForm cta={FORM_CTA} />
      </div>
      <Faq />
      <Footer />
    </div>
  );
}
