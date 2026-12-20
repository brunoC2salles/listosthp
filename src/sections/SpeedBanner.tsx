import React from 'react';
import { SectionNode } from '../ui/SectionNode';
import { FONT_STACK } from '../ui/fontStack';
import { useIsMobile } from '../hooks/useIsMobile';

export function SpeedBanner() {
  const isMobile = useIsMobile();
  return (
    <section id="agilidad" aria-labelledby="agilidad-titulo" style={{ position: 'relative', background: '#0A0B0D', padding: isMobile ? '64px 20px' : '88px 40px' }}>
      <SectionNode />
      <div style={{ maxWidth: isMobile ? 860 : 1100, margin: '0 auto', textAlign: 'center' }}>
        <h2 id="agilidad-titulo" style={{ font: `500 ${isMobile ? '28px' : '44px'}/1.15 ${FONT_STACK}`, letterSpacing: '-0.02em', color: '#6FA9F9', margin: '0 0 28px', textWrap: 'balance' }}>
          TU RAPIDEZ TAMBIÉN MARCA LA DIFERENCIA.
        </h2>
        <p style={{ font: `500 ${isMobile ? '19px' : '24px'}/1.5 ${FONT_STACK}`, letterSpacing: '-0.01em', color: '#FFFFFF', margin: 0, textWrap: 'balance' }}>
          La rapidez con la que podamos avanzar en la búsqueda de una solución depende, en gran medida, de la agilidad con la que nos facilites la documentación solicitada.
        </p>
        <hr style={{ border: 0, borderTop: '1px solid rgba(255,255,255,0.2)', margin: isMobile ? '36px auto' : '32px auto', width: '40%' }} />
        <p style={{ font: `400 ${isMobile ? '16px' : '18px'}/1.6 ${FONT_STACK}`, color: 'rgba(255,255,255,0.72)', margin: '0 auto 24px', maxWidth: isMobile ? 680 : 960, textWrap: 'balance' }}>
          En Tu Hogar Posible nos comprometemos a trabajar con la máxima diligencia. Tu colaboración es fundamental para agilizar el proceso y evitar demoras innecesarias.
        </p>
        <p style={{ font: `600 ${isMobile ? '20px' : '24px'}/1.3 ${FONT_STACK}`, letterSpacing: '-0.015em', color: '#6FA9F9', margin: 0 }}>
          Trabajemos juntos. Cada día cuenta.
        </p>
      </div>
    </section>
  );
}
