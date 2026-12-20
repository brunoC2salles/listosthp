import React from 'react';
import { Eyebrow } from '../ui/Eyebrow';
import { FONT_STACK } from '../ui/fontStack';
import { useIsMobile } from '../hooks/useIsMobile';

const PARAGRAPHS = [
  'En Tu Hogar Posible aspiramos a conseguir resultados que tengan sentido para las personas y sus familias. No queremos resolver un problema de hoy creando otro mañana.',
  'Por este motivo, nuestro compromiso es estudiar cada caso con rigor, humanidad y responsabilidad. Si una operación no resulta viable, es importante comunicarlo con claridad y transparencia.',
];

export function Commitment() {
  const isMobile = useIsMobile();
  return (
    <section id="compromiso" style={{ background: '#F5F7FA', padding: isMobile ? '48px 20px' : '72px 40px' }}>
      <div style={{ maxWidth: 820, margin: '0 auto' }}>
        <Eyebrow>Nuestro compromiso</Eyebrow>
        <h2 style={{ font: `400 ${isMobile ? '32px' : '52px'}/1.08 ${FONT_STACK}`, letterSpacing: '-0.03em', color: '#0A0B0D', margin: '20px 0 24px', textWrap: 'balance' }}>
          Detrás de cada número hay una vida.
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {PARAGRAPHS.map((p, i) => (
            <p key={i} style={{ font: `400 18px/1.6 ${FONT_STACK}`, color: '#1A1A1A', margin: 0, textWrap: 'pretty' }}>{p}</p>
          ))}
        </div>
        <h3 style={{ font: `600 20px/1.2 ${FONT_STACK}`, letterSpacing: '-0.015em', color: '#0A0B0D', margin: '32px 0 6px' }}>Tu Hogar Posible</h3>
        <p style={{ font: `400 16px/1.5 ${FONT_STACK}`, color: '#4B5563', margin: 0 }}>Las personas por delante de todo.</p>
      </div>
    </section>
  );
}
