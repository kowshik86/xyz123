// components/ScreenWrapper.tsx
import React from "react";
import { View, StyleSheet } from "react-native";
import MovingRoad from "./MovingRoad";

export default function ScreenWrapper({ children }: { children: React.ReactNode }) {
  return (
    <View style={{ flex: 1 }}>
      <MovingRoad />
      <View style={StyleSheet.absoluteFill}>{children}</View>
    </View>
  );
}
