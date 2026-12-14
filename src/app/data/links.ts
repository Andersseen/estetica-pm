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
