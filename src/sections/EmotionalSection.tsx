import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { SectionNode } from '../ui/SectionNode';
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
    <section id="por-que" style={{ position: 'relative', background: '#FFFFFF', padding: isMobile ? '56px 20px' : '96px 40px' }}>
      <SectionNode />
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader eyebrow="Las personas por delante de todo" maxWidth={820}>
          Una vivienda es <span style={{ color: '#3D8BF7' }}>mucho más</span> que una deuda.
        </SectionHeader>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: isMobile ? 20 : 56, maxWidth: 1000, margin: '0 auto' }}>
          {PARAGRAPHS.map((p, i) => (
            <p key={i} style={{ font: `400 ${isMobile ? '17px' : '18px'}/1.65 ${FONT_STACK}`, color: '#1A1A1A', margin: 0, textAlign: 'center', textWrap: 'pretty' }}>{p}</p>
          ))}
        </div>
        <div style={{ maxWidth: 720, margin: isMobile ? '40px auto 0' : '56px auto 0', textAlign: 'center' }}>
          <div aria-hidden="true" style={{ width: 48, height: 3, borderRadius: 2, background: '#3D8BF7', margin: '0 auto 24px' }} />
          <p style={{ font: `500 ${isMobile ? '22px' : '28px'}/1.35 ${FONT_STACK}`, letterSpacing: '-0.02em', color: '#0A0B0D', margin: 0, textWrap: 'balance' }}>
            Tu situación económica no determina tu valor como persona.
          </p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: isMobile ? 32 : 44 }}>
          <Button size="lg" onClick={onCTA} fullWidth={isMobile} style={{ whiteSpace: 'normal', maxWidth: '100%' }}>Hablemos de tu situación<ArrowRight size={16} /></Button>
        </div>
      </div>
    </section>
  );
}
