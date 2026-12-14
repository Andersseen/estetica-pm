import { TREATMENT_PRICES } from './treatment-prices';

export interface PriceRow {
  name: string;
  price: string;
  /** Variant of the previous item: shown indented under it. */
  variant: boolean;
}

export interface PriceSection {
  title: string;
  position: number;
  treatments: PriceRow[];
}

/**
 * The original price list, already in the shape the CMS stores. It seeds the database and is shown
 * while the database is still empty.
 */
export function defaultPriceSections(): PriceSection[] {
  return TREATMENT_PRICES.map((section, index) => ({
    title: section.name,
    position: index + 1,
    // In the source data, variants are marked with "· · ·" before the name.
    treatments: section.treatments.map(({ name, price }) => ({
      name: name.replace(/^[\s·]+/, '').trim(),
      price,
      variant: name.trimStart().startsWith('·'),
    })),
  }));
}
