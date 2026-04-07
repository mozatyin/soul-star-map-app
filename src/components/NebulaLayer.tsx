// src/components/NebulaLayer.tsx
import React, { useMemo } from 'react';
import { Circle, BlurMask, Group } from '@shopify/react-native-skia';
import { NEBS as DEFAULT_NEBS } from '../data/soulData';
import { mapToScreen } from '../utils/transform';
import type { NebulaData } from '../data/types';

interface Props {
  W: number;
  H: number;
  bs: number;
  nebs?: NebulaData[];
}

// Parse hex color to rgba string
function hexAlpha(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
}

// Deterministic per-nebula blob offsets using LCG
function nebBlobs(
  seed: number,
  sc: number,
  bs: number
): Array<{ ox: number; oy: number; radius: number; tier: 'outer' | 'mid' | 'core' }> {
  let s = seed;
  const rand = () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
  const off = () => (rand() - 0.5) * 2;
  const r = (min: number, max: number) => rand() * (max - min) + min;

  const blobs: Array<{ ox: number; oy: number; radius: number; tier: 'outer' | 'mid' | 'core' }> = [];

  // 5 outer blobs (large, soft)
  for (let i = 0; i < 5; i++) {
    blobs.push({
      ox: off() * sc * 0.85,
      oy: off() * sc * 0.65,
      radius: r(0.5, 1.0) * sc * bs,
      tier: 'outer',
    });
  }
  // 4 mid blobs (smaller, brighter)
  for (let i = 0; i < 4; i++) {
    blobs.push({
      ox: off() * sc * 0.6,
      oy: off() * sc * 0.5,
      radius: r(0.15, 0.35) * sc * bs,
      tier: 'mid',
    });
  }
  // 1 bright core
  blobs.push({
    ox: off() * sc * 0.15,
    oy: off() * sc * 0.12,
    radius: r(0.06, 0.14) * sc * bs,
    tier: 'core',
  });

  return blobs;
}

/**
 * Renders 5 nebula clouds (底层 Deep Soul layer) in map coordinates at base scale.
 * Zoom/pan transforms must be applied by the caller's parent container — this component
 * always renders at scale=1 with no translation offset.
 */
export function NebulaLayer({ W, H, bs, nebs = DEFAULT_NEBS }: Props) {
  const elements = useMemo(() => {
    return nebs.map((neb) => {
      const { sx: cx, sy: cy } = mapToScreen(neb.cx, neb.cy, 1, 0, 0, W, H, bs);
      const blobs = nebBlobs(neb.seed, neb.sc, bs);

      return (
        <Group key={neb.seed}>
          {blobs.map((blob, i) => {
            const bx = cx + blob.ox * bs;
            const by = cy - blob.oy * bs; // y-flip: map y is up, screen y is down

            let color: string;
            let blurSigma: number;

            if (blob.tier === 'outer') {
              color = hexAlpha(neb.cOuter, neb.aMax * 0.55);
              blurSigma = blob.radius * 0.6;
            } else if (blob.tier === 'mid') {
              color = hexAlpha(neb.cMid, neb.aMax * 0.80);
              blurSigma = blob.radius * 0.4;
            } else {
              color = hexAlpha(neb.cCore, neb.aMax);
              blurSigma = blob.radius * 0.3;
            }

            return (
              <Circle key={i} cx={bx} cy={by} r={blob.radius} color={color}>
                <BlurMask blur={Math.max(4, blurSigma)} style="normal" respectCTM={false} />
              </Circle>
            );
          })}
        </Group>
      );
    });
  }, [W, H, bs, nebs]);

  return <Group>{elements}</Group>;
}
