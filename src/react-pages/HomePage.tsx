import React, { useState } from 'react';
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
import { Button } from '../ui/Button';
import { InvestorModal } from '../ui/InvestorModal';
import { FONT_STACK } from '../ui/fontStack';
import { goToTally } from '../constants';

const HEADLINE = '¿No llegas a pagar tu hipoteca y el banco te ha cerrado las puertas?';
const NAV_CTA = 'Solicitar estudio';
const HERO_CTA = 'Quiero que estudiéis mi caso';
const FORM_CTA = 'Solicitar valoración';

export function HomePage() {
  const [investOpen, setInvestOpen] = useState(false);
  const openInvest = () => setInvestOpen(true);
  return (
    <div className="thp">
      <TopNav cta={NAV_CTA} onCTA={goToTally} onInvest={openInvest} />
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
      <section style={{ background: '#F5F7FA', padding: '56px 20px', textAlign: 'center' }}>
        <h2 style={{ font: `500 28px/1.2 ${FONT_STACK}`, letterSpacing: '-0.02em', color: '#0A0B0D', margin: '0 auto 12px', maxWidth: 720, textWrap: 'balance' }}>¿Quieres invertir en viviendas de subasta?</h2>
        <p style={{ font: `400 16px/1.55 ${FONT_STACK}`, color: '#4B5563', margin: '0 auto 24px', maxWidth: 560, textWrap: 'balance' }}>Oportunidades con hasta un 40% de descuento sobre el precio.</p>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Button size="lg" onClick={openInvest}>Invertir en Viviendas</Button>
        </div>
      </section>
      <Footer />
      <InvestorModal open={investOpen} onClose={() => setInvestOpen(false)} />
    </div>
  );
}
