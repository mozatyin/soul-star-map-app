// App.tsx
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SoulMapScreen } from './src/screens/SoulMapScreen';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SoulMapScreen />
    </GestureHandlerRootView>
  );
}
