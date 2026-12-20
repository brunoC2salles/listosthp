const ENDPOINT = 'https://tnzgpzablwfptagfbnvb.supabase.co/functions/v1/web-leads';

export type LeadPayload = Record<string, string> & { tipo: 'inversor' | 'embargado' };

export async function sendLead(payload: LeadPayload): Promise<boolean> {
  try {
    // El campo oculto se llama "website" en el estado del formulario; al servidor viaja como "hp_ref".
    const { website, ...rest } = payload;
    const r = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...rest, hp_ref: website || '' }),
    });
    return r.ok;
  } catch {
    return false;
  }
}

export const INVESTOR_WHATSAPP = 'https://wa.me/34681198915?text=' +
  encodeURIComponent('Hola, vengo desde la web de Tu Hogar Posible y quiero invertir en viviendas con hasta 40% del valor');
