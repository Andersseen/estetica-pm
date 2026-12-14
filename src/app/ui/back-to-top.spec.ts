import { showBackToTop } from './back-to-top.logic';

describe('showBackToTop', () => {
  it('stays hidden during the first screen', () => {
    expect(showBackToTop(500, 400, 800, false)).toBe(false);
  });

  it('appears when scrolling down past the first screen', () => {
    expect(showBackToTop(900, 850, 800, false)).toBe(true);
  });

  it('hides when scrolling up', () => {
    expect(showBackToTop(900, 950, 800, true)).toBe(false);
  });
});
