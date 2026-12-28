import React, { useEffect, useState } from 'react';
import { Button } from './Button';
import { ArrowRight } from './Icons';
import { FONT_STACK } from './fontStack';
import { sendLead, INVESTOR_WHATSAPP } from '../lib/leads';

type F = { nombre: string; email: string; telefono: string; zona: string; ahorros: string; website: string };

// inline: el mismo formulario como bloque de página (/inversores/), sin fondo ni botón de cerrar.
export function InvestorModal({ open, onClose, inline = false }: { open: boolean; onClose: () => void; inline?: boolean }) {
  const [f, setF] = useState<F>({ nombre: '', email: '', telefono: '', zona: '', ahorros: '', website: '' });
  const [err, setErr] = useState<string>('');
  const [busy, setBusy] = useState(false);
  const set = (k: keyof F) => (v: string) => setF((s) => ({ ...s, [k]: v }));

  useEffect(() => {
    if (!open || inline) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, onClose, inline]);

  if (!open) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.nombre.trim()) return setErr('Indícanos tu nombre');
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('Revisa tu correo');
    if (!/^[0-9 +-]{9,}$/.test(f.telefono)) return setErr('Teléfono no válido');
    if (!f.zona.trim()) return setErr('Indica la zona donde pretendes invertir');
    setErr('');
    setBusy(true);
    const ok = await sendLead({ tipo: 'inversor', nombre: f.nombre, email: f.email, telefono: f.telefono, zona: f.zona, ahorros: f.ahorros, website: f.website });
    setBusy(false);
    if (!ok) return setErr('No hemos podido enviar tus datos. Inténtalo de nuevo en unos minutos.');
    window.location.href = INVESTOR_WHATSAPP;
  };

  const Title = inline ? 'h1' : 'h3';

  const card = (
    <div onClick={(e) => e.stopPropagation()}
      style={{ background: '#fff', borderRadius: 24, padding: 32, width: '100%', maxWidth: 480, boxSizing: 'border-box', position: 'relative', boxShadow: '0 24px 64px rgba(10,11,13,0.25)', margin: 'auto' }}>
      {!inline && (
        <button type="button" onClick={onClose} aria-label="Cerrar"
          style={{ position: 'absolute', top: 16, right: 16, width: 36, height: 36, borderRadius: 9999, border: 0, background: '#F5F7FA', color: '#0A0B0D', font: `500 18px ${FONT_STACK}`, cursor: 'pointer' }}>×</button>
      )}
      <Title style={{ font: `500 26px/1.15 ${FONT_STACK}`, letterSpacing: '-0.02em', color: '#0A0B0D', margin: inline ? '0 0 12px' : '0 40px 12px 0', textWrap: 'balance' }}>Invertir en viviendas de subasta</Title>
      <p style={{ font: `400 15px/1.55 ${FONT_STACK}`, color: '#4B5563', margin: '0 0 24px', textWrap: 'pretty' }}>
        Te presentamos la oportunidad de invertir en viviendas de subasta con hasta un 40% de descuento sobre el precio, mediante la compraventa de viviendas de nuestros clientes y la cesión de derechos para alquiler con derecho a compra a nuestros clientes.
      </p>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <input type="text" name="hp_ref" id="hp_ref_inv" data-lpignore="true" data-1p-ignore="true" value={f.website} onChange={(e) => set('website')(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true"
          style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
        <Field label="Nombre" value={f.nombre} onChange={set('nombre')} placeholder="María García" />
        <Field label="Correo" value={f.email} onChange={set('email')} placeholder="maria@ejemplo.com" />
        <Field label="Teléfono" value={f.telefono} onChange={set('telefono')} placeholder="+34 600 123 456" />
        <Field label="¿En qué zona pretendes invertir?" value={f.zona} onChange={set('zona')} placeholder="Barcelona" />
        <Field label="Si tienes ahorros, ¿cuál es el importe?" value={f.ahorros} onChange={set('ahorros')} placeholder="80.000 € (opcional)" />
        {err && <div style={{ font: `400 13px/1.4 ${FONT_STACK}`, color: '#B91C1C' }}>{err}</div>}
        <Button type="submit" size="lg" fullWidth>{busy ? 'Enviando…' : 'Continuar por WhatsApp'}<ArrowRight size={16} /></Button>
      </form>
    </div>
  );

  if (inline) return card;

  return (
    <div role="dialog" aria-modal="true" aria-label="Invertir en viviendas" onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(10,11,13,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, overflowY: 'auto' }}>
      {card}
    </div>
  );
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label>
      <div style={{ font: `600 11px/1.3 ${FONT_STACK}`, color: '#4B5563', letterSpacing: '0.10em', textTransform: 'uppercase', marginBottom: 8 }}>{label}</div>
      <input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)}
        style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #E5E7EB', borderRadius: 12, padding: '14px 16px', font: `400 15px/1.4 ${FONT_STACK}`, color: '#0A0B0D', outline: 0, background: '#fff' }} />
    </label>
  );
}
