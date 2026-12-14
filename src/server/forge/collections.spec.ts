import { tarifas } from './collections';

const visitor = { user: null };
const editor = { user: { role: 'editor' } };
const viewer = { user: { role: 'viewer' } };
const admin = { user: { role: 'admin' } };

/** Quién puede tocar los precios: es la parte que, si se rompe, expone la web del cliente. */
describe('tarifas access', () => {
  const access = tarifas.access as unknown as Record<string, (args: unknown) => boolean>;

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
