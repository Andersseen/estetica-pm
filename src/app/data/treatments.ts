export type TreatmentService = {
  id: number;
  name: string;
  img: string;
  route: string;
  summary: string;
};

export const TREATMENTS_SERVICES: TreatmentService[] = [
  {
    id: 1,
    name: 'Tratamientos Faciales',
    img: '/img/facial-massage-card.webp',
    route: '/pages/services/facial',
    summary: 'Higiene, oxigenoterapia, radiofrecuencia y peelings para cuidar tu piel.',
  },
  {
    id: 2,
    name: 'Tratamientos Corporales',
    img: '/img/body-treatment-card.webp',
    route: '/pages/services/body',
    summary: 'Radiofrecuencia, presoterapia, maderoterapia y drenaje linfático.',
  },
  {
    id: 3,
    name: 'Depilación Láser',
    img: '/img/laser-treatment-card.webp',
    route: '/pages/services/laser',
    summary: 'Láser diodo de alta potencia: más eficaz y más rápido.',
  },
  {
    id: 4,
    name: 'Bronceado',
    img: '/img/tanning-treatment-card.webp',
    route: '/pages/services/bronceado',
    summary: 'Bronceado con caña de azúcar y cabina vertical de rayos UVA.',
  },
  {
    id: 5,
    name: 'Pedicura - Manicura',
    img: '/img/manicure-treatment-card.webp',
    route: '/pages/services/manicura',
    summary: 'Manicura, pedicura y esmaltado permanente.',
  },
  {
    id: 6,
    name: 'Otros Servicios',
    img: '/img/other-treatment-card.webp',
    route: '/pages/services/other',
    summary: 'Cejas, pestañas, maquillaje, micropigmentación y depilación.',
  },
];
