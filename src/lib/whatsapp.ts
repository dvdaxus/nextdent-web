import { site } from '../data/site';

/** Enlace a WhatsApp con mensaje prellenado según el servicio. */
export function waLink(service?: string): string {
  const text = service
    ? `Hola, quiero agendar una cita de ${service}`
    : 'Hola, quiero agendar una cita en Next Dent';
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}
