import { optionalRole, optionalString } from './http';

describe('optionalString', () => {
  it('returns the string, or undefined when the key is absent', () => {
    expect(optionalString({ email: 'a@b.test' }, 'email')).toBe('a@b.test');
    expect(optionalString({}, 'email')).toBeUndefined();
  });

  it('rejects any other type with a 400', () => {
    for (const email of [1, null, ['a'], {}]) {
      expect(() => optionalString({ email }, 'email')).toThrow(expect.objectContaining({ statusCode: 400 }));
    }
  });
});

describe('optionalRole', () => {
  it('accepts only the known roles', () => {
    expect(optionalRole({ role: 'editor' })).toBe('editor');
    expect(optionalRole({})).toBeUndefined();
    expect(() => optionalRole({ role: 'owner' })).toThrow(expect.objectContaining({ statusCode: 400 }));
  });
});
