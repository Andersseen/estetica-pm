export interface NavigationLink {
  label: string;
  route: string;
}

export const LINKS: NavigationLink[] = [
  { label: 'Inicio', route: '/' },
  { label: 'Nuestro centro', route: '/pages/about' },
  { label: 'Tratamientos y servicios', route: '/pages/treatment' },
  { label: 'Precios', route: '/pages/price' },
  { label: 'Contacto', route: '/pages/contact' },
];

export const SOCIAL = {
  instagram: 'https://www.instagram.com/esteticapalomamolero',
  facebook: 'https://www.facebook.com/estetica.palomamolero',
  whatsapp: 'https://wa.me/+34696797483',
} as const;

export const CONTACT = {
  address: 'C/ Amor de Dios 9, Madrid',
  phone: '914 294 686',
  phoneHref: 'tel:+34914294686',
  whatsapp: '696 79 74 83',
  email: 'esteticapaloma.molero@gmail.com',
  hours: [
    { days: 'Lunes a viernes', time: '10:00 – 20:00' },
    { days: 'Sábados', time: '10:00 – 14:00' },
  ],
  extra: 'Servicio a domicilio: consultar precios',
} as const;
