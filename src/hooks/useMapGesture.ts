// src/hooks/useMapGesture.ts
import { useMemo, useCallback } from 'react';
import { useWindowDimensions } from 'react-native';
import { useSharedValue, withSpring, withTiming, runOnJS } from 'react-native-reanimated';
import { Gesture } from 'react-native-gesture-handler';
import { baseScale, mapToScreen, screenToMap } from '../utils/transform';

const SCALE_MIN = 0.5;
const SCALE_MAX = 8.0;

export function useMapGesture(onTap: (mx: number, my: number, currentScale: number) => void) {
  const { width: W, height: H } = useWindowDimensions();
  const bs = baseScale(W, H);

  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  // Saved values at gesture start
  const savedScale = useSharedValue(1);
  const savedTX = useSharedValue(0);
  const savedTY = useSharedValue(0);

  const composed = useMemo(() => {
    const panGesture = Gesture.Pan()
      .minPointers(1)
      .maxPointers(1)
      .onBegin(() => {
        'worklet';
        savedTX.value = translateX.value;
        savedTY.value = translateY.value;
      })
      .onUpdate((e) => {
        'worklet';
        translateX.value = savedTX.value + e.translationX;
        translateY.value = savedTY.value + e.translationY;
      });

    const pinchGesture = Gesture.Pinch()
      .onBegin(() => {
        'worklet';
        savedScale.value = scale.value;
      })
      .onUpdate((e) => {
        'worklet';
        const next = savedScale.value * e.scale;
        scale.value = Math.max(SCALE_MIN, Math.min(SCALE_MAX, next));
      });

    const tapGesture = Gesture.Tap()
      .onEnd((e) => {
        'worklet';
        const { mx, my } = screenToMap(e.x, e.y, 1, 0, 0, W, H, bs);
        runOnJS(onTap)(mx, my, scale.value);
      });

    return Gesture.Simultaneous(panGesture, pinchGesture, tapGesture);
  }, [onTap]); // eslint-disable-line react-hooks/exhaustive-deps — shared values are stable references

  /** Animate to center a map point (mx, my) at target scale */
  const zoomToPoint = useCallback((mx: number, my: number, targetScale = 3.5) => {
    const { sx, sy } = mapToScreen(mx, my, 1, 0, 0, W, H, bs);
    scale.value = withSpring(targetScale, { damping: 18, stiffness: 120 });
    translateX.value = withSpring(W / 2 - sx, { damping: 18, stiffness: 120 });
    translateY.value = withSpring(H / 2 - sy, { damping: 18, stiffness: 120 });
  }, []); // shared values are stable refs

  function resetView() {
    scale.value = withTiming(1, { duration: 400 });
    translateX.value = withTiming(0, { duration: 400 });
    translateY.value = withTiming(0, { duration: 400 });
  }

  return { composed, scale, translateX, translateY, bs, W, H, zoomToPoint, resetView };
}
