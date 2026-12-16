/**
 * Search and social metadata of every public page. A new page needs an entry here:
 * it feeds the `<head>` tags, the structured data and `sitemap.xml`.
 */
import { CONTACT, SOCIAL } from './links';

/** Public address of the site: canonical URLs, social previews and sitemap point here. */
export const SITE_URL = 'https://www.palomamolero.com';
export const SITE_NAME = 'Estética Paloma Molero';

/** Card shown when a link to the site is shared (1200 × 630). */
export const SHARE_IMAGE = {
  path: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Centro de Estética Paloma Molero, en el Barrio de las Letras de Madrid',
} as const;

export interface PageSeo {
  title: string;
  description: string;
  /** Short name used in breadcrumbs. */
  name: string;
  /** Route of the parent page; the home page when omitted. */
  parent?: string;
  /** Marks a treatment page, described to search engines as a service. */
  service?: true;
}

const SERVICES = '/pages/treatment';

export const PAGE_SEO = {
  '/': {
    name: 'Inicio',
    title: 'Centro de estética en Madrid | Paloma Molero',
    description:
      'Centro de estética avanzada en el Barrio de las Letras de Madrid desde 1988: tratamientos faciales y corporales, depilación láser diodo, manicura y bronceado.',
  },
  '/pages/about': {
    name: 'Nuestro centro',
    title: 'Nuestro centro en el Barrio de las Letras | Paloma Molero',
    description:
      'Conoce el Centro de Estética Paloma Molero, en el Barrio de las Letras desde 1988: un equipo en formación constante, tecnología actual y primeras marcas.',
  },
  [SERVICES]: {
    name: 'Tratamientos',
    title: 'Tratamientos de estética en Madrid | Paloma Molero',
    description:
      'Carta de servicios: tratamientos faciales y corporales, depilación láser, bronceado, manicura, pedicura, cejas, pestañas y micropigmentación.',
  },
  '/pages/services/facial': {
    name: 'Tratamientos faciales',
    parent: SERVICES,
    service: true,
    title: 'Tratamientos faciales en Madrid | Paloma Molero',
    description:
      'Radiofrecuencia, oxigenoterapia, carboxiterapia, peeling de carbón, microexfoliación y tratamiento de manchas, con seguimiento personalizado.',
  },
  '/pages/services/body': {
    name: 'Tratamientos corporales',
    parent: SERVICES,
    service: true,
    title: 'Tratamientos corporales en Madrid | Paloma Molero',
    description:
      'Radiofrecuencia, presoterapia, maderoterapia y drenaje linfático manual contra la celulitis y la flacidez, en el Barrio de las Letras de Madrid.',
  },
  '/pages/services/laser': {
    name: 'Depilación láser',
    parent: SERVICES,
    service: true,
    title: 'Depilación láser diodo en Madrid | Paloma Molero',
    description:
      'Depilación con láser diodo de alta potencia en el centro de Madrid: más eficaz y más rápido, para una piel lisa y sin foliculitis.',
  },
  '/pages/services/bronceado': {
    name: 'Bronceado',
    parent: SERVICES,
    service: true,
    title: 'Bronceado sin sol y UVA en Madrid | Paloma Molero',
    description:
      'Bronceado con caña de azúcar y cabina vertical de rayos UVA en el Barrio de las Letras. Consulta las recomendaciones de antes y después de la sesión.',
  },
  '/pages/services/manicura': {
    name: 'Manicura y pedicura',
    parent: SERVICES,
    service: true,
    title: 'Manicura y pedicura en Madrid | Paloma Molero',
    description:
      'Manicura, pedicura y esmaltado permanente que dura de 2 a 3 semanas, con una gran variedad de colores y manicura francesa. Barrio de las Letras.',
  },
  '/pages/services/other': {
    name: 'Cejas, pestañas y maquillaje',
    parent: SERVICES,
    service: true,
    title: 'Cejas, pestañas y micropigmentación | Paloma Molero',
    description:
      'Laminado de cejas, lifting y tinte de pestañas, depilación con hilo y cera, maquillaje, micropigmentación y microblading en Madrid.',
  },
  '/pages/price': {
    name: 'Precios',
    title: 'Precios de tratamientos de estética | Paloma Molero',
    description:
      'Tarifas actualizadas del Centro de Estética Paloma Molero en Madrid: tratamientos faciales y corporales, depilación, manicura, bronceado y más.',
  },
  '/pages/contact': {
    name: 'Contacto',
    title: 'Contacto, horario y cómo llegar | Paloma Molero',
    description: `${CONTACT.address}. Teléfono ${CONTACT.phone}, WhatsApp ${CONTACT.whatsapp}. Abierto de lunes a viernes de 10 a 20 h y sábados de 10 a 14 h.`,
  },
  '/pages/legal-notice': {
    name: 'Aviso legal',
    title: 'Aviso legal | Paloma Molero',
    description: 'Titular, condiciones de uso y legislación aplicable al sitio web de Estética Paloma Molero.',
  },
  '/pages/privacy': {
    name: 'Política de privacidad',
    title: 'Política de privacidad | Paloma Molero',
    description: 'Cómo trata Estética Paloma Molero tus datos personales y qué derechos tienes sobre ellos.',
  },
  '/pages/cookies': {
    name: 'Política de cookies',
    title: 'Política de cookies | Paloma Molero',
    description: 'Qué guarda este sitio web en tu navegador y qué cookies pueden instalar los servicios de terceros.',
  },
} satisfies Record<string, PageSeo>;

export const absoluteUrl = (path: string): string => new URL(path, SITE_URL).href;

export function findPage(path: string): PageSeo | undefined {
  return Object.hasOwn(PAGE_SEO, path) ? (PAGE_SEO as Record<string, PageSeo>)[path] : undefined;
}

const BUSINESS_ID = `${SITE_URL}/#business`;

/** The business as schema.org describes it: what feeds the local results of search engines. */
const business = {
  '@type': 'BeautySalon',
  '@id': BUSINESS_ID,
  name: SITE_NAME,
  url: absoluteUrl('/'),
  image: [absoluteUrl('/img/47.webp'), absoluteUrl(SHARE_IMAGE.path)],
  logo: absoluteUrl('/icon-512.png'),
  description: PAGE_SEO['/'].description,
  foundingDate: '1988',
  telephone: ['+34914294686', '+34696797483'],
  email: CONTACT.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Calle Amor de Dios 9',
    addressLocality: 'Madrid',
    addressRegion: 'Comunidad de Madrid',
    addressCountry: 'ES',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:00',
      closes: '20:00',
    },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '10:00', closes: '14:00' },
  ],
  sameAs: [SOCIAL.instagram, SOCIAL.facebook],
};

export function structuredData(path: string, page: PageSeo): object {
  const graph: object[] = [
    business,
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: absoluteUrl('/'), name: SITE_NAME, inLanguage: 'es-ES' },
  ];

  if (path !== '/') {
    const trail = ['/', ...(page.parent ? [page.parent] : []), path];
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((route, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: findPage(route)?.name,
        item: absoluteUrl(route),
      })),
    });
  }

  if (page.service) {
    graph.push({
      '@type': 'Service',
      name: page.name,
      description: page.description,
      url: absoluteUrl(path),
      areaServed: 'Madrid',
      provider: { '@id': BUSINESS_ID },
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
