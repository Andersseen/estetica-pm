export interface LandingRow {
  title: string;
  img: string;
  alt: string;
  route: string;
  paragraphs?: string[];
  bullets?: string[];
}

export const LANDING_ROWS: LandingRow[] = [
  {
    title: 'Tratamientos faciales',
    img: '/img/facial-care.webp',
    alt: 'Tratamientos faciales',
    route: '/pages/services/facial',
    paragraphs: [
      'La piel es el principal órgano de belleza, revela nuestra edad, nuestra salud y hasta nuestro estado de ánimo. A ella se lo debemos todo. Nos protege de agentes nocivos, regula el intercambio molecular de oxígeno, agua, minerales…',
    ],
  },
  {
    title: 'Tratamientos corporales',
    img: '/img/body-care-still-life.webp',
    alt: 'Tratamientos corporales',
    route: '/pages/services/body',
    paragraphs: [
      'El paso del tiempo, hábitos de vida poco saludables, estrés, sol… hace que nuestro organismo experimente cambios físicos considerables: celulitis, flacidez cutánea y muscular, sobrepeso…',
    ],
  },
  {
    title: 'Depilación diodo alta potencia',
    img: '/img/diode-laser-detail.webp',
    alt: 'Depilación láser',
    route: '/pages/services/laser',
    paragraphs: [
      'Si te molesta el vello, hoy cambiará tu vida. Llega el nuevo Láser DIODO ALTA POTENCIA. Es la última innovación tecnológica para eliminar el vello.',
      '+Eficaz +Rápido',
    ],
  },
  {
    title: 'Bronceado',
    img: '/img/tanning-detail.webp',
    alt: 'Bronceado',
    route: '/pages/services/bronceado',
    bullets: ['Caña de azúcar', 'Cabina vertical de rayos UVA'],
  },
  {
    title: 'Pedicura y manicura',
    img: '/img/pedicure-detail.webp',
    alt: 'Limado de uñas durante una pedicura',
    route: '/pages/services/manicura',
    paragraphs: [
      'Es importante dedicar tiempo a las manos para mantenerlas sanas, hidratadas y con las cutículas y las uñas en buen estado. Unas manos cuidadas y bonitas son la mejor carta de presentación...',
    ],
  },
  {
    title: 'Otros tratamientos',
    img: '/img/brow-care.webp',
    alt: 'Cepillado de cejas',
    route: '/pages/services/other',
    bullets: [
      'Lifting y tinte de pestañas',
      'Tinte de cejas',
      'Depilación con hilo',
      'Depilación con cera',
      'Maquillaje',
      'Micropigmentación',
      'Microshading',
      'Microblading',
    ],
  },
];
