import type { ServiceBlock } from '../service-page.model';
import { BODY_SECTIONS } from './body';
import { TANNING_SECTIONS } from './tanning';
import { FACIAL_SECTIONS } from './facial';
import { LASER_SECTIONS } from './laser';
import { MANICURE_SECTIONS } from './manicure';
import { OTHER_SECTIONS } from './other';

const contents = (items: typeof BODY_SECTIONS): ServiceBlock[] =>
  items.map((data) => ({ kind: 'content', data }));

export const FACIAL_PAGE: ServiceBlock[] = contents(FACIAL_SECTIONS);
export const BODY_PAGE: ServiceBlock[] = contents(BODY_SECTIONS);
export const OTHER_PAGE: ServiceBlock[] = contents(OTHER_SECTIONS);

export const LASER_PAGE: ServiceBlock[] = [
  { kind: 'content', data: LASER_SECTIONS[0] },
  {
    kind: 'gallery',
    images: ['/img/laser-preparation-gallery.webp', '/img/laser-handpiece-gallery.webp'],
    large: true,
    texts: [
      {
        tag: 'p',
        text: 'Si estás buscando resultados permanentes en la eliminación del vello, una piel lisa y perfecta y olvidarte para siempre de la foliculitis, tu tratamiento ideal es el láser diodo alta potencia. A parte de la eliminación del bello corporal, tu piel lucirá mas lisa, fina e hidratada y sin marcas.',
      },
    ],
  },
  {
    kind: 'cta',
    bg: '/img/laser-booking-background.webp',
    title: '¿QUIERES PROBARLO Y CONSTATAR POR TI MISM@ LA REVOLUCIÓN EN DEPILACIÓN?',
  },
];

export const TANNING_PAGE: ServiceBlock[] = [
  { kind: 'content', data: TANNING_SECTIONS[0] },
  {
    kind: 'gallery',
    images: ['/img/tanning-spray.webp', '/img/tanning-preparation.webp'],
    texts: [
      { tag: 'h6', text: 'RECOMENDACIONES' },
      { tag: 'h5', text: 'ANTES DEL BRONCEADO' },
      {
        tag: 'p',
        text: 'Exfoliarse el mismo día o el día anterior a la sesión de bronceado haciendo hincapié en manos, pies, codos y rodillas. Dejar pasar 24h entre una depilación o 2h tras el afeitado. Durante la sesión la piel debe estar limpia y libre de cremas, perfumes, desodorantes y maquillaje.',
      },
      { tag: 'h5', text: 'DESPUÉS DEL BRONCEADO' },
      {
        tag: 'p',
        text: 'Evitar ducharse o ejercicios fuertes durante las 6-8h posteriores asegurando así una perfecta fijación del DHA. Utilizar ropa oscura y suelta. Después de la aplicación y hasta la primera ducha restos de producto pueden impregnarse en la ropa clara. Estos se lavan más fácilmente en las fibras naturales como el algodón que en las fibras sintéticas.',
      },
      { tag: 'h5', text: 'CONTRAINDICACIONES' },
      {
        tag: 'p',
        text: 'No aplicar durante los primeros tres meses de embarazo. Aunque no tiene efectos nocivos ni sobre la madre ni el feto en estos días se pueden producir alteraciones naturales en la melanina de la mujer. No aplicar en el pecho durante la lactancia.',
      },
    ],
  },
  { kind: 'content', data: TANNING_SECTIONS[1] },
  { kind: 'cta', bg: '/img/tanning-booking.webp', title: 'BRONCEADO SIN SOL' },
];

export const MANICURE_PAGE: ServiceBlock[] = [
  { kind: 'content', data: MANICURE_SECTIONS[0] },
  {
    kind: 'gallery',
    images: ['/img/pedicure-gallery.webp', '/img/manicure-gel-polish.webp'],
    texts: [
      { tag: 'h6', text: 'Algunos de los tratamientos más destacados son:' },
      { tag: 'h5', text: 'Esmaltado permanente' },
      { tag: 'p', text: 'Permanece hasta 2-3 semanas en perfectas condiciones en manicuras e incluso más en pedicuras.' },
      { tag: 'p', text: 'Su aplicación es un poco más larga que la manicura convencional ya que es necesario secar las distintas capas con lámpara de LED.' },
      { tag: 'p', text: 'Es aconsejable acudir a un centro de estética especializado para su retirada.' },
      { tag: 'p', text: 'Disponible en una gran variedad de colores y en manicura francesa.' },
      { tag: 'p', text: 'Ahorrarás tiempo y tus uñas lucirán siempre como recién pintadas.' },
    ],
  },
  { kind: 'cta', bg: '/img/manicure-booking.webp', spaced: true },
];
