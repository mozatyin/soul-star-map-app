import { mapToScreen, screenToMap, baseScale } from './transform';

describe('baseScale', () => {
  it('fits map in portrait screen', () => {
    expect(baseScale(390, 844)).toBeCloseTo(390/16, 1);
  });

  it('returns 1 for zero dimensions (safe default)', () => {
    expect(baseScale(0, 0)).toBe(1);
    expect(baseScale(0, 844)).toBe(1);
  });
});

describe('mapToScreen', () => {
  it('maps origin (0,0) to bottom-left of centered map', () => {
    const bs = baseScale(390, 844);
    const { sx, sy } = mapToScreen(0, 0, 1, 0, 0, 390, 844, bs);
    // x: left edge of centered map = (390 - 16*bs)/2
    const originX = (390 - 16 * bs) / 2;
    expect(sx).toBeCloseTo(originX, 1);
    // y: bottom of map in screen coords = originY + 26*bs
    const originY = (844 - 26 * bs) / 2;
    expect(sy).toBeCloseTo(originY + 26 * bs, 1);
  });

  it('maps center (8,13) near screen center at scale=1', () => {
    const bs = baseScale(390, 844);
    const { sx } = mapToScreen(8, 13, 1, 0, 0, 390, 844, bs);
    expect(sx).toBeCloseTo(390/2, 0);
  });
});

describe('screenToMap', () => {
  it('is exact inverse of mapToScreen', () => {
    const bs = baseScale(390, 844);
    const { sx, sy } = mapToScreen(5, 10, 1.5, 20, -30, 390, 844, bs);
    const { mx, my } = screenToMap(sx, sy, 1.5, 20, -30, 390, 844, bs);
    expect(mx).toBeCloseTo(5, 3);
    expect(my).toBeCloseTo(10, 3);
  });
});
