import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import type { ChapterSnapshot } from '../data/characterTypes';

interface Props {
  chapters: ChapterSnapshot[];
  currentIndex: number;
  characterName: string;
  onSelect: (index: number) => void;
}

export function ChapterSelector({ chapters, currentIndex, characterName, onSelect }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.characterName}>{characterName}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {chapters.map((ch, i) => {
          const active = i === currentIndex;
          return (
            <TouchableOpacity
              key={ch.chapter}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => onSelect(i)}
            >
              <Text style={[styles.chipTitle, active && styles.chipTitleActive]}>
                {ch.title}
              </Text>
              <Text style={styles.chipSub}>{ch.subtitle}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: 52,
    paddingBottom: 12,
    backgroundColor: '#010208cc',
    borderBottomWidth: 1,
    borderBottomColor: '#1e2e40',
  },
  characterName: {
    color: '#aaaacc',
    fontSize: 11,
    textAlign: 'center',
    letterSpacing: 2,
    marginBottom: 8,
    opacity: 0.7,
  },
  scroll: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#1a2535',
    borderWidth: 1,
    borderColor: '#2a3a50',
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: '#1e3a60',
    borderColor: '#4488cc',
  },
  chipTitle: {
    color: '#556677',
    fontSize: 12,
    fontWeight: '600',
  },
  chipTitleActive: {
    color: '#88bbff',
  },
  chipSub: {
    color: '#334455',
    fontSize: 9,
    marginTop: 2,
    opacity: 0.4,
  },
});
