/**
 * Data shown on the legal pages (`/pages/legal-notice`, `/pages/privacy`, `/pages/cookies`).
 * The texts are a draft: a legal professional has to review them before the site goes live.
 */

/** Data only the owner knows. Shown highlighted on the pages until it is filled in: never guess it. */
export const PENDING = {
  legalName: '[PENDIENTE: nombre y apellidos o razón social del titular]',
  taxId: '[PENDIENTE: NIF o CIF del titular]',
  registry: '[PENDIENTE: datos del Registro Mercantil si el titular es una sociedad; en caso contrario, eliminar]',
  vat: '[PENDIENTE: confirmar que los precios publicados incluyen el IVA]',
} as const;

export const LEGAL_UPDATED = '14 de diciembre de 2026';

export const LEGAL_LINKS = [
  { label: 'Aviso legal', route: '/pages/legal-notice' },
  { label: 'Privacidad', route: '/pages/privacy' },
  { label: 'Cookies', route: '/pages/cookies' },
] as const;
