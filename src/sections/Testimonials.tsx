import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { SectionNode } from '../ui/SectionNode';
import { Button } from '../ui/Button';
import { ArrowRight } from '../ui/Icons';
import { FONT_STACK } from '../ui/fontStack';
import { useIsMobile } from '../hooks/useIsMobile';

type Item = { tag: string; quote: string; person: string; example?: boolean };

const ITEMS: Item[] = [
  { tag: 'Conservar la vivienda', quote: '“Gracias a Tu Hogar Posible conseguí evitar que mi piso entrara en subasta y verme en la calle”.', person: 'M.ª Carmen' },
  { tag: 'Acceso a una vivienda', quote: '“Gracias a Tu Hogar Posible pude comprar la vivienda que mi familia necesitaba. Parecía imposible conseguirlo. Sentíamos que los bancos nos habían abandonado”.', person: 'Diego' },
  { tag: 'Refinanciación', quote: '“Gracias a Tu Hogar Posible conseguí refinanciar mi piso y mis hijos no han tenido que cambiar de ciudad ni de colegio”.', person: 'Toñi' },
  { tag: 'Caso ilustrativo · Refinanciación', quote: 'Ejemplo de situación: una familia necesita reorganizar sus cuotas tras recibir varias negativas bancarias.', person: 'Evelyn · perfil ficticio', example: true },
  { tag: 'Caso ilustrativo · Conservar el hogar', quote: 'Ejemplo de situación: una familia busca alternativas ante dificultades para afrontar su hipoteca.', person: 'Andrés Felipe · perfil ficticio', example: true },
];

type Props = { cta: string; onCTA: () => void };

export function Testimonials({ cta, onCTA }: Props) {
  const isMobile = useIsMobile();
  return (
    <section id="historias" style={{ position: 'relative', background: '#FFFFFF', padding: isMobile ? '56px 20px' : '96px 40px' }}>
      <SectionNode />
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader eyebrow="Historias que dan sentido a nuestro trabajo" maxWidth={820}>
          Personas que encontraron <span style={{ color: '#3D8BF7' }}>otra oportunidad.</span>
        </SectionHeader>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(6, minmax(0, 1fr))', gap: isMobile ? 16 : 24 }}>
          {ITEMS.map((it, i) => (
            <article key={it.person} style={{ gridColumn: isMobile ? 'auto' : i < 3 ? 'span 2' : 'span 3', background: it.example ? '#F5F7FA' : '#FFFFFF', border: '1px solid #E5E7EB', borderTop: '3px solid #3D8BF7', borderRadius: 20, padding: isMobile ? 28 : 36, boxShadow: it.example ? 'none' : '0 1px 2px rgba(10,11,13,0.04), 0 16px 40px -16px rgba(10,11,13,0.10)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ font: `600 11px/1.3 ${FONT_STACK}`, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#3D8BF7', marginBottom: 16 }}>{it.tag}</div>
              <p style={{ font: `400 ${isMobile ? '17px' : '19px'}/1.6 ${FONT_STACK}`, letterSpacing: '-0.01em', color: '#1A1A1A', margin: '0 0 24px', textWrap: 'pretty', flexGrow: 1 }}>{it.quote}</p>
              <div style={{ font: `600 14px/1.3 ${FONT_STACK}`, color: '#0A0B0D' }}>{it.person}</div>
            </article>
          ))}
        </div>
        <div style={{ marginTop: isMobile ? 48 : 72, maxWidth: 780, marginLeft: 'auto', marginRight: 'auto', textAlign: 'center' }}>
          <h3 style={{ font: `400 ${isMobile ? '24px' : '34px'}/1.2 ${FONT_STACK}`, letterSpacing: '-0.025em', color: '#0A0B0D', margin: '0 0 32px', textWrap: 'balance' }}>
            Para otros puede ser una operación financiera. Para nosotros, es el futuro de una familia.
          </h3>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Button size="lg" onClick={onCTA} fullWidth={isMobile} style={{ whiteSpace: 'normal', maxWidth: '100%' }}>{cta}<ArrowRight size={16} /></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
