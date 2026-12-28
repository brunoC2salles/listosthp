import React from 'react';
import { LeadForm } from '../sections/LeadForm';
import { Footer } from '../sections/Footer';
import { Logo } from '../ui/Logo';

export function FormularioPage() {
  return (
    <div className="thp" style={{ background: '#fff' }}>
      <header style={{ background: '#fff', padding: '16px 20px', display: 'flex', justifyContent: 'center' }}>
        <a href="/" aria-label="Tu Hogar Posible"><Logo /></a>
      </header>
      <LeadForm cta="Solicitar valoración" claro />
      <Footer />
    </div>
  );
}
