import React from 'react';
import { FONT_STACK } from '../ui/fontStack';
import { useIsMobile } from '../hooks/useIsMobile';

export function SpeedBanner() {
  const isMobile = useIsMobile();
  return (
    <section id="agilidad" aria-labelledby="agilidad-titulo" style={{ background: '#0A0B0D', padding: isMobile ? '56px 20px' : '88px 40px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center' }}>
        <h2 id="agilidad-titulo" style={{ font: `500 ${isMobile ? '30px' : '48px'}/1.12 ${FONT_STACK}`, letterSpacing: '-0.025em', color: '#6FA9F9', margin: '0 0 24px', textWrap: 'balance' }}>
          TU RAPIDEZ TAMBIÉN MARCA LA DIFERENCIA.
        </h2>
        <p style={{ font: `500 ${isMobile ? '19px' : '24px'}/1.5 ${FONT_STACK}`, letterSpacing: '-0.01em', color: '#FFFFFF', margin: 0, textWrap: 'balance' }}>
          La rapidez con la que podamos avanzar en la búsqueda de una solución depende, en gran medida, de la agilidad con la que nos facilites la documentación solicitada.
        </p>
        <hr style={{ border: 0, borderTop: '1px solid rgba(255,255,255,0.2)', margin: '32px auto', width: '60%' }} />
        <p style={{ font: `400 17px/1.6 ${FONT_STACK}`, color: 'rgba(255,255,255,0.72)', margin: '0 0 20px', textWrap: 'pretty' }}>
          En Tu Hogar Posible nos comprometemos a trabajar con la máxima diligencia. Tu colaboración es fundamental para agilizar el proceso y evitar demoras innecesarias.
        </p>
        <p style={{ font: `600 ${isMobile ? '20px' : '24px'}/1.3 ${FONT_STACK}`, letterSpacing: '-0.015em', color: '#6FA9F9', margin: 0 }}>
          Trabajemos juntos. Cada día cuenta.
        </p>
      </div>
    </section>
  );
}
