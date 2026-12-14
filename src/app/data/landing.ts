export interface LandingRow {
  title: string;
  img: string;
  alt: string;
  route: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Los bullets de "Bronceado" usan texto más grande en la web original. */
  bulletClass?: string;
}

export const LANDING_ROWS: LandingRow[] = [
  {
    title: 'Tratamintos faciales',
    img: '/img/44.webp',
    alt: 'Tratamientos faciales',
    route: '/pages/services/facial',
    paragraphs: [
      'La piel es el principal órgano de belleza, revela nuestra edad, nuestra salud y hasta nuestro estado de ánimo. A ella se lo debemos todo. Nos protege de agentes nocivos, regula el intercambio molecular de oxígeno, agua, minerales…',
    ],
  },
  {
    title: 'Tratamintos corporales',
    img: '/img/body-care-still-life.webp',
    alt: 'Tratamientos corporales',
    route: '/pages/services/body',
    paragraphs: [
      'El paso del tiempo, hábitos de vida poco saludables, estrés, sol… hace que nuestro organismo experimente cambios físicos considerables: celulitis, flacidez cutánea y muscular, sobrepeso…',
    ],
  },
  {
    title: 'DEPILACIÓN DIODO ALTA POTENCIA',
    img: '/img/13.webp',
    alt: 'Depilación láser',
    route: '/pages/services/laser',
    paragraphs: [
      'Si te molesta el vello, hoy cambiará tu vida. Llega el nuevo Láser DIODO ALTA POTENCIA. Es la última innovación tecnológica para eliminar el vello.',
      '+Eficaz +Rápido',
    ],
  },
  {
    title: 'BRONCEADO',
    img: '/img/26.webp',
    alt: 'Bronceado',
    route: '/pages/services/bronceado',
    bullets: ['- CAÑA DE AZÚCAR', '- Cabina vertical RAYOS UVA'],
  },
  {
    title: 'PEDICURA - MANICURA',
    img: '/img/39.webp',
    alt: 'Pedicura y manicura',
    route: '/pages/services/manicura',
    paragraphs: [
      'Es importante dedicar tiempo a las manos para mantenerlas sanas, hidratadas y con las cutículas y las uñas en buen estado. Unas manos cuidadas y bonitas son la mejor carta de presentación...',
    ],
  },
  {
    title: 'Otros tratamientos',
    img: '/img/46.webp',
    alt: 'Otros tratamientos',
    route: '/pages/services/other',
    bullets: [
      '- Lifting y tinte de pestañas',
      '- Tinte de cejas',
      '- Depilación con hilo',
      '- Depilación con cera',
      '- Maquillaje',
      '- Micropigmentación',
      '- Microshading',
      '- Microblanding',
    ],
  },
];
