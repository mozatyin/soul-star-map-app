/**
 * @jest-environment jsdom
 */
import { renderHook, act } from '@testing-library/react';
import { useCharacterTimeline } from './useCharacterTimeline';
import { BAOYUE } from '../data/characters/baoyue';

describe('useCharacterTimeline', () => {
  it('starts at chapter index 0', () => {
    const { result } = renderHook(() => useCharacterTimeline(BAOYUE));
    expect(result.current.chapterIndex).toBe(0);
    expect(result.current.snapshot.chapter).toBe(1);
  });

  it('navigates to a chapter by index', () => {
    const { result } = renderHook(() => useCharacterTimeline(BAOYUE));
    act(() => { result.current.goToChapter(2); });
    expect(result.current.chapterIndex).toBe(2);
    expect(result.current.snapshot.chapter).toBe(80);
  });

  it('clamps chapter index to valid range', () => {
    const { result } = renderHook(() => useCharacterTimeline(BAOYUE));
    act(() => { result.current.goToChapter(99); });
    expect(result.current.chapterIndex).toBe(3); // last index (BAOYUE has 4 chapters)
  });

  it('exposes character name', () => {
    const { result } = renderHook(() => useCharacterTimeline(BAOYUE));
    expect(result.current.character.name).toBe('贾宝玉');
  });
});
