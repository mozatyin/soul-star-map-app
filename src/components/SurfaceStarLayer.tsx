// src/components/SurfaceStarLayer.tsx
import React, { useMemo } from 'react';
import { Group, Circle, BlurMask, Text } from '@shopify/react-native-skia';
import type { SkFont } from '@shopify/react-native-skia';
import { SURF as DEFAULT_SURF } from '../data/soulData';
import { mapToScreen } from '../utils/transform';
import type { SurfaceStar } from '../data/types';

interface Props {
  W: number;
  H: number;
  bs: number;
  font?: SkFont | null;
  selectedIndex?: number;
  surf?: SurfaceStar[];
}

const GLOW_LAYERS = [
  { rMult: 5.0, aMult: 0.04 },
  { rMult: 3.0, aMult: 0.10 },
  { rMult: 1.8, aMult: 0.22 },
  { rMult: 1.0, aMult: 0.50 },
  { rMult: 0.5, aMult: 0.80 },
  { rMult: 0.2, aMult: 1.00 }, // bright core
];

/**
 * Renders 5 surface stars (表层 Surface Soul layer) as dominant bright stars with
 * 6-layer glow and white hot core. Labels always visible.
 * Coordinates at base scale; caller applies zoom/pan via parent container.
 */
export function SurfaceStarLayer({ W, H, bs, font, selectedIndex, surf = DEFAULT_SURF }: Props) {
  const elements = useMemo(() => {
    return surf.map((star, i) => {
      // Architecture B: all layers render at base scale (scale=1, no translation).
      // The parent Animated.View applies the zoom/pan CSS transform to the entire Canvas.
      const { sx, sy } = mapToScreen(star.x, star.y, 1, 0, 0, W, H, bs);
      // Cap glow growth: base radius scales with bs, capped at scale 2.5 equivalent
      const baseR = star.rGlow * bs * 0.4;
      const isSelected = i === selectedIndex;
      const opacityBoost = isSelected ? 1.4 : 1.0;

      return (
        <Group key={i}>
          {/* Multi-layer glow */}
          {GLOW_LAYERS.map((layer, li) => (
            <Circle
              key={li}
              cx={sx}
              cy={sy}
              r={baseR * layer.rMult}
              color={star.color}
              opacity={Math.min(1, layer.aMult * opacityBoost)}
            >
              <BlurMask
                blur={Math.max(3, baseR * layer.rMult * 0.5)}
                style="normal"
                respectCTM={false}
              />
            </Circle>
          ))}

          {/* White hot core dot */}
          <Circle cx={sx} cy={sy} r={baseR * 0.12} color="white" opacity={Math.min(1, 0.96 * opacityBoost)} />

          {/* Label — always visible */}
          {font && (
            <Text
              x={sx - star.label.length * 4.5}
              y={sy - baseR * 2.2}
              font={font}
              text={star.label}
              color={star.color}
              opacity={0.92}
            />
          )}
        </Group>
      );
    });
  }, [W, H, bs, font, selectedIndex, surf]);

  return <Group>{elements}</Group>;
}
