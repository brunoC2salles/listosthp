import React from 'react';
import { Eyebrow } from '../ui/Eyebrow';
import { Button } from '../ui/Button';
import { ArrowRight, Check } from '../ui/Icons';
import { TrustStrip } from './TrustStrip';
import { FONT_STACK } from '../ui/fontStack';
import { useIsMobile } from '../hooks/useIsMobile';

type Props = { headline: string; cta: string; onCTA: () => void };

const NOTES = ['Escucha personal', 'Estudio individualizado', 'Sin promesas de aprobación'];

export function Hero({ headline, cta, onCTA }: Props) {
  const isMobile = useIsMobile();
  return (
    <section id="top" style={{ background: '#FFFFFF', padding: isMobile ? '0 20px' : '0 40px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.15fr', gap: isMobile ? 40 : 64, alignItems: 'center', padding: isMobile ? '24px 0 40px' : '24px 0 56px' }}>
          <div>
            <Eyebrow>Refinanciación hipotecaria · Estudio personalizado</Eyebrow>
            <h1 style={{ font: `400 ${isMobile ? '36px' : '56px'}/1.06 ${FONT_STACK}`, letterSpacing: '-0.035em', color: '#0A0B0D', margin: isMobile ? '20px 0 16px' : '28px 0 24px', textWrap: 'balance' }}>{headline}</h1>
            <p style={{ font: `600 ${isMobile ? '19px' : '22px'}/1.35 ${FONT_STACK}`, letterSpacing: '-0.015em', color: '#3D8BF7', margin: '0 0 16px', maxWidth: 540, textWrap: 'balance' }}>
              En Tu Hogar Posible buscamos la mejor solución para tu situación.
            </p>
            <p style={{ font: `400 18px/1.55 ${FONT_STACK}`, color: '#4B5563', margin: '0 0 32px', maxWidth: 540, textWrap: 'pretty' }}>
              Estudiamos alternativas de refinanciación para afrontar dificultades hipotecarias y valorar las posibilidades de conservar tu vivienda.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <Button size={isMobile ? 'lg' : 'xl'} onClick={onCTA} fullWidth={isMobile} style={isMobile ? { whiteSpace: 'normal' } : undefined}>{cta}<ArrowRight size={18} /></Button>
            </div>
            <div style={{ display: 'flex', gap: isMobile ? 12 : 28, marginTop: isMobile ? 28 : 40, flexWrap: 'wrap' }}>
              {NOTES.map((t) => (
                <div key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, font: `500 13px/1 ${FONT_STACK}`, color: '#6B7280' }}>
                  <span style={{ color: '#3D8BF7', display: 'inline-flex' }}><Check size={14} /></span>{t}
                </div>
              ))}
            </div>
          </div>
          {!isMobile && (
            <div style={{ aspectRatio: '5 / 4', borderRadius: 24, overflow: 'hidden', background: '#F3F4F6' }}>
              <img src="https://i.postimg.cc/Vv92GXCG/thp-capa.jpg" alt="Pareja viendo opciones de vivienda en una tablet" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }} />
            </div>
          )}
        </div>
        <TrustStrip />
      </div>
    </section>
  );
}
