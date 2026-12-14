/**
 * El botón aparece al bajar, una vez pasada la primera pantalla, y se va en cuanto se sube.
 * Sin movimiento vertical se queda como estaba.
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
