/**
 * Única fuente de datos del sitio. Los componentes leen todo desde aquí.
 * Fuente: CLAUDE.md (Facebook de Next Dent, revisado el 08/12/2026).
 *
 * Reglas: no inventar datos. Lo que no está confirmado lleva `pendiente: true`
 * o un texto "por confirmar" visible. Los textos largos de cada servicio
 * (descripción, beneficios, FAQ) son informativos y generales, sin cifras,
 * plazos ni precios: requieren revisión de la Dra. antes de publicar.
 */
import { withBase } from '../lib/url';

export type IconName =
  | 'sparkle' | 'braces' | 'root' | 'extraction' | 'prosthesis' | 'kids' | 'smile'
  | 'heart' | 'clock' | 'shield' | 'team'
  | 'whatsapp' | 'phone' | 'mail' | 'pin' | 'facebook' | 'calendar'
  | 'brush' | 'floss' | 'candy' | 'check' | 'arrow-right' | 'chevron-down'
  | 'menu' | 'close' | 'chevron-left' | 'chevron-right' | 'expand' | 'quote' | 'camera';

export const site = {
  name: 'Next Dent Consultorio Dental',
  shortName: 'Next Dent',
  description:
    'Next Dent, trabajamos en la prevención, recuperación y rehabilitación de los dientes.',
  tagline: 'Un espacio de cuidado y confianza para cada sonrisa',
  locale: 'es-PE',
  /**
   * Demo: mientras sea true se publica con noindex y robots.txt cerrado.
   * Para producción: build con PUBLIC_DEMO=false (y quitar X-Robots-Tag de vercel.json).
   */
  isDemo: import.meta.env.PUBLIC_DEMO !== 'false',

  contact: {
    phoneDisplay: '968 425 550',
    phoneE164: '+51968425550',
    whatsapp: '51968425550',
    email: 'laura.mejia@nextdent.com.pe',
  },

  address: {
    street: 'Av. Caminos del Inca 257, Oficina 330',
    district: 'Chacarilla, Santiago de Surco',
    city: 'Lima',
    region: 'Lima',
    country: 'PE',
    reference: 'C.C. Caminos del Inca 2da etapa, 3er nivel',
    mapsQuery: 'Av. Caminos del Inca 257, Santiago de Surco, Lima, Perú',
  },

  hours: {
    /** Facebook indica que se actualizó hace 4 años. */
    pendiente: true,
    rows: [
      { days: 'Lunes a viernes', time: '8:00 a 21:00', schema: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '21:00' } },
      { days: 'Sábado', time: '8:00 a 18:00', schema: { days: ['Saturday'], opens: '08:00', closes: '18:00' } },
      { days: 'Domingo', time: 'Cerrado', schema: null },
    ],
  },

  social: {
    facebook: 'https://www.facebook.com/NextDentConsultorioDental',
  },

  nav: [
    { label: 'Nosotras', href: withBase('/#nosotras') },
    { label: 'Servicios', href: withBase('/#servicios') },
    { label: 'Consultorio', href: withBase('/#consultorio') },
    { label: 'Preguntas', href: withBase('/#preguntas') },
    { label: 'Ubicación', href: withBase('/#ubicacion') },
  ],

  trust: [
    { icon: 'heart', title: 'Atención personalizada', text: 'Con calidez y calidad, escuchamos lo que necesitas.' },
    { icon: 'clock', title: 'Varios tratamientos en una cita', text: 'Cuando tu caso lo permite, ahorras tiempo.' },
    { icon: 'shield', title: 'Protocolos de bioseguridad', text: 'Un ambiente limpio y seguro en cada atención.' },
    { icon: 'team', title: 'Equipo de profesionales mujeres', text: 'Una sonrisa sana comienza con nosotras.' },
  ] satisfies { icon: IconName; title: string; text: string }[],

  team: {
    lead: {
      name: 'Dra. Laura Mejía',
      role: 'Odontopediatría',
      /** PENDIENTE: número COP y especialidades registradas. */
      cop: null as string | null,
      /** PENDIENTE: confirmar que la foto `doctora` corresponde a la Dra. Laura Mejía. */
      photoConfirmed: false,
      bio: 'Nuestras publicaciones la presentan como experta en odontopediatría: acompaña a niñas y niños para que cada visita sea una experiencia positiva, y lidera un equipo que trabaja en la prevención, recuperación y rehabilitación de los dientes.',
    },
    /** PENDIENTE: nombres y cargos del resto del equipo. */
    membersPending: true,
  },

  /** Contenido educativo (CLAUDE.md §4). */
  tips: [
    { icon: 'brush', title: 'Cepíllate después de cada comida', text: 'Usa pasta dental con flúor.' },
    { icon: 'floss', title: 'Usa hilo dental todos los días', text: 'Limpia donde el cepillo no llega.' },
    { icon: 'candy', title: 'Reduce el azúcar', text: 'Menos azúcar, menos riesgo de caries.' },
    { icon: 'calendar', title: 'Control cada 6 meses', text: 'Prevenir siempre es más sencillo.' },
  ] satisfies { icon: IconName; title: string; text: string }[],

  faq: [
    {
      q: '¿Cómo puedo prevenir las caries?',
      a: 'Cepíllate después de cada comida con pasta dental con flúor, usa hilo dental todos los días, reduce el consumo de azúcar y acude a un control cada 6 meses.',
    },
    {
      q: '¿Qué es la profilaxis infantil y por qué es importante?',
      a: 'Es una limpieza dental profesional para niñas y niños. Elimina la placa y las manchas, ayuda a prevenir caries y enfermedad de las encías, y crea hábitos de higiene desde pequeños.',
    },
    {
      q: '¿Qué es una gingivectomía?',
      a: 'Es un procedimiento que retira el exceso de encía. Mejora la apariencia de la sonrisa y la salud de las encías.',
    },
    {
      q: '¿Puedo hacerme varios tratamientos en una sola cita?',
      a: 'Sí. Cuando tu caso lo permite, organizamos varios tratamientos en una misma cita para que ahorres tiempo.',
    },
    {
      q: '¿Atienden a niñas y niños?',
      a: 'Sí. Contamos con atención en odontopediatría, pensada para que los más pequeños vivan una experiencia positiva y divertida.',
    },
    {
      q: '¿Cómo agendo una cita?',
      a: 'Escríbenos por WhatsApp al 968 425 550 y coordinamos contigo el día y la hora.',
    },
  ],

  /** PENDIENTE: testimonios reales con autorización escrita. */
  testimonials: [] as { quote: string; author: string }[],
} as const;

export interface Service {
  slug: string;
  name: string;
  /** Nombre corto para el mensaje de WhatsApp. */
  waName: string;
  icon: IconName;
  short: string;
  intro: string;
  benefits: string[];
  faq: { q: string; a: string }[];
  /** Textos redactados para la demo: requieren revisión profesional. */
  reviewPending: boolean;
}

export const services: Service[] = [
  {
    slug: 'estetica-dental',
    name: 'Estética dental',
    waName: 'Estética dental',
    icon: 'sparkle',
    short: 'Para que tu sonrisa luzca impecable.',
    intro:
      'Tratamientos que mejoran el color, la forma y la armonía de tus dientes, siempre cuidando su salud. Según lo que tu sonrisa necesite, pueden incluir blanqueamiento, carillas o coronas.',
    benefits: [
      'Un plan a tu medida después de evaluar tu caso',
      'Opciones como blanqueamiento, carillas y coronas',
      'Resultados que buscan verse naturales y en armonía con tu rostro',
    ],
    faq: [
      { q: '¿Qué tratamiento estético es para mí?', a: 'Depende del estado de tus dientes y de lo que quieras lograr. En la evaluación revisamos tu caso y te explicamos las opciones.' },
      { q: '¿Puedo blanquear mis dientes?', a: 'Antes de un blanqueamiento evaluamos tus dientes y encías para indicarte si es adecuado para ti y cómo cuidar el resultado.' },
    ],
    reviewPending: true,
  },
  {
    slug: 'ortodoncia',
    name: 'Ortodoncia (brackets)',
    waName: 'Ortodoncia',
    icon: 'braces',
    short: 'Corrige la posición de tus dientes.',
    intro:
      'Con brackets alineamos tus dientes de forma progresiva para mejorar tu mordida y tu sonrisa, con controles periódicos de seguimiento.',
    benefits: [
      'Mejor alineación de los dientes y de la mordida',
      'Dientes alineados, más fáciles de limpiar',
      'Seguimiento en cada control',
    ],
    faq: [
      { q: '¿Cuánto dura el tratamiento?', a: 'Depende de cada caso. Después de la evaluación te presentamos un plan con los tiempos estimados.' },
      { q: '¿Hay una edad para usar brackets?', a: 'La ortodoncia puede realizarse en distintas etapas de la vida. En la evaluación vemos si es el momento indicado para ti.' },
    ],
    reviewPending: true,
  },
  {
    slug: 'endodoncia',
    name: 'Endodoncia',
    waName: 'Endodoncia',
    icon: 'root',
    short: 'Tratamientos para salvar tus piezas dentales.',
    intro:
      'Cuando el nervio de un diente se inflama o se infecta, la endodoncia permite tratarlo por dentro y conservar la pieza en lugar de extraerla.',
    benefits: [
      'Conservas tu diente natural',
      'Tratamos la causa de la molestia',
      'Recuperas la función para masticar',
    ],
    faq: [
      { q: '¿Cómo sé si necesito una endodoncia?', a: 'Solo una evaluación profesional puede confirmarlo. Si tienes dolor persistente o sensibilidad prolongada, escríbenos para revisarte.' },
      { q: '¿Qué pasa después del tratamiento?', a: 'Normalmente el diente necesita una restauración final, como una curación o una corona. Te indicamos la mejor opción para tu caso.' },
    ],
    reviewPending: true,
  },
  {
    slug: 'exodoncia',
    name: 'Exodoncia',
    waName: 'Exodoncia',
    icon: 'extraction',
    short: 'Extracciones seguras y cuidadosas.',
    intro:
      'Cuando un diente no puede conservarse, lo extraemos con una técnica cuidadosa y te acompañamos con indicaciones claras para tu recuperación.',
    benefits: [
      'Evaluación previa de cada caso',
      'Atención cuidadosa durante el procedimiento',
      'Indicaciones claras para tu recuperación',
    ],
    faq: [
      { q: '¿Siempre hay que extraer un diente dañado?', a: 'No. Primero evaluamos si el diente puede salvarse, por ejemplo con una endodoncia. La extracción es la opción cuando no es posible conservarlo.' },
      { q: '¿Cómo me cuido después?', a: 'Al terminar te damos las indicaciones para los primeros días. Si te surge una duda, puedes escribirnos por WhatsApp.' },
    ],
    reviewPending: true,
  },
  {
    slug: 'protesis',
    name: 'Prótesis dental',
    waName: 'Prótesis dental',
    icon: 'prosthesis',
    short: 'Recupera función y estética.',
    intro:
      'Reemplazamos las piezas perdidas con prótesis para que vuelvas a masticar, hablar y sonreír con comodidad.',
    benefits: [
      'Recuperas la función al masticar',
      'Mejora la estética de tu sonrisa',
      'Una solución elegida según tu caso',
    ],
    faq: [
      { q: '¿Qué tipo de prótesis necesito?', a: 'Depende de cuántas piezas faltan y del estado de tu boca. En la evaluación te explicamos las alternativas.' },
      { q: '¿Cómo se cuida una prótesis?', a: 'Te enseñamos su limpieza diaria y te citamos a controles para revisar que se mantenga en buen estado.' },
    ],
    reviewPending: true,
  },
  {
    slug: 'odontopediatria',
    name: 'Odontopediatría',
    waName: 'Odontopediatría',
    icon: 'kids',
    short: 'Atención especializada para los más pequeños.',
    intro:
      'Cuidamos la salud bucal de niñas y niños con paciencia y calidez, para que cada visita sea una experiencia positiva y divertida.',
    benefits: [
      'Un ambiente amable que ayuda a perder el miedo',
      'Profilaxis infantil para prevenir caries y problemas de encías',
      'Hábitos de higiene desde pequeños',
    ],
    faq: [
      { q: '¿Qué es la profilaxis infantil?', a: 'Es una limpieza profesional que elimina la placa y las manchas, ayuda a prevenir caries y enfermedad de las encías, y crea buenos hábitos.' },
      { q: '¿Cada cuánto debe ir a control?', a: 'Recomendamos un control cada 6 meses.' },
    ],
    reviewPending: true,
  },
  {
    slug: 'diseno-de-sonrisas',
    name: 'Diseño de sonrisas',
    waName: 'Diseño de sonrisas',
    icon: 'smile',
    short: 'Planificamos una sonrisa armónica y natural.',
    intro:
      'Analizamos la forma, el tamaño y el color de tus dientes en relación con tu rostro para planificar una sonrisa armónica, combinando los tratamientos que necesites.',
    benefits: [
      'Un plan personalizado antes de empezar',
      'Combina tratamientos estéticos y funcionales',
      'Pensado en armonía con tu rostro',
    ],
    faq: [
      { q: '¿Qué incluye un diseño de sonrisa?', a: 'Depende de cada caso: puede combinar limpieza, blanqueamiento, carillas, coronas u ortodoncia. Te lo explicamos en la evaluación.' },
      { q: '¿El resultado se ve natural?', a: 'Ese es el objetivo: una sonrisa que se vea tuya, en armonía con tu rostro.' },
    ],
    reviewPending: true,
  },
];

/** Otros tratamientos mencionados en sus publicaciones (sin página propia en la v1). */
export const otherTreatments = [
  'Profilaxis y limpieza dental',
  'Curaciones',
  'Coronas y carillas',
  'Blanqueamiento',
  'Gingivectomía',
];
