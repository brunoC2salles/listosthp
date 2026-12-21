import React, { CSSProperties, useEffect, useState } from 'react';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';
import { FONT_STACK } from '../ui/fontStack';
import { useIsMobile } from '../hooks/useIsMobile';

const navLink: CSSProperties = {
  font: `500 14px ${FONT_STACK}`,
  color: '#1A1A1A',
  textDecoration: 'none',
  letterSpacing: '-0.005em',
};

const menuLink: CSSProperties = {
  display: 'block',
  font: `500 18px/1.2 ${FONT_STACK}`,
  color: '#0A0B0D',
  textDecoration: 'none',
  letterSpacing: '-0.01em',
  padding: '14px 0',
  borderBottom: '1px solid rgba(10,11,13,0.08)',
};

type Props = {
  cta: string;
  onCTA: () => void;
  onInvest: () => void;
};

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0A0B0D" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      {open ? (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </>
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  );
}

export function TopNav({ cta, onCTA, onInvest }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!isMobile) setMenuOpen(false);
  }, [isMobile]);

  const solid = scrolled || (isMobile && menuOpen);
  const closeAnd = (fn: () => void) => () => { setMenuOpen(false); fn(); };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: solid ? 'rgba(255,255,255,0.95)' : 'transparent',
        backdropFilter: solid ? 'blur(12px)' : 'none',
        borderBottom: solid ? '1px solid rgba(10,11,13,0.06)' : '1px solid transparent',
        transition: 'all 200ms cubic-bezier(0.2, 0.8, 0.2, 1)',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: isMobile ? '16px 20px' : '20px 40px', display: 'grid', gridTemplateColumns: isMobile ? '1fr auto' : '1fr auto 1fr', alignItems: 'center', gap: isMobile ? 16 : 32 }}>
        <Logo />
        {!isMobile && (
          <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 32 }}>
            <a href="#alternativas" style={navLink}>Alternativas</a>
            <a href="#metodo" style={navLink}>Método</a>
          </nav>
        )}
        {isMobile ? (
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            style={{ width: 44, height: 44, borderRadius: 9999, border: '1px solid rgba(10,11,13,0.12)', background: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}
          >
            <MenuIcon open={menuOpen} />
          </button>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 12 }}>
            <Button variant="secondary" size="md" onClick={onInvest}>Invertir en Viviendas</Button>
            <Button size="md" onClick={onCTA}>{cta}</Button>
          </div>
        )}
      </div>

      {isMobile && menuOpen && (
        <div id="menu-movil" style={{ padding: '4px 20px 24px', display: 'flex', flexDirection: 'column', gap: 0 }}>
          <a href="#alternativas" style={menuLink} onClick={() => setMenuOpen(false)}>Alternativas</a>
          <a href="#metodo" style={menuLink} onClick={() => setMenuOpen(false)}>Método</a>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 20 }}>
            <Button variant="secondary" size="lg" fullWidth onClick={closeAnd(onInvest)}>Invertir en Viviendas</Button>
            <Button size="lg" fullWidth onClick={closeAnd(onCTA)}>{cta}</Button>
          </div>
        </div>
      )}
    </header>
  );
}
