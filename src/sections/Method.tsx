import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { SectionNode } from '../ui/SectionNode';
import { FONT_STACK } from '../ui/fontStack';
import { useIsMobile } from '../hooks/useIsMobile';

const STEPS = [
  { num: 'PASO 01', title: 'Comprender', body: 'Conocer las circunstancias y la necesidad real de cada persona.' },
  { num: 'PASO 02', title: 'Estudiar', body: 'Analizar la documentación y la viabilidad de las posibles soluciones.' },
  { num: 'PASO 03', title: 'Explicar', body: 'Presentar las opciones, sus condiciones y sus riesgos para que puedas decidir con información.' },
];

export function Method() {
  const isMobile = useIsMobile();
  return (
    <section id="metodo" style={{ position: 'relative', background: '#FFFFFF', padding: isMobile ? '56px 20px' : '96px 40px' }}>
      <SectionNode />
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader eyebrow="Nuestro método" maxWidth={820}>
          Primero escuchamos. <span style={{ color: '#3D8BF7' }}>Después buscamos alternativas.</span>
        </SectionHeader>
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, minmax(0, 1fr))', gap: isMobile ? 0 : 32, maxWidth: 1100, margin: '0 auto' }}>
          {!isMobile && <div aria-hidden="true" style={{ position: 'absolute', top: 18, left: '16.66%', right: '16.66%', height: 1, background: '#D1D5DB' }} />}
          {STEPS.map((s, i) => (
            <React.Fragment key={s.num}>
              {isMobile && i > 0 && <div aria-hidden="true" style={{ width: 1, height: 32, background: '#D1D5DB', margin: '0 auto' }} />}
              <article style={{ textAlign: 'center', position: 'relative' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', height: 36, padding: '0 18px', borderRadius: 9999, background: '#FFFFFF', border: '1.5px solid #3D8BF7', color: '#3D8BF7', font: `600 12px/1 ${FONT_STACK}`, letterSpacing: '0.14em', marginBottom: 24 }}>{s.num}</div>
                <h3 style={{ font: `500 ${isMobile ? '24px' : '28px'}/1.15 ${FONT_STACK}`, letterSpacing: '-0.02em', color: '#0A0B0D', margin: '0 0 12px' }}>{s.title}</h3>
                <p style={{ font: `400 16px/1.65 ${FONT_STACK}`, color: '#4B5563', margin: '0 auto', maxWidth: 320, textWrap: 'pretty' }}>{s.body}</p>
              </article>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
