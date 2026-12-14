import { TREATMENT_PRICES } from './treatment-prices';

export interface PriceRow {
  nombre: string;
  precio: string;
  /** Variante del concepto anterior: se muestra sangrada bajo él. */
  variante: boolean;
}

export interface PriceSection {
  titulo: string;
  orden: number;
  tratamientos: PriceRow[];
}

/**
 * La lista de precios original, ya en la forma que guarda el CMS. Es el contenido inicial de la base
 * de datos y lo que se muestra mientras esta siga vacía.
 */
export function defaultPriceSections(): PriceSection[] {
  return TREATMENT_PRICES.map((section, index) => ({
    titulo: section.name,
    orden: index + 1,
    // En los datos originales las variantes van marcadas con "· · ·" delante del nombre.
    tratamientos: section.treatments.map(({ name, price }) => ({
      nombre: name.replace(/^[\s·]+/, '').trim(),
      precio: price,
      variante: name.trimStart().startsWith('·'),
    })),
  }));
}
