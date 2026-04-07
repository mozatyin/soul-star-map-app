// src/components/LayerLegend.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const LAYERS = [
  { label: '表层恒星', desc: '当下正在经历的5件事', color: '#ffffff', dot: 12 },
  { label: '中层星座', desc: '8个灵魂维度 · 44颗特质星', color: '#aaaaff', dot: 8 },
  { label: '底层星云', desc: '5团深层价值星云', color: '#ff8844', dot: 5 },
];

export function LayerLegend() {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return (
      <TouchableOpacity style={styles.toggleBtn} onPress={() => setVisible(true)}>
        <Text style={styles.toggleText}>◎</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      {LAYERS.map((l) => (
        <View key={l.label} style={styles.row}>
          <View
            style={[
              styles.dot,
              { width: l.dot, height: l.dot, borderRadius: l.dot / 2, backgroundColor: l.color },
            ]}
          />
          <View>
            <Text style={[styles.layerLabel, { color: l.color }]}>{l.label}</Text>
            <Text style={styles.layerDesc}>{l.desc}</Text>
          </View>
        </View>
      ))}
      <TouchableOpacity onPress={() => setVisible(false)} style={styles.closeBtn}>
        <Text style={styles.closeText}>收起</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 52,
    right: 16,
    backgroundColor: '#0d1520ee',
    borderRadius: 14,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: '#1e2e40',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dot: {},
  layerLabel: { fontSize: 12, fontWeight: '700' },
  layerDesc: { fontSize: 10, color: '#556677' },
  closeBtn: { alignSelf: 'flex-end', marginTop: 4 },
  closeText: { color: '#556677', fontSize: 11 },
  toggleBtn: { position: 'absolute', top: 52, right: 16, padding: 8 },
  toggleText: { color: '#556677', fontSize: 18 },
});
