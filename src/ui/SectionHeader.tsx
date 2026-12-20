import React, { ReactNode } from 'react';
import { Eyebrow } from './Eyebrow';
import { FONT_STACK } from './fontStack';
import { useIsMobile } from '../hooks/useIsMobile';

type Props = {
  eyebrow?: string;
  children: ReactNode;
  dark?: boolean;
  maxWidth?: number;
};

export function SectionHeader({ eyebrow, children, dark = false, maxWidth = 880 }: Props) {
  const isMobile = useIsMobile();
  return (
    <div style={{ textAlign: 'center', maxWidth, margin: `0 auto ${isMobile ? 36 : 56}px` }}>
      {eyebrow && <Eyebrow color={dark ? 'rgba(255,255,255,0.55)' : '#6B7280'}>{eyebrow}</Eyebrow>}
      <h2 style={{ font: `400 ${isMobile ? '32px' : '52px'}/1.08 ${FONT_STACK}`, letterSpacing: '-0.03em', color: dark ? '#FFFFFF' : '#0A0B0D', margin: eyebrow ? '20px 0 0' : 0, textWrap: 'balance' }}>
        {children}
      </h2>
    </div>
  );
}
