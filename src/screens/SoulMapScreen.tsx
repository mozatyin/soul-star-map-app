// src/screens/SoulMapScreen.tsx
import React, { useCallback, useMemo, useState } from 'react';
import { View, useWindowDimensions, StatusBar } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useAnimatedReaction,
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
import { findTappedElement } from '../utils/tapDetect';
import type { TappedElement } from '../utils/tapDetect';

const SURF_LABELS = ['职业转型', '新关系', '搬家计划', '健康习惯', '创意项目'];

export function SoulMapScreen() {
  const { width: W, height: H } = useWindowDimensions();
  const [selected, setSelected] = useState<TappedElement | null>(null);
  const [selectedSurfIdx, setSelectedSurfIdx] = useState<number | undefined>(undefined);

  // Bridge SharedValue scale → React state for constellation label threshold.
  // Uses useAnimatedReaction to observe the worklet-side value and call runOnJS
  // at 60fps; the label threshold (>1.2) only needs coarse JS-side granularity.
  const [uiScale, setUiScale] = useState(1);

  // Font for Skia text labels — matchFont uses the system font manager synchronously,
  // avoiding the useFont(null) trap (null typeface → null font, labels suppressed).
  const font = useMemo(() => matchFont({ fontSize: 11 }), []);

  const handleTap = useCallback((mx: number, my: number, currentScale: number) => {
    const el = findTappedElement(mx, my, currentScale);
    setSelected(el);
    if (el?.type === 'surface') {
      const idx = SURF_LABELS.indexOf(el.label);
      setSelectedSurfIdx(idx >= 0 ? idx : undefined);
    } else {
      setSelectedSurfIdx(undefined);
    }
  }, []);

  const { composed, scale, translateX, translateY, bs, zoomToPoint } =
    useMapGesture(handleTap);

  // Sync worklet-side scale to JS state for layer label threshold
  useAnimatedReaction(
    () => scale.value,
    (val, prev) => {
      'worklet';
      // Only update React state when the 1.2 threshold is crossed (reduces JS-thread updates)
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

  // Architecture B: the parent Animated.View applies zoom/pan transform to the
  // entire Canvas container. All layers render at scale=1 in map coordinates.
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
        {/* Array style syntax required — spreading Animated style object is unsafe */}
        <Animated.View style={[{ width: W, height: H }, animStyle]}>
          <Canvas style={{ width: W, height: H }}>
            <StarField W={W} H={H} bs={bs} />
            <NebulaLayer W={W} H={H} bs={bs} />
            <ConstellationLayer W={W} H={H} bs={bs} scale={uiScale} font={font} />
            <SurfaceStarLayer
              W={W}
              H={H}
              bs={bs}
              scale={uiScale}
              font={font}
              selectedIndex={selectedSurfIdx}
            />
          </Canvas>
        </Animated.View>
      </GestureDetector>

      <DetailDrawer element={selected} onClose={handleClose} onZoom={handleZoom} />
      <LayerLegend />
    </View>
  );
}
