// src/utils/tapDetect.ts
import { SURF, CONSTS } from '../data/soulData';

export type TappedElement =
  | { type: 'surface';       label: string; color: string; x: number; y: number; layer: '表层恒星'; description: string }
  | { type: 'constellation'; label: string; color: string; x: number; y: number; layer: '中层星座'; group: string }
  | { type: 'nebula';        label: string; color: string; x: number; y: number; layer: '底层星云' };

const SURFACE_HIT_RADIUS = 1.4;  // map units
const CONST_HIT_RADIUS   = 0.6;  // map units

const SURF_DESC: Record<string, string> = {
  '职业转型': '当下最重要的探索方向，职业身份的重新定义',
  '新关系':   '正在建立的深度情感连接',
  '搬家计划': '空间转换带来的生活重塑',
  '健康习惯': '身体与精神的日常锚点',
  '创意项目': '表达内在宇宙的具体出口',
};

/**
 * Given a tap in map coordinates (mx, my) and current zoom scale,
 * returns the tapped element or null. Surface stars have priority over constellation stars.
 */
export function findTappedElement(
  mx: number,
  my: number,
  scale: number,
  surfData = SURF,
  constsData = CONSTS,
): TappedElement | null {
  const hitSurf  = SURFACE_HIT_RADIUS / Math.sqrt(scale);
  const hitConst = CONST_HIT_RADIUS   / Math.sqrt(scale);

  let best: TappedElement | null = null;
  let bestDist = Infinity;

  // Check surface stars first (highest priority)
  for (const s of surfData) {
    const d = Math.hypot(mx - s.x, my - s.y);
    if (d < hitSurf && d < bestDist) {
      bestDist = d;
      best = {
        type: 'surface',
        label: s.label,
        color: s.color,
        x: s.x,
        y: s.y,
        layer: '表层恒星',
        description: SURF_DESC[s.label] ?? '',
      };
    }
  }
  if (best) return best;

  bestDist = Infinity;

  // Check constellation stars
  for (const group of constsData) {
    for (const s of group.stars) {
      const d = Math.hypot(mx - s.x, my - s.y);
      if (d < hitConst && d < bestDist) {
        bestDist = d;
        best = {
          type: 'constellation',
          label: s.label,
          color: group.color,
          x: s.x,
          y: s.y,
          layer: '中层星座',
          group: group.name,
        };
      }
    }
  }

  return best;
}
