import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { SectionNode } from '../ui/SectionNode';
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
    <section id="alternativas" style={{ position: 'relative', background: '#F5F7FA', padding: isMobile ? '56px 20px' : '96px 40px' }}>
      <SectionNode />
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader eyebrow="Ámbitos de estudio">
          ¿Qué alternativas podemos <em style={{ color: '#3D8BF7', fontStyle: 'italic' }}>valorar</em>?
        </SectionHeader>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, minmax(0, 1fr))', gap: isMobile ? 16 : 24 }}>
          {ITEMS.map((it) => (
            <article key={it.num} style={{ background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: 20, padding: isMobile ? 28 : 40, textAlign: 'center', boxShadow: '0 1px 2px rgba(10,11,13,0.04), 0 16px 40px -16px rgba(10,11,13,0.10)' }}>
              <div style={{ font: `600 13px/1 ${FONT_STACK}`, letterSpacing: '0.14em', color: '#3D8BF7', marginBottom: 20 }}>{it.num}</div>
              <h3 style={{ font: `500 ${isMobile ? '22px' : '26px'}/1.2 ${FONT_STACK}`, letterSpacing: '-0.02em', color: '#0A0B0D', margin: '0 0 14px', textWrap: 'balance' }}>{it.title}</h3>
              <p style={{ font: `400 16px/1.65 ${FONT_STACK}`, color: '#4B5563', margin: 0, textWrap: 'pretty' }}>{it.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
