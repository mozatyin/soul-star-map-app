// src/utils/tapDetect.test.ts
import { findTappedElement } from './tapDetect';

describe('findTappedElement', () => {
  it('finds surface star when tapping at exact position', () => {
    const result = findTappedElement(8.0, 23.5, 1.0);
    expect(result).not.toBeNull();
    expect(result?.type).toBe('surface');
    expect(result?.label).toBe('职业转型');
  });

  it('finds constellation star at exact position', () => {
    const result = findTappedElement(2.2, 16.2, 1.0);
    expect(result).not.toBeNull();
    expect(result?.type).toBe('constellation');
    expect(result?.label).toBe('写作');
  });

  it('prefers surface star over constellation when both are in range', () => {
    // Tap at surface star position — should always return surface
    const result = findTappedElement(8.0, 23.5, 1.0);
    expect(result?.type).toBe('surface');
  });

  it('returns null when nothing is nearby', () => {
    const result = findTappedElement(0.1, 0.1, 1.0);
    expect(result).toBeNull();
  });

  it('returns correct layer badge for surface', () => {
    const result = findTappedElement(8.0, 23.5, 1.0);
    expect(result?.layer).toBe('表层恒星');
  });

  it('returns correct layer badge and group for constellation', () => {
    const result = findTappedElement(2.2, 16.2, 1.0);
    expect(result?.layer).toBe('中层星座');
    if (result?.type === 'constellation') {
      expect(result.group).toBe('创意宇宙');
    }
  });

  it('hit radius shrinks at higher zoom (scale=4)', () => {
    // At scale=4, hit radius = 1.4/sqrt(4) = 0.7 map units
    // Position 0.8 map units away from 职业转型 (8.0, 23.5) → should NOT hit
    const result = findTappedElement(8.0 + 0.8, 23.5, 4.0);
    expect(result?.label).not.toBe('职业转型');
  });
});
