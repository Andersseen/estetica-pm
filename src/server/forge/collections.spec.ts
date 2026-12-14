import { prices } from './collections';

const visitor = { user: null };
const editor = { user: { role: 'editor' } };
const viewer = { user: { role: 'viewer' } };
const admin = { user: { role: 'admin' } };

/** Who can touch prices: if this breaks, the client website is exposed. */
describe('prices access', () => {
  const access = prices.access as unknown as Record<string, (args: unknown) => boolean>;

  it('is readable by anyone', () => {
    expect(access['read'](visitor)).toBe(true);
  });

  it('can be written by editors and admins only', () => {
    for (const operation of ['create', 'update']) {
      expect([visitor, viewer, editor, admin].map((who) => access[operation](who))).toEqual([false, false, true, true]);
    }
  });

  it('can be deleted by admins only', () => {
    expect([visitor, viewer, editor, admin].map((who) => access['delete'](who))).toEqual([false, false, false, true]);
  });
});
