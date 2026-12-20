import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { ArrowRight, Check } from '../ui/Icons';
import { FONT_STACK } from '../ui/fontStack';
import { useIsMobile } from '../hooks/useIsMobile';
import { sendLead } from '../lib/leads';

type FormState = {
  nombre: string; email: string; telefono: string;
  puede_pagar: string; situacion: string; dispuesto_vender: string;
  importe_inicial: string; pagado: string; pendiente: string; meses_retraso: string;
  valor_mercado: string; zona: string; edad: string; ingresos: string;
  website: string;
};
type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = {
  nombre: '', email: '', telefono: '', puede_pagar: '', situacion: '', dispuesto_vender: '',
  importe_inicial: '', pagado: '', pendiente: '', meses_retraso: '', valor_mercado: '', zona: '', edad: '', ingresos: '',
  website: '',
};

const SITUACIONES = [
  'Tengo cuotas pendientes de pago',
  'Estoy en proceso de ejecución hipotecaria',
  'Todavía pago, pero creo que pronto no podré hacerlo',
  'Otra situación',
];
const SI_NO = ['Sí', 'No'];
const PREGUNTA_FONDO = '¿Estás dispuesto a que un fondo te pague el capital pendiente de la hipoteca en una compraventa, solvente la situación y te permita seguir viviendo en tu vivienda, mientras le vas pagando a plazos el importe que te ha adelantado para poder recomprar la parte que te han financiado?';

const STEPS: { titulo: string; campos: (keyof FormState)[] }[] = [
  { titulo: 'Tus datos de contacto', campos: ['nombre', 'email', 'telefono'] },
  { titulo: 'Tu situación', campos: ['puede_pagar', 'situacion', 'dispuesto_vender'] },
  { titulo: 'Tu hipoteca', campos: ['importe_inicial', 'pagado', 'pendiente', 'meses_retraso'] },
  { titulo: 'Tu vivienda y tu hogar', campos: ['valor_mercado', 'zona', 'edad', 'ingresos'] },
];

export function LeadForm({ cta }: { cta: string }) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState('');
  const isMobile = useIsMobile();
  const set = (k: keyof FormState) => (v: string) => setForm((f) => ({ ...f, [k]: v }));
  const twoCols = isMobile ? '1fr' : '1fr 1fr';
  const last = step === STEPS.length - 1;

  const validate = (campos: (keyof FormState)[]): Errors => {
    const err: Errors = {};
    for (const k of campos) {
      const v = form[k].trim();
      if (!v) err[k] = k === 'puede_pagar' || k === 'situacion' || k === 'dispuesto_vender' ? 'Selecciona una opción' : 'Campo obligatorio';
    }
    if (campos.includes('nombre') && !form.nombre.trim()) err.nombre = 'Indícanos cómo te llamas';
    if (campos.includes('email') && !/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Revisa tu correo';
    if (campos.includes('telefono') && !/^[0-9 +-]{8,}$/.test(form.telefono)) err.telefono = 'Teléfono no válido';
    return err;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate(STEPS[step].campos);
    if (Object.keys(err).length) { setErrors(err); return; }
    setErrors({});
    if (!last) { setStep(step + 1); return; }
    setFail('');
    setBusy(true);
    const ok = await sendLead({ tipo: 'embargado', ...form });
    setBusy(false);
    if (!ok) { setFail('No hemos podido enviar tus datos. Inténtalo de nuevo en unos minutos.'); return; }
    setSent(true);
  };

  return (
    <section id="contacto" style={{ background: '#0A0B0D', padding: isMobile ? '48px 20px' : '72px 40px', color: '#fff' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? 40 : 96, alignItems: 'center' }}>
        <div>
          <div style={{ font: `600 11px/1 ${FONT_STACK}`, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)' }}>Atención personalizada</div>
          <h2 style={{ font: `400 ${isMobile ? '34px' : '56px'}/1.06 ${FONT_STACK}`, letterSpacing: '-0.035em', color: '#fff', margin: '20px 0 24px', textWrap: 'balance' }}>
            Mereces que alguien{' '}<span style={{ color: '#6FA9F9' }}>escuche tu historia.</span>
          </h2>
          <p style={{ font: `400 17px/1.6 ${FONT_STACK}`, color: 'rgba(255,255,255,0.7)', margin: 0, maxWidth: 480, textWrap: 'pretty' }}>
            Cuéntanos qué necesitas resolver. El primer paso es conocer tu situación y valorar las alternativas que puedan existir.
          </p>
          <p style={{ font: `400 14px/1.6 ${FONT_STACK}`, color: 'rgba(255,255,255,0.55)', margin: '24px 0 0', maxWidth: 480, textWrap: 'pretty' }}>
            Si existe un procedimiento judicial en curso, es fundamental actuar dentro de los plazos establecidos. En Tu Hogar Posible te orientamos y buscamos a los profesionales especializados más adecuados para tu situación, con el objetivo de encontrar la mejor solución posible.
          </p>
        </div>
        <div style={{ background: '#141618', borderRadius: 24, padding: isMobile ? 24 : 40, border: '1px solid rgba(255,255,255,0.06)', position: 'relative' }}>
          {sent ? (
            <div style={{ padding: '32px 8px', textAlign: 'left' }}>
              <div style={{ width: 56, height: 56, borderRadius: 9999, background: 'rgba(61,139,247,0.16)', color: '#6FA9F9', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                <Check size={28} />
              </div>
              <h3 style={{ font: `400 28px/1.15 ${FONT_STACK}`, color: '#fff', margin: '0 0 12px', letterSpacing: '-0.02em' }}>Recibido, {form.nombre.split(' ')[0]}.</h3>
              <p style={{ font: `400 16px/1.55 ${FONT_STACK}`, color: 'rgba(255,255,255,0.7)', margin: 0 }}>
                Estudiaremos tu caso y nos pondremos en contacto contigo en el {form.telefono}.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <input type="text" name="hp_ref" id="hp_ref" data-lpignore="true" data-1p-ignore="true" value={form.website} onChange={(e) => set('website')(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
              <div>
                <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
                  {STEPS.map((_, i) => (
                    <div key={i} style={{ flex: 1, height: 4, borderRadius: 9999, background: i <= step ? '#6FA9F9' : 'rgba(255,255,255,0.12)', transition: 'background 200ms' }} />
                  ))}
                </div>
                <div style={{ font: `600 11px/1 ${FONT_STACK}`, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 10 }}>Paso {step + 1} de {STEPS.length}</div>
                <h3 style={{ font: `500 ${isMobile ? '22px' : '26px'}/1.2 ${FONT_STACK}`, letterSpacing: '-0.02em', color: '#fff', margin: 0, textWrap: 'balance' }}>{STEPS[step].titulo}</h3>
              </div>

              {step === 0 && (<>
                <DarkInput label="Nombre completo" value={form.nombre} onChange={set('nombre')} placeholder="María García" error={errors.nombre} />
                <DarkInput label="Correo" type="email" value={form.email} onChange={set('email')} placeholder="maria@ejemplo.com" error={errors.email} />
                <DarkInput label="Teléfono" value={form.telefono} onChange={set('telefono')} placeholder="+34 600 123 456" error={errors.telefono} />
              </>)}

              {step === 1 && (<>
                <DarkSelect label="¿Puedes pagar tu hipoteca actualmente?" value={form.puede_pagar} onChange={set('puede_pagar')} options={SI_NO} error={errors.puede_pagar} />
                <DarkSelect label="¿En qué situación te encuentras?" value={form.situacion} onChange={set('situacion')} options={SITUACIONES} error={errors.situacion} />
                <DarkSelect label={PREGUNTA_FONDO} long value={form.dispuesto_vender} onChange={set('dispuesto_vender')} options={SI_NO} error={errors.dispuesto_vender} />
              </>)}

              {step === 2 && (
                <div style={{ display: 'grid', gridTemplateColumns: twoCols, gap: 18 }}>
                  <DarkInput label="¿Cuál es el importe inicial de la hipoteca?" prefix="€" value={form.importe_inicial} onChange={set('importe_inicial')} placeholder="150.000" error={errors.importe_inicial} />
                  <DarkInput label="¿Cuánto has pagado aproximadamente hasta ahora?" prefix="€" value={form.pagado} onChange={set('pagado')} placeholder="30.000" error={errors.pagado} />
                  <DarkInput label="¿Cuánto capital te queda pendiente de pagar?" prefix="€" value={form.pendiente} onChange={set('pendiente')} placeholder="120.000" error={errors.pendiente} />
                  <DarkInput label="¿Cuántos meses llevas de retraso?" value={form.meses_retraso} onChange={set('meses_retraso')} placeholder="4" error={errors.meses_retraso} />
                </div>
              )}

              {step === 3 && (<>
                <DarkInput label="¿Cuál es el precio estimado de tu vivienda según su valor de mercado actual?" prefix="€" value={form.valor_mercado} onChange={set('valor_mercado')} placeholder="220.000" error={errors.valor_mercado} />
                <div style={{ display: 'grid', gridTemplateColumns: twoCols, gap: 18 }}>
                  <DarkInput label="¿Dónde vives actualmente? (ciudad)" value={form.zona} onChange={set('zona')} placeholder="Barcelona" error={errors.zona} />
                  <DarkInput label="¿Qué edad tienes?" value={form.edad} onChange={set('edad')} placeholder="45" error={errors.edad} />
                </div>
                <DarkInput label="¿Cuáles son los ingresos percibidos y comprobables del hogar?" prefix="€" value={form.ingresos} onChange={set('ingresos')} placeholder="2.500 al mes" error={errors.ingresos} />
              </>)}

              {fail && <div style={{ font: `400 13px/1.4 ${FONT_STACK}`, color: '#FCA5A5' }}>{fail}</div>}
              <div style={{ display: 'flex', gap: 12 }}>
                {step > 0 && (
                  <Button type="button" variant="inverse-ghost" size="lg" onClick={() => { setErrors({}); setStep(step - 1); }}>Atrás</Button>
                )}
                <div style={{ flex: 1 }}>
                  <Button type="submit" size="lg" fullWidth>{busy ? 'Enviando…' : last ? cta : 'Continuar'}<ArrowRight size={16} /></Button>
                </div>
              </div>
              <div style={{ font: `400 12px/1.5 ${FONT_STACK}`, color: 'rgba(255,255,255,0.45)', textAlign: 'center' }}>
                La financiación está sujeta a estudio de viabilidad. No se garantiza su concesión ni la suspensión de procedimientos judiciales.
              </div>
              <div style={{ font: `400 12px/1.5 ${FONT_STACK}`, color: 'rgba(255,255,255,0.45)', textAlign: 'center' }}>
                Al enviar aceptas nuestra <a href="/legal/" style={{ color: 'rgba(255,255,255,0.7)' }}>política de privacidad</a>.
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

const labelBase: React.CSSProperties = { font: `600 11px/1.3 ${FONT_STACK}`, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.10em', textTransform: 'uppercase', marginBottom: 8 };
const labelLong: React.CSSProperties = { font: `500 14px/1.45 ${FONT_STACK}`, color: 'rgba(255,255,255,0.8)', marginBottom: 10, textWrap: 'pretty' };

function fieldShadow(error?: string, focus?: boolean) {
  return error ? '0 0 0 1.5px #EF4444' : focus ? '0 0 0 1.5px #6FA9F9, 0 0 0 5px rgba(111,169,249,0.15)' : 'inset 0 0 0 1px rgba(255,255,255,0.06)';
}

type DarkInputProps = { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; prefix?: string; error?: string };

function DarkInput({ label, value, onChange, placeholder, type = 'text', prefix, error }: DarkInputProps) {
  const [focus, setFocus] = useState(false);
  return (
    <label>
      <div style={label.length > 45 ? labelLong : labelBase}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: focus ? '#1C1F23' : 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '14px 16px', boxShadow: fieldShadow(error, focus), transition: 'all 200ms cubic-bezier(0.2, 0.8, 0.2, 1)' }}>
        {prefix && <span style={{ color: 'rgba(255,255,255,0.5)', font: `500 15px ${FONT_STACK}` }}>{prefix}</span>}
        <input type={type} value={value || ''} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{ background: 'transparent', border: 0, outline: 0, font: `400 15px/1.4 ${FONT_STACK}`, color: '#fff', width: '100%', minWidth: 0 }} />
      </div>
      {error && <div style={{ font: `400 12px/1.4 ${FONT_STACK}`, color: '#FCA5A5', marginTop: 6 }}>{error}</div>}
    </label>
  );
}

type DarkSelectProps = { label: string; value: string; onChange: (v: string) => void; options: string[]; error?: string; long?: boolean };

function DarkSelect({ label, value, onChange, options, error, long }: DarkSelectProps) {
  const [focus, setFocus] = useState(false);
  return (
    <label>
      <div style={long || label.length > 45 ? labelLong : labelBase}>{label}</div>
      <div style={{ background: focus ? '#1C1F23' : 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '0 12px', boxShadow: fieldShadow(error, focus), transition: 'all 200ms cubic-bezier(0.2, 0.8, 0.2, 1)' }}>
        <select value={value} onChange={(e) => onChange(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{ background: 'transparent', border: 0, outline: 0, font: `400 15px/1.4 ${FONT_STACK}`, color: value ? '#fff' : 'rgba(255,255,255,0.45)', width: '100%', padding: '14px 4px' }}>
          <option value="" style={{ color: '#0A0B0D' }}>Selecciona</option>
          {options.map((o) => <option key={o} value={o} style={{ color: '#0A0B0D' }}>{o}</option>)}
        </select>
      </div>
      {error && <div style={{ font: `400 12px/1.4 ${FONT_STACK}`, color: '#FCA5A5', marginTop: 6 }}>{error}</div>}
    </label>
  );
}
