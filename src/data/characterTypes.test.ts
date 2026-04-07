import type { ChapterSnapshot, Character } from './characterTypes';

describe('ChapterSnapshot type structure', () => {
  it('accepts a valid snapshot', () => {
    const snap: ChapterSnapshot = {
      chapter: 1,
      title: '少年宝玉',
      subtitle: '第1-20回',
      nebs: [],
      consts: [],
      surf: [],
    };
    expect(snap.chapter).toBe(1);
    expect(snap.title).toBe('少年宝玉');
  });

  it('Character has id, name, and at least one chapter', () => {
    const char: Character = {
      id: 'baoyue',
      name: '贾宝玉',
      source: '《红楼梦》',
      chapters: [
        { chapter: 1, title: '少年', subtitle: '第1回', nebs: [], consts: [], surf: [] },
      ],
    };
    expect(char.chapters).toHaveLength(1);
  });
});
