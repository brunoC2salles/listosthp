import React from 'react';
import { Eyebrow } from '../ui/Eyebrow';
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
    <section id="metodo" style={{ background: '#FFFFFF', padding: isMobile ? '48px 20px' : '72px 40px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ marginBottom: isMobile ? 32 : 56 }}>
          <Eyebrow>Nuestro método</Eyebrow>
          <h2 style={{ font: `400 ${isMobile ? '32px' : '52px'}/1.08 ${FONT_STACK}`, letterSpacing: '-0.03em', color: '#0A0B0D', margin: '20px 0 0', maxWidth: 900, textWrap: 'balance' }}>
            Primero escuchamos. <span style={{ color: '#3D8BF7' }}>Después buscamos alternativas.</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, minmax(0, 1fr))', gap: isMobile ? 16 : 24 }}>
          {STEPS.map((s) => (
            <article key={s.num} style={{ background: '#F5F7FA', borderRadius: 20, padding: isMobile ? 24 : 32 }}>
              <div style={{ font: `600 12px/1 ${FONT_STACK}`, letterSpacing: '0.14em', color: '#3D8BF7', marginBottom: 20 }}>{s.num}</div>
              <h3 style={{ font: `500 ${isMobile ? '22px' : '26px'}/1.15 ${FONT_STACK}`, letterSpacing: '-0.02em', color: '#0A0B0D', margin: '0 0 12px' }}>{s.title}</h3>
              <p style={{ font: `400 16px/1.6 ${FONT_STACK}`, color: '#4B5563', margin: 0, textWrap: 'pretty' }}>{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
