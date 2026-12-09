// Piezas de campaña del consultorio (versiones limpias, sin logo ni teléfono impresos).
// Para reemplazar una, cambia solo el archivo importado; el resto de la web no cambia.
import endodoncia from '../assets/img/endondoncia.png';
import implante from '../assets/img/implante-denmtal.png';
import protesisFija from '../assets/img/protesisi_dental.png';
import type { ImageMetadata } from 'astro';

export interface Flyer { src: ImageMetadata; alt: string; service?: string }

export const flyers: Flyer[] = [
  { src: endodoncia, service: 'endodoncia', alt: 'Pieza de Next Dent: Endodoncia, conserva tus dientes, evita la sensibilidad y el dolor.' },
  { src: implante, alt: 'Pieza de Next Dent: Implante dental, reemplaza uno o más piezas dentales perdidas.' },
  { src: protesisFija, service: 'protesis', alt: 'Pieza de Next Dent: Prótesis dental fija, pernos, coronas, puentes y carillas.' },
];

/** Piezas de un servicio para su página. */
export const flyersFor = (slug: string): Flyer[] => flyers.filter((f) => f.service === slug);

/** Pieza de la portada. */
export const heroFlyer = protesisFija;
