import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { FONT_STACK } from '../ui/fontStack';
import { useIsMobile } from '../hooks/useIsMobile';

const FAQS = [
  { q: '¿Una negativa del banco significa que no hay alternativas?', a: 'No necesariamente. Depende de la situación económica, la vivienda y las condiciones de financiación disponibles.' },
  { q: '¿Se puede estudiar un caso con impagos o registros de morosidad?', a: 'Se puede valorar individualmente, aunque estas circunstancias pueden limitar las opciones y no garantizan la aprobación.' },
  { q: '¿Refinanciar garantiza que conservaré mi vivienda?', a: 'No. La viabilidad depende del expediente y del estado de cualquier procedimiento. Una solicitud de financiación no suspende plazos judiciales.' },
  { q: '¿Qué debo valorar antes de aceptar una refinanciación?', a: 'El coste total, el plazo, las garantías, las comisiones y la capacidad de pago. Una cuota menor puede implicar un coste total mayor.' },
];

export function Faq() {
  const isMobile = useIsMobile();
  return (
    <section id="faq" style={{ background: '#FFFFFF', padding: isMobile ? '56px 20px' : '96px 40px' }}>
      <div style={{ maxWidth: 820, margin: '0 auto' }}>
        <SectionHeader>Preguntas frecuentes</SectionHeader>
        <div style={{ borderTop: '1px solid #E5E7EB' }}>
          {FAQS.map((f) => (
            <details key={f.q} style={{ borderBottom: '1px solid #E5E7EB', padding: '22px 0' }}>
              <summary style={{ cursor: 'pointer', font: `600 ${isMobile ? '17px' : '19px'}/1.4 ${FONT_STACK}`, letterSpacing: '-0.01em', color: '#0A0B0D' }}>{f.q}</summary>
              <p style={{ font: `400 16px/1.65 ${FONT_STACK}`, color: '#4B5563', margin: '12px 0 0', textWrap: 'pretty' }}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
