import React, { useMemo } from 'react';
import { Circle, Group } from '@shopify/react-native-skia';
import { mapToScreen } from '../utils/transform';

interface Props {
  W: number;
  H: number;
  bs: number;
}

// Seeded LCG — deterministic positions without a library
function seededStars(count: number): Array<{ x: number; y: number; alpha: number; r: number }> {
  let s = 42;
  const rand = () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
  return Array.from({ length: count }, () => ({
    x: rand() * 15.6 + 0.2,
    y: rand() * 25.2 + 0.4,
    alpha: rand() * 0.18 + 0.02,
    r: rand() * 0.9 + 0.4,
  }));
}

const STARS = seededStars(520);

export function StarField({ W, H, bs }: Props) {
  const circles = useMemo(
    () =>
      STARS.map((s, i) => {
        const { sx, sy } = mapToScreen(s.x, s.y, 1, 0, 0, W, H, bs);
        return (
          <Circle
            key={i}
            cx={sx}
            cy={sy}
            r={s.r}
            color={`rgba(255,255,255,${s.alpha.toFixed(3)})`}
          />
        );
      }),
    [W, H, bs]
  );

  return <Group>{circles}</Group>;
}
