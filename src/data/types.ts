export interface NebulaData {
  seed: number;
  cx: number; cy: number;
  sc: number;
  cOuter: string; cMid: string; cCore: string;
  aMax: number;
}

export interface ConstellationStar {
  x: number; y: number;
  label: string;
  sz: number; // relative size 12–22
}

export interface ConstellationGroup {
  name: string;
  color: string;
  stars: ConstellationStar[];
}

export interface SurfaceStar {
  x: number; y: number;
  label: string;
  color: string;
  rGlow: number; // map-unit radius
}
