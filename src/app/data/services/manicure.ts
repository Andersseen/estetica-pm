import type { ContentSectionData } from '../content-section.model';

export const MANICURE_SECTIONS: ContentSectionData[] = [
  {
    backgroundFlip: false,
    imgSrc: '/img/manicure-detail.webp',
    imgAlt: 'Profesional limando una uña durante la manicura',
    responsiveImage: {
      width: 1000,
      height: 750,
      srcset: '/img/manicure-detail-480.webp 480w, /img/manicure-detail-768.webp 768w, /img/manicure-detail.webp 1000w',
    },
    button: true,
    imgSide: 'R',
    pageTitle: true,
    title: 'PEDICURA - MANICURA',
    description: [
      `Es importante dedicar tiempo a las manos para mantenerlas sanas,
      hidratadas y con las cutículas y las uñas en buen estado. Unas
      manos cuidadas y bonitas son la mejor carta de presentación. De
      igual manera tener los pies libres de durezas y callosidades y
      con las uñas bien recortadas además de belleza le aportará salud
      y descanso.`,
    ],
  },
];
