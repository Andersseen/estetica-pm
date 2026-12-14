import { defaultPriceSections } from '../../app/data/price-list';
import type { ServerRuntime } from './runtime';

/** Loads the initial prices only if the collection is empty. */
export async function seedPrices(runtime: ServerRuntime): Promise<void> {
  if ((await runtime.adapters.database.count('prices')) > 0) return;

  for (const section of defaultPriceSections()) {
    await runtime.adapters.database.create('prices', { ...section });
  }
}
