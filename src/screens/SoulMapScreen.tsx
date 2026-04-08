// src/screens/SoulMapScreen.tsx
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, useWindowDimensions, StatusBar } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useAnimatedReaction,
  useSharedValue,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Canvas, matchFont } from '@shopify/react-native-skia';

import { useMapGesture } from '../hooks/useMapGesture';
import { StarField } from '../components/StarField';
import { NebulaLayer } from '../components/NebulaLayer';
import { ConstellationLayer } from '../components/ConstellationLayer';
import { SurfaceStarLayer } from '../components/SurfaceStarLayer';
import { DetailDrawer } from '../components/DetailDrawer';
import { LayerLegend } from '../components/LayerLegend';
import { ChapterSelector } from '../components/ChapterSelector';
import { findTappedElement } from '../utils/tapDetect';
import type { TappedElement } from '../utils/tapDetect';
import { useCharacterTimeline } from '../hooks/useCharacterTimeline';
import { BAOYUE } from '../data/characters/baoyue';
import type { SurfaceStar } from '../data/types';

export function SoulMapScreen() {
  const { width: W, height: H } = useWindowDimensions();
  const [selected, setSelected] = useState<TappedElement | null>(null);
  const [selectedSurfIdx, setSelectedSurfIdx] = useState<number | undefined>(undefined);
  const [uiScale, setUiScale] = useState(1);

  const font = useMemo(() => {
    try { return matchFont({ fontSize: 11 }); } catch { return null; }
  }, []);

  // Character timeline
  const timeline = useCharacterTimeline(BAOYUE);

  // Stable ref to current chapter's surf data — lets handleTap stay stable while
  // still reading the latest data without being recreated every chapter change.
  const currentSurfRef = useRef<SurfaceStar[]>(timeline.snapshot.surf);
  useEffect(() => {
    currentSurfRef.current = timeline.snapshot.surf;
  }, [timeline.snapshot.surf]);

  // Fade animation between chapters
  const canvasOpacity = useSharedValue(1);

  const canvasAnimStyle = useAnimatedStyle(() => ({
    opacity: canvasOpacity.value,
  }));

  const handleChapterSelect = useCallback((index: number) => {
    // Fade out → switch chapter → fade in
    canvasOpacity.value = withTiming(0, { duration: 200 }, () => {
      'worklet';
      runOnJS(timeline.goToChapter)(index);
      canvasOpacity.value = withTiming(1, { duration: 400 });
    });
  }, [timeline.goToChapter, canvasOpacity]);

  const handleTap = useCallback((mx: number, my: number, currentScale: number) => {
    const el = findTappedElement(mx, my, currentScale, currentSurfRef.current);
    setSelected(el);
    if (el?.type === 'surface') {
      const idx = currentSurfRef.current.findIndex(s => s.label === el.label);
      setSelectedSurfIdx(idx >= 0 ? idx : undefined);
    } else {
      setSelectedSurfIdx(undefined);
    }
  }, []);

  const { composed, scale, translateX, translateY, bs, zoomToPoint } =
    useMapGesture(handleTap);

  useAnimatedReaction(
    () => scale.value,
    (val, prev) => {
      'worklet';
      if (prev === null || (val > 1.2) !== (prev > 1.2)) {
        runOnJS(setUiScale)(val);
      }
    },
    [scale],
  );

  const handleZoom = useCallback(() => {
    if (selected) zoomToPoint(selected.x, selected.y);
  }, [selected, zoomToPoint]);

  const handleClose = useCallback(() => {
    setSelected(null);
    setSelectedSurfIdx(undefined);
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return (
    <View style={{ flex: 1, backgroundColor: '#010208' }}>
      <StatusBar hidden />
      <GestureDetector gesture={composed}>
        {/* Array style: zoom/pan transform + canvas fade opacity, both as Animated */}
        <Animated.View style={[{ width: W, height: H }, animStyle, canvasAnimStyle]}>
          <Canvas style={{ width: W, height: H }}>
            <StarField W={W} H={H} bs={bs} />
            <NebulaLayer W={W} H={H} bs={bs} nebs={timeline.snapshot.nebs} />
            <ConstellationLayer
              W={W} H={H} bs={bs} scale={uiScale} font={font}
              consts={timeline.snapshot.consts}
            />
            <SurfaceStarLayer
              W={W} H={H} bs={bs} font={font}
              selectedIndex={selectedSurfIdx}
              surf={timeline.snapshot.surf}
            />
          </Canvas>
        </Animated.View>
      </GestureDetector>

      <DetailDrawer element={selected} onClose={handleClose} onZoom={handleZoom} />
      <LayerLegend />
      <ChapterSelector
        chapters={BAOYUE.chapters}
        currentIndex={timeline.chapterIndex}
        characterName={BAOYUE.name + ' · ' + BAOYUE.source}
        onSelect={handleChapterSelect}
      />
    </View>
  );
}
