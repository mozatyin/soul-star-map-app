// src/components/ConstellationLayer.tsx
import React, { useMemo } from 'react';
import { Group, Circle, BlurMask, Line, Text } from '@shopify/react-native-skia';
import type { SkFont } from '@shopify/react-native-skia';
import { CONSTS as DEFAULT_CONSTS } from '../data/soulData';
import { mapToScreen } from '../utils/transform';
import type { ConstellationGroup } from '../data/types';

interface Props {
  W: number;
  H: number;
  bs: number;
  /** Current user zoom level — used for label visibility threshold only. Coordinates are always at scale=1. */
  scale: number;
  font?: SkFont | null;
  consts?: ConstellationGroup[];
}

/**
 * Renders 8 constellation groups (中层 Middle Soul layer) with connecting lines,
 * multi-layer glow stars, and font-dependent labels.
 * Renders at base scale (scale=1); caller applies zoom/pan via parent container.
 */
export function ConstellationLayer({ W, H, bs, scale, font, consts = DEFAULT_CONSTS }: Props) {
  const elements = useMemo(() => {
    return consts.map((group, gi) => {
      const screenPts = group.stars.map((s) =>
        mapToScreen(s.x, s.y, 1, 0, 0, W, H, bs)
      );

      return (
        <Group key={gi}>
          {/* Constellation connection lines — sequential pairs */}
          {screenPts.map((pt, i) => {
            if (i === 0) return null;
            const prev = screenPts[i - 1];
            return (
              <Line
                key={`l${i}`}
                p1={{ x: prev.sx, y: prev.sy }}
                p2={{ x: pt.sx, y: pt.sy }}
                color={group.color + '33'}
                strokeWidth={0.8}
              />
            );
          })}

          {/* Close shape for groups with 4+ stars */}
          {screenPts.length >= 4 && (
            <Line
              p1={{ x: screenPts[screenPts.length - 1].sx, y: screenPts[screenPts.length - 1].sy }}
              p2={{ x: screenPts[0].sx, y: screenPts[0].sy }}
              color={group.color + '1f'}
              strokeWidth={0.6}
            />
          )}

          {/* Stars with glow layers */}
          {group.stars.map((star, si) => {
            const { sx, sy } = screenPts[si];
            // Radius scales with bs; sz 12–22 maps to ~2–5 px base
            const baseR = (star.sz / 22) * 4 + 1;
            // 24 ≈ typical bs on a 390pt-wide phone (min(390/16, 844/26) ≈ 24.4)
            const r = baseR * Math.sqrt(bs / 24);

            return (
              <Group key={si}>
                {/* Outer glow */}
                <Circle cx={sx} cy={sy} r={r * 3.5} color={group.color + '12'}>
                  <BlurMask blur={r * 2} style="normal" respectCTM={false} />
                </Circle>
                {/* Mid glow */}
                <Circle cx={sx} cy={sy} r={r * 1.8} color={group.color + '44'}>
                  <BlurMask blur={r * 0.8} style="normal" respectCTM={false} />
                </Circle>
                {/* Star core */}
                <Circle cx={sx} cy={sy} r={r * 0.6} color={group.color} />

                {/* Label (only if font available and zoomed in past 1.2×) */}
                {font && scale > 1.2 && (
                  <Text
                    x={sx - (star.label.length * 3.5)}
                    y={sy - r * 2}
                    text={star.label}
                    font={font}
                    color={group.color + 'd0'}
                  />
                )}
              </Group>
            );
          })}
        </Group>
      );
    });
  }, [W, H, bs, scale, font, consts]);

  return <Group>{elements}</Group>;
}
