// app/index.tsx
import React from "react";
import LandingPage from "./LandingPage"; // make sure the path is correct
import './globals.css';
import MovingRoad from "../components/MovingRoad";
import { View } from "react-native";
export default function Index() {
  return (
    <View style={{ flex: 1 }}>
      <LandingPage />
      
      </View>
  );
}
