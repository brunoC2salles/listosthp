import React from 'react';
import { Eyebrow } from '../ui/Eyebrow';
import { FONT_STACK } from '../ui/fontStack';
import { useIsMobile } from '../hooks/useIsMobile';

const ITEMS = [
  { num: '01', title: 'Riesgo de perder la vivienda', body: 'Valoración de alternativas ante impagos o procedimientos hipotecarios, según la fase y circunstancias del caso.' },
  { num: '02', title: 'Refinanciación hipotecaria', body: 'Estudio de posibles cambios en las condiciones de financiación, considerando cuotas, plazos, costes y riesgos.' },
  { num: '03', title: 'Deudas y negativas bancarias', body: 'Análisis de opciones para reorganizar compromisos financieros cuando las vías habituales no han funcionado.' },
];

export function Benefits() {
  const isMobile = useIsMobile();
  return (
    <section id="alternativas" style={{ background: '#F5F7FA', padding: isMobile ? '48px 20px' : '72px 40px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ marginBottom: isMobile ? 32 : 56 }}>
          <Eyebrow>Ámbitos de estudio</Eyebrow>
          <h2 style={{ font: `400 ${isMobile ? '32px' : '52px'}/1.08 ${FONT_STACK}`, letterSpacing: '-0.03em', color: '#0A0B0D', margin: '20px 0 0', textWrap: 'balance' }}>
            ¿Qué alternativas podemos <em style={{ color: '#3D8BF7', fontStyle: 'italic' }}>valorar</em>?
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, minmax(0, 1fr))', gap: isMobile ? 16 : 24 }}>
          {ITEMS.map((it) => (
            <article key={it.num} style={{ background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: 20, padding: isMobile ? 24 : 32 }}>
              <div style={{ font: `600 13px/1 ${FONT_STACK}`, letterSpacing: '0.14em', color: '#3D8BF7', marginBottom: 20 }}>{it.num}</div>
              <h3 style={{ font: `500 ${isMobile ? '22px' : '26px'}/1.15 ${FONT_STACK}`, letterSpacing: '-0.02em', color: '#0A0B0D', margin: '0 0 12px', textWrap: 'balance' }}>{it.title}</h3>
              <p style={{ font: `400 16px/1.6 ${FONT_STACK}`, color: '#4B5563', margin: 0, textWrap: 'pretty' }}>{it.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
