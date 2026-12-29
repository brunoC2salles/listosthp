export const WHATSAPP_URL =
  'https://wa.me/34722708068?text=Hola!%20Quiero%20saber%20m%C3%A1s%20sobre%20Tu%20Hogar%20Posible';

export const COPY = {
  headline: 'La vivienda no debería ser un privilegio',
  cta: 'Empezar ahora',
};

// Lleva al formulario de la propia página. La espera deja que el menú móvil se cierre antes de calcular la posición.
export const goToForm = () => {
  setTimeout(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('formulario')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }, 50);
};
