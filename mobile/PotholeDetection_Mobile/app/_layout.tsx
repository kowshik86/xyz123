// app/_layout.tsx
import React from "react";
import { View, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import MovingRoad from "../components/MovingRoad"; 

export default function Layout() {
  return (
    <View style={{ flex: 1 }}>
      {/* Moving road background */}
      <View style={StyleSheet.absoluteFill}>
        <MovingRoad />
      </View>

      {/* Stack screens overlayed on top */}
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="LandingPage" options={{ title: "Landing" }} />
        <Stack.Screen name="ReportPothole" options={{ title: "Report Pothole" }} />
        <Stack.Screen name="MapPage" options={{ title: "Map" }} />
        <Stack.Screen name="StatsPage" options={{ title: "Stats" }} />
        <Stack.Screen name="ProfilePage" options={{ title: "Profile" }} />
        <Stack.Screen name="Login" options={{ title: "Login" }} />
        <Stack.Screen name="Signup" options={{ title: "Signup" }} />
      </Stack>
    </View>
  );
}
