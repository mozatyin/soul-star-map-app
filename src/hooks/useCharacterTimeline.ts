import { useState, useCallback } from 'react';
import type { Character, ChapterSnapshot } from '../data/characterTypes';

interface CharacterTimelineState {
  character: Character;
  chapterIndex: number;
  snapshot: ChapterSnapshot;
  goToChapter: (index: number) => void;
}

export function useCharacterTimeline(character: Character): CharacterTimelineState {
  const [chapterIndex, setChapterIndex] = useState(0);

  const goToChapter = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(index, character.chapters.length - 1));
    setChapterIndex(clamped);
  }, [character.chapters.length]);

  return {
    character,
    chapterIndex,
    snapshot: character.chapters[chapterIndex],
    goToChapter,
  };
}
