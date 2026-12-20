import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { SectionNode } from '../ui/SectionNode';
import { FONT_STACK } from '../ui/fontStack';
import { useIsMobile } from '../hooks/useIsMobile';

const PARAGRAPHS = [
  'En Tu Hogar Posible aspiramos a conseguir resultados que tengan sentido para las personas y sus familias. No queremos resolver un problema de hoy creando otro mañana.',
  'Por este motivo, nuestro compromiso es estudiar cada caso con rigor, humanidad y responsabilidad. Si una operación no resulta viable, es importante comunicarlo con claridad y transparencia.',
];

export function Commitment() {
  const isMobile = useIsMobile();
  return (
    <section id="compromiso" style={{ position: 'relative', background: '#F5F7FA', padding: isMobile ? '56px 20px' : '88px 40px' }}>
      <SectionNode />
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader eyebrow="Nuestro compromiso" maxWidth={820}>
          Detrás de cada número hay una vida.
        </SectionHeader>
        <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 20 : 16, maxWidth: isMobile ? 720 : 1040, margin: '0 auto' }}>
          {PARAGRAPHS.map((p, i) => (
            <p key={i} style={{ font: `400 ${isMobile ? '17px' : '18px'}/1.6 ${FONT_STACK}`, color: '#1A1A1A', margin: 0, textAlign: 'center', textWrap: 'balance' }}>{p}</p>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: isMobile ? 36 : 40 }}>
          <div aria-hidden="true" style={{ width: 48, height: 3, borderRadius: 2, background: '#3D8BF7', margin: '0 auto 20px' }} />
          <h3 style={{ font: `600 20px/1.2 ${FONT_STACK}`, letterSpacing: '-0.015em', color: '#0A0B0D', margin: '0 0 6px' }}>Tu Hogar Posible</h3>
          <p style={{ font: `400 16px/1.5 ${FONT_STACK}`, color: '#4B5563', margin: 0 }}>Las personas por delante de todo.</p>
        </div>
      </div>
    </section>
  );
}
