import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { SectionNode } from '../ui/SectionNode';
import { FONT_STACK } from '../ui/fontStack';
import { useIsMobile } from '../hooks/useIsMobile';

const METRICS = [
  { value: '+5 años', label: 'Al servicio de las familias' },
  { value: '+1.500', label: 'Familias atendidas' },
];

const PARAGRAPHS = [
  'Durante más de cinco años hemos acompañado a familias que atravesaban situaciones económicas especialmente difíciles, buscando alternativas allí donde parecía que las posibilidades se habían agotado.',
  'Conservar una vivienda, reorganizar las deudas o acceder a un hogar puede significar recuperar la estabilidad de toda una familia. Ese es el verdadero sentido de nuestro trabajo.',
];

export function Trajectory() {
  const isMobile = useIsMobile();
  return (
    <section id="trayectoria" style={{ position: 'relative', background: '#0A0B0D', color: '#fff', padding: isMobile ? '56px 20px' : '96px 40px' }}>
      <SectionNode />
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader eyebrow="Nuestra trayectoria" dark maxWidth={920}>
          Nuestro compromiso se mide en vidas, no solamente en operaciones financieras.
        </SectionHeader>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', maxWidth: 760, margin: isMobile ? '0 auto 36px' : '0 auto 56px' }}>
          {METRICS.map((m, i) => (
            <div key={m.label} style={{ textAlign: 'center', padding: isMobile ? '24px 0' : '8px 24px', borderTop: isMobile ? '1px solid rgba(255,255,255,0.16)' : 'none', borderLeft: !isMobile && i === 1 ? '1px solid rgba(255,255,255,0.16)' : 'none' }}>
              <div style={{ font: `400 ${isMobile ? '48px' : '72px'}/1.05 ${FONT_STACK}`, letterSpacing: '-0.03em', color: '#6FA9F9', marginBottom: 10 }}>{m.value}</div>
              <div style={{ font: `500 16px/1.4 ${FONT_STACK}`, color: 'rgba(255,255,255,0.8)' }}>{m.label}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: isMobile ? 20 : 56, maxWidth: 1000, margin: '0 auto' }}>
          {PARAGRAPHS.map((p, i) => (
            <p key={i} style={{ font: `400 ${isMobile ? '16px' : '18px'}/1.65 ${FONT_STACK}`, color: 'rgba(255,255,255,0.72)', margin: 0, textAlign: 'center', textWrap: 'pretty' }}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
