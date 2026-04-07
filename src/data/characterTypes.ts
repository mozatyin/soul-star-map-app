import type { NebulaData, ConstellationGroup, SurfaceStar } from './types';

export interface ChapterSnapshot {
  chapter: number;
  title: string;
  subtitle: string;
  nebs: NebulaData[];
  consts: ConstellationGroup[];
  surf: SurfaceStar[];
}

export interface Character {
  id: string;
  name: string;
  source: string;
  chapters: ChapterSnapshot[];
}
