import type { PageServerLoad } from '@analogjs/router';
import { getRuntime } from '../../../server/forge/runtime';
import { defaultPriceSections, type PriceSection } from '../../data/price-list';

export const load = async ({ event }: PageServerLoad) => {
  try {
    const runtime = await getRuntime(event);
    const { docs } = await runtime.find({ collection: 'prices', sort: 'position', limit: 100 });
    const sections = docs.length ? (docs as unknown as PriceSection[]) : defaultPriceSections();
    return { sections, failed: false };
  } catch (error) {
    // Better to show no prices than outdated ones.
    console.error('Could not load prices', error);
    return { sections: [] as PriceSection[], failed: true };
  }
};
