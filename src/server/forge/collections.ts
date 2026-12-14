import { defineUsersCollection } from '@forge-cms/auth';
import { defineCollection, defineField } from '@forge-cms/core';

type AccessArgs = { user?: { role?: string } | null };

const canEdit = ({ user }: AccessArgs) => user?.role === 'admin' || user?.role === 'editor';
const isAdmin = ({ user }: AccessArgs) => user?.role === 'admin';

export const users = defineUsersCollection();

export const tarifas = defineCollection({
  slug: 'tarifas',
  admin: {
    label: 'Precios',
    description: 'Cada documento es una tarjeta de la página de precios.',
    useAsTitle: 'titulo',
    defaultColumns: ['titulo', 'orden'],
  },
  fields: {
    titulo: defineField.text({ label: 'Título', required: true }),
    orden: defineField.number({ label: 'Posición en la página', required: true }),
    tratamientos: defineField.array({
      label: 'Tratamientos',
      fields: {
        nombre: defineField.text({ label: 'Nombre', required: true }),
        precio: defineField.text({ label: 'Precio (por ejemplo "47 €" o "Consultar")' }),
        variante: defineField.boolean({ label: 'Es una variante del tratamiento anterior' }),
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

export const collections = [users, tarifas];
