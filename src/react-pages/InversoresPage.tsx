import React from 'react';
import { InvestorModal } from '../ui/InvestorModal';
import { Footer } from '../sections/Footer';
import { Logo } from '../ui/Logo';

export function InversoresPage() {
  return (
    <div className="thp">
      <header style={{ background: '#fff', padding: '16px 20px', display: 'flex', justifyContent: 'center' }}>
        <a href="/" aria-label="Tu Hogar Posible"><Logo /></a>
      </header>
      <main style={{ background: '#F5F7FA', padding: '32px 16px 48px', display: 'flex', justifyContent: 'center' }}>
        <InvestorModal inline open onClose={() => {}} />
      </main>
      <Footer />
    </div>
  );
}
