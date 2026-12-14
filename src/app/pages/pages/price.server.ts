import type { PageServerLoad } from '@analogjs/router';
import { getRuntime } from '../../../server/forge/runtime';
import { defaultPriceSections, type PriceSection } from '../../data/price-list';

export const load = async ({ event }: PageServerLoad) => {
  try {
    const runtime = await getRuntime(event);
    const { docs } = await runtime.find({ collection: 'tarifas', sort: 'orden', limit: 100 });
    const sections = docs.length ? (docs as unknown as PriceSection[]) : defaultPriceSections();
    return { sections, failed: false };
  } catch (error) {
    // Mejor no mostrar precios que mostrar unos antiguos.
    console.error('Could not load prices', error);
    return { sections: [] as PriceSection[], failed: true };
  }
};
