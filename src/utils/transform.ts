export const MAP_W = 16;
export const MAP_H = 26;

/** Pixels per map-unit at scale=1 (fits full map on screen) */
export function baseScale(screenW: number, screenH: number): number {
  if (screenW <= 0 || screenH <= 0) return 1;
  return Math.min(screenW / MAP_W, screenH / MAP_H);
}

/**
 * Convert map coords (origin=bottom-left) to screen coords (origin=top-left).
 *
 * @param mx - map x coordinate, range [0, MAP_W]
 * @param my - map y coordinate, range [0, MAP_H] (0 = bottom)
 * @param scale - current zoom scale (1 = fit map on screen)
 * @param tx - translation x offset in screen pixels
 * @param ty - translation y offset in screen pixels
 * @param screenW - screen width in pixels
 * @param screenH - screen height in pixels
 * @param bs - base scale from baseScale(screenW, screenH)
 */
export function mapToScreen(
  mx: number, my: number,
  scale: number, tx: number, ty: number,
  screenW: number, screenH: number,
  bs: number
): { sx: number; sy: number } {
  // Center the map on screen at scale=1, then apply user transform
  const originX = (screenW - MAP_W * bs) / 2;
  const originY = (screenH - MAP_H * bs) / 2;
  const sx = originX + mx * bs * scale + tx;
  const sy = originY + (MAP_H - my) * bs * scale + ty; // y-flip
  return { sx, sy };
}

/**
 * Convert screen coords (origin=top-left) back to map coords (origin=bottom-left).
 * Exact inverse of mapToScreen.
 */
export function screenToMap(
  sx: number, sy: number,
  scale: number, tx: number, ty: number,
  screenW: number, screenH: number,
  bs: number
): { mx: number; my: number } {
  'worklet';
  const originX = (screenW - MAP_W * bs) / 2;
  const originY = (screenH - MAP_H * bs) / 2;
  const mx = (sx - originX - tx) / (bs * scale);
  const my = MAP_H - (sy - originY - ty) / (bs * scale);
  return { mx, my };
}
