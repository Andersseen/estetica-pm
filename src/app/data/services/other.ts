import type { ContentSectionData } from '../content-section.model';

export const OTHER_SECTIONS: ContentSectionData[] = [
  {
    backgroundFlip: false,
    imgSrc: '/img/other-lash-lift.webp',
    imgAlt: 'Profesional peinando las pestañas sobre un molde de silicona',
    responsiveImage: {
      width: 1000,
      height: 750,
      srcset: '/img/other-lash-lift-480.webp 480w, /img/other-lash-lift-768.webp 768w, /img/other-lash-lift.webp 1000w',
    },
    button: true,
    imgSide: 'R',
    pageTitle: false,
    title: 'Laminado de cejas. Lifting y tinte de pestañas :',
    description: [
      `  Unas pestañas bonitas ayudan a enmarcar la mirada y hacen que
      los ojos parezcan más grandes y expresivos. El tinte de pestañas
      se aplica sobre las pestañas naturales para aportar color y
      luminosidad al ojo aumentando así la intensidad de la mirada. Es
      la solución perfecta si tienes las pestañas claras o si tus
      pestañas son escasas ya que les dará mayor espesor. La
      permanente de pestañas (moldeado) permite rizar la pestaña
      natural. La curvatura del rizo dependerá de la longitud de la
      pestaña y del efecto que deseemos conseguir. El resultado será
      una mirada mas abierta y unas pestañas bien peinadas y en forma
      de abanico.`,
    ],
  },
  {
    backgroundFlip: true,
    imgSrc: '/img/other-brow-tint.webp',
    imgAlt: 'Aplicación de tinte en la ceja con un pincel fino',
    button: false,
    imgSide: 'L',
    pageTitle: false,
    title: 'Henna, tinte de cejas y pestañas :',
    description: [
      `Conseguirás que tus cejas y pestañas parezcan más espesas, cubrirás las canas y harás
      que resalten, al darle un tono intenso.`,
      '(La henna se usa solo para las cejas)',
    ],
  },
  {
    backgroundFlip: false,
    imgSrc: '/img/other-threading.webp',
    imgAlt: 'Depilación de cejas con un hilo de algodón',
    button: false,
    imgSide: 'R',
    pageTitle: false,
    title: 'Depilación con hilo :',
    description: [
      `  Se trata de un método natural porque solo se utiliza un hilo de
        algodón (o de seda) para arrancar de raíz el vello. El hilo
        elimina el vello con una precisión milimétrica, que no fatiga ni
        maltrata la piel del rostro. Al ser un método nada dañino ni
        erosivo, permite la extracción de líneas enteras de vello.`,
    ],
  },
  {
    backgroundFlip: true,
    imgSrc: '/img/other-waxing.webp',
    imgAlt: 'Aplicación de cera con una espátula en la pierna',
    button: false,
    imgSide: 'L',
    pageTitle: false,
    title: 'Depilación con cera :',
    description: [
      `Las ceras depilatorias son un tratamiento que sigue utilizándose
        a pesar de la existencia de la fotodepilación y otros métodos
        también efectivos. Su función consiste en eliminar el vello, de
        diferentes partes del cuerpo, directamente desde la raíz.`,
    ],
  },
  {
    backgroundFlip: false,
    imgSrc: '/img/other-makeup.webp',
    imgAlt: 'Aplicación de colorete con una brocha de maquillaje',
    button: false,
    imgSide: 'R',
    pageTitle: false,
    title: 'Maquillaje :',
    description: [
      ` MAQUILLAJE 100% VEGANO MÁXIMA CALIDAD Y PRACTICIDAD`,
      ` El maquillaje no solo transforma tu imagen, también tu estado de
       ánimo y seguridad en ti misma.`,
    ],
  },
  {
    backgroundFlip: true,
    imgSrc: '/img/other-micropigmentation.webp',
    imgAlt: 'Aplicador de micropigmentación junto al contorno de los labios',
    button: false,
    imgSide: 'L',
    pageTitle: false,
    title: 'MICROPIGMENTACION :',
    description: [
      `La micropigmentación, conocida también como maquillaje permanente, es un tratamiento facial que pretende embellecer, rejuvenecer, equilibrar y armonizar las líneas maestras del rostro.`,
      '(eye-liner, contorno de labios)',
    ],
  },
  {
    backgroundFlip: false,
    imgSrc: '/img/other-microshading.webp',
    imgAlt: 'Detalle de un aplicador de microshading junto a la ceja',
    button: false,
    imgSide: 'R',
    pageTitle: false,
    title: 'MICROSHADING :',
    description: [
      `Es una técnica con efecto maquillaje para rellenar cejas escasas y claras a base de pequeños puntos oscuros de una apariencia similar a un degradado.`,
      '(cejas)',
    ],
  },
  {
    backgroundFlip: true,
    imgSrc: '/img/other-microblading.webp',
    imgAlt: 'Herramienta manual de microblading junto al diseño de la ceja',
    button: false,
    imgSide: 'L',
    pageTitle: false,
    title: 'MICROBLANDING :',
    description: [
      `El microblading es una técnica de maquillaje semipermanente, cuyo objetivo es corregir o reconstruir completamente una ceja carente de pelo o ausente, realizando pelos de forma artística, creando un efecto hiperrealista y natural.`,
      '(cejas pelo a pelo)',
    ],
  },
];
