/**
 * The button shows while scrolling down past the first screen and hides as soon as you scroll up.
 * Without vertical movement it stays as it was.
 */
export function showBackToTop(
  scrollY: number,
  previousY: number,
  viewportHeight: number,
  visible: boolean,
): boolean {
  if (scrollY <= viewportHeight) return false;
  if (scrollY === previousY) return visible;
  return scrollY > previousY;
}
