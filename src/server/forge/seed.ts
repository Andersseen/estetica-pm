import { defaultPriceSections } from '../../app/data/price-list';
import type { ServerRuntime } from './runtime';

/** Carga los precios iniciales solo si la colección está vacía. */
export async function seedPrices(runtime: ServerRuntime): Promise<void> {
  if ((await runtime.adapters.database.count('tarifas')) > 0) return;

  for (const section of defaultPriceSections()) {
    await runtime.adapters.database.create('tarifas', { ...section });
  }
}
