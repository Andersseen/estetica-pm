import { defaultPriceSections } from '../../data/price-list';
import { getRuntime } from '../../../server/forge/runtime';
import { load } from './price.server';

vi.mock('../../../server/forge/runtime', () => ({ getRuntime: vi.fn() }));

const run = () => load({ event: {} } as never);
const runtimeReturning = (docs: unknown[]) =>
  vi.mocked(getRuntime).mockResolvedValue({ find: async () => ({ docs }) } as never);

describe('price page load', () => {
  it('shows what the CMS holds', async () => {
    const docs = [{ titulo: 'Prueba', orden: 1, tratamientos: [] }];
    runtimeReturning(docs);

    await expect(run()).resolves.toEqual({ sections: docs, failed: false });
  });

  it('falls back to the original price list while the CMS is empty', async () => {
    runtimeReturning([]);

    await expect(run()).resolves.toEqual({ sections: defaultPriceSections(), failed: false });
  });

  it('shows no prices, rather than stale ones, when the database fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    vi.mocked(getRuntime).mockRejectedValue(new Error('D1 down'));

    await expect(run()).resolves.toEqual({ sections: [], failed: true });
  });
});
