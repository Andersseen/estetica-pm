import { defineUsersCollection } from '@forge-cms/auth';
import { defineCollection, defineField } from '@forge-cms/core';

type AccessArgs = { user?: { role?: string } | null };

const canEdit = ({ user }: AccessArgs) => user?.role === 'admin' || user?.role === 'editor';
const isAdmin = ({ user }: AccessArgs) => user?.role === 'admin';

export const users = defineUsersCollection();

export const prices = defineCollection({
  slug: 'prices',
  admin: {
    label: 'Precios',
    description:
      'Cada documento es una tarjeta de la página de precios. "Variante" sangra la línea bajo la anterior.',
    useAsTitle: 'title',
    defaultColumns: ['title', 'position'],
  },
  fields: {
    title: defineField.text({ label: 'Título', required: true }),
    position: defineField.number({ label: 'Posición en la página', required: true }),
    treatments: defineField.array({
      label: 'Tratamientos',
      fields: {
        name: defineField.text({ label: 'Nombre', required: true }),
        price: defineField.text({ label: 'Precio' }),
        variant: defineField.boolean({ label: 'Variante' }),
      },
    }),
  },
  access: {
    read: () => true,
    create: canEdit,
    update: canEdit,
    delete: isAdmin,
  },
});

export const collections = [users, prices];
