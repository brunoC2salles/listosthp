import React from 'react';
import { Eyebrow } from '../ui/Eyebrow';
import { Button } from '../ui/Button';
import { ArrowRight } from '../ui/Icons';
import { FONT_STACK } from '../ui/fontStack';
import { useIsMobile } from '../hooks/useIsMobile';

const PARAGRAPHS = [
  'Es el lugar donde has construido tu vida. Cuando su futuro se vuelve incierto, la preocupación puede extenderse al descanso, la salud, las relaciones y la convivencia familiar.',
  'Después de meses de dificultades, cartas y negativas, resulta comprensible que tomar decisiones sea cada vez más difícil. En Tu Hogar Posible queremos escuchar lo que hay detrás de cada expediente, sin juicios y con la atención que merece.',
];

export function EmotionalSection({ onCTA }: { onCTA: () => void }) {
  const isMobile = useIsMobile();
  return (
    <section id="por-que" style={{ background: '#FFFFFF', padding: isMobile ? '48px 20px' : '72px 40px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.1fr', gap: isMobile ? 32 : 96, alignItems: 'start' }}>
          <div>
            <Eyebrow>Las personas por delante de todo</Eyebrow>
            <h2 style={{ font: `400 ${isMobile ? '34px' : '56px'}/1.05 ${FONT_STACK}`, letterSpacing: '-0.035em', color: '#0A0B0D', margin: '24px 0 0', textWrap: 'balance' }}>
              Una vivienda es <span style={{ color: '#3D8BF7' }}>mucho más</span> que una deuda.
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 16 : 24, paddingTop: isMobile ? 8 : 32 }}>
            {PARAGRAPHS.map((p, i) => (
              <p key={i} style={{ font: `400 18px/1.6 ${FONT_STACK}`, color: '#1A1A1A', margin: 0, maxWidth: 560, textWrap: 'pretty' }}>{p}</p>
            ))}
            <p style={{ font: `500 18px/1.6 ${FONT_STACK}`, color: '#0A0B0D', margin: '8px 0 0', maxWidth: 560, letterSpacing: '-0.01em', borderLeft: '3px solid #3D8BF7', paddingLeft: 20, textWrap: 'pretty' }}>
              Tu situación económica no determina tu valor como persona.
            </p>
            <div style={{ marginTop: 8 }}>
              <Button size="lg" onClick={onCTA} fullWidth={isMobile}>Hablemos de tu situación<ArrowRight size={16} /></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
