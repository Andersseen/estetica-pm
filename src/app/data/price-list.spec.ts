import { defaultPriceSections } from './price-list';
import { TREATMENT_PRICES } from './treatment-prices';

describe('defaultPriceSections', () => {
  const sections = defaultPriceSections();

  it('keeps every section and treatment, in order', () => {
    expect(sections.map((s) => s.tratamientos.length)).toEqual(
      TREATMENT_PRICES.map((s) => s.treatments.length),
    );
    expect(sections.map((s) => s.orden)).toEqual(sections.map((_, i) => i + 1));
  });

  it('turns the "· · ·" prefix into the variante flag', () => {
    const rows = sections.flatMap((s) => s.tratamientos);

    expect(rows.some((r) => r.variante)).toBe(true);
    expect(rows.some((r) => r.nombre.startsWith('·'))).toBe(false);
  });
});
