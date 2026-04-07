// src/components/DetailDrawer.tsx
//
// Unmount-timing decision:
// ─────────────────────────────────────────────────────────────────────────────
// The naive approach (`if (!element) return null`) unmounts the Animated.View
// immediately when `element` becomes null, cutting off the slide-out animation
// mid-flight before it reaches DRAWER_H.
//
// We use the "always-render" approach instead:
//   • The Animated.View is always mounted.
//   • Content is conditionally rendered from a `frozen` ref that holds the
//     last non-null element — so the drawer still shows valid text while it
//     slides down.
//   • When `element` is null the drawer is off-screen (translateY = DRAWER_H)
//     and pointer-events are disabled, so it is invisible and non-interactive.
// ─────────────────────────────────────────────────────────────────────────────

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import type { TappedElement } from '../utils/tapDetect';

const { height: SCREEN_H } = Dimensions.get('window');
const DRAWER_H = 220;

interface Props {
  element: TappedElement | null;
  onClose: () => void;
  onZoom: () => void;
}

const LAYER_BADGE_STYLE: Record<string, { bg: string; text: string }> = {
  '表层恒星': { bg: '#ffffff22', text: '#ffffff' },
  '中层星座': { bg: '#aaaaff22', text: '#aaaaff' },
  '底层星云': { bg: '#ff884422', text: '#ff8844' },
};

export function DetailDrawer({ element, onClose, onZoom }: Props) {
  const translateY = useSharedValue(DRAWER_H);

  // Keep the last non-null element so the content remains visible while the
  // drawer animates back down to off-screen.
  const frozen = useRef<TappedElement | null>(null);
  if (element !== null) {
    frozen.current = element;
  }

  useEffect(() => {
    translateY.value = element
      ? withSpring(0, { damping: 20, stiffness: 200 })
      : withTiming(DRAWER_H, { duration: 250 });
    // translateY is a SharedValue ref; it is stable and intentionally omitted
    // from the deps array — only `element` drives the animation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [element]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const displayed = frozen.current;

  const badge =
    displayed
      ? (LAYER_BADGE_STYLE[displayed.layer] ?? { bg: '#33333322', text: '#999999' })
      : { bg: '#33333322', text: '#999999' };

  const subtitle = displayed
    ? displayed.type === 'surface'
      ? displayed.description
      : displayed.type === 'constellation'
      ? `${displayed.group} · 中层灵魂探索`
      : '底层灵魂深处'
    : '';

  return (
    // pointerEvents="none" when off-screen so taps pass through to the canvas.
    <Animated.View
      style={[styles.drawer, animStyle]}
      pointerEvents={element ? 'auto' : 'none'}
    >
      <View style={styles.handle} />

      {displayed && (
        <>
          <View style={[styles.badge, { backgroundColor: badge.bg }]}>
            <Text style={[styles.badgeText, { color: badge.text }]}>
              {displayed.layer}
            </Text>
          </View>

          <Text style={[styles.title, { color: displayed.color }]}>
            {displayed.label}
          </Text>
          <Text style={styles.subtitle}>{subtitle}</Text>

          <View style={styles.actions}>
            <TouchableOpacity style={styles.btn} onPress={onZoom}>
              <Text style={styles.btnText}>展开探索</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, styles.btnGhost]}
              onPress={onClose}
            >
              <Text style={[styles.btnText, { color: '#778899' }]}>关闭</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  drawer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: DRAWER_H,
    backgroundColor: '#0d1520',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderColor: '#1e2e40',
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#334455',
    alignSelf: 'center',
    marginBottom: 16,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 99,
    marginBottom: 8,
  },
  badgeText: { fontSize: 11, fontWeight: '600' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#778899', lineHeight: 20 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 20 },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#1e3050',
    alignItems: 'center',
  },
  btnGhost: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#1e3050',
  },
  btnText: { color: '#aaccff', fontWeight: '600', fontSize: 14 },
});
