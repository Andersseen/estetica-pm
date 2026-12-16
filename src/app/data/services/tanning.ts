import type { ContentSectionData } from '../content-section.model';

export const TANNING_SECTIONS: ContentSectionData[] = [
  {
    backgroundFlip: false,
    imgSrc: '/img/tanning-detail.webp',
    button: true,
    imgSide: 'R',
    pageTitle: true,
    title: 'BRONCEADO: CAÑA DE AZÚCAR',
    description: [
      `El Bronceado en DHA es la forma más sana y libre de riesgos para
      lograr un bonito bronceado de una manera rápida e inocua. Ideal
      para eventos, bodas, noches de fiesta y otras ocasiones
      especiales o por el simple placer de lucir un bronceado todo el
      año.`,
    ],
  },
  {
    backgroundFlip: false,
    imgSrc: '/img/48.webp',
    button: false,
    imgSide: 'L',
    pageTitle: false,
    title: 'Cabina vertical RAYOS UVA',
    description: [
      `Mejora el aspecto de la piel. Los tratamientos de rayos UVA son especialmente beneficiosos en casos de psoriasis, vitíligo o problemas de acné. Antes de comenzar a tomar rayos UVA será necesario consultar con un dermatólogo.
      Levanta el estado de ánimo. Los rayos UVA aumentan la producción de un neurotransmisor que se encuentra en nuestro cerebro llamado serotonina. La serotonina interviene en la regulación del sueño, la temperatura del cuerpo y la conducta sexual alejando el estrés o el cansancio. ¿Nunca has notado que durante los días de sol estamos mucho más relajados?
      Mejora el reuma y la artritis. Los rayos UV ayudan a producir vitamina D, una vitamina fundamental para la mineralización de los huesos.
      Es rápido y cómodo. Es la forma más rápida de lucir un bronceado cuando el clima no acompaña o no tenemos tiempo para tomar el sol.
      El resultado es duradero y uniforme.`,
    ],
  },
];
