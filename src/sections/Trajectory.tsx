import React from 'react';
import { Eyebrow } from '../ui/Eyebrow';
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
    <section id="trayectoria" style={{ background: '#0A0B0D', color: '#fff', padding: isMobile ? '48px 20px' : '72px 40px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <Eyebrow color="rgba(255,255,255,0.55)">Nuestra trayectoria</Eyebrow>
        <h2 style={{ font: `400 ${isMobile ? '32px' : '52px'}/1.08 ${FONT_STACK}`, letterSpacing: '-0.03em', color: '#fff', margin: '20px 0 0', maxWidth: 900, textWrap: 'balance' }}>
          Nuestro compromiso se mide en vidas, no solamente en operaciones financieras.
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: isMobile ? 8 : 40, margin: isMobile ? '32px 0' : '48px 0' }}>
          {METRICS.map((m) => (
            <div key={m.label} style={{ borderTop: '1px solid rgba(255,255,255,0.18)', padding: '24px 0' }}>
              <div style={{ font: `400 ${isMobile ? '44px' : '64px'}/1.05 ${FONT_STACK}`, letterSpacing: '-0.03em', color: '#6FA9F9', marginBottom: 10 }}>{m.value}</div>
              <div style={{ font: `500 16px/1.4 ${FONT_STACK}`, color: 'rgba(255,255,255,0.8)' }}>{m.label}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 760 }}>
          {PARAGRAPHS.map((p, i) => (
            <p key={i} style={{ font: `400 17px/1.6 ${FONT_STACK}`, color: 'rgba(255,255,255,0.72)', margin: 0, textWrap: 'pretty' }}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
