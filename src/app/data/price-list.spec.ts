import { defaultPriceSections } from './price-list';
import { TREATMENT_PRICES } from './treatment-prices';

describe('defaultPriceSections', () => {
  const sections = defaultPriceSections();

  it('keeps every section and treatment, in order', () => {
    expect(sections.map((s) => s.treatments.length)).toEqual(
      TREATMENT_PRICES.map((s) => s.treatments.length),
    );
    expect(sections.map((s) => s.position)).toEqual(sections.map((_, i) => i + 1));
  });

  it('turns the "· · ·" prefix into the variant flag', () => {
    const rows = sections.flatMap((s) => s.treatments);

    expect(rows.some((r) => r.variant)).toBe(true);
    expect(rows.some((r) => r.name.startsWith('·'))).toBe(false);
  });
});
