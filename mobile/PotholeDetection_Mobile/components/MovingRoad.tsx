import React, { useEffect, useRef, useState } from "react";
import { View, Animated, Dimensions, StyleSheet } from "react-native";

const { width, height } = Dimensions.get("window");

export default function MovingRoad() {
  const scrollAnim = useRef(new Animated.Value(0)).current;
  const [potholes, setPotholes] = useState(
    Array.from({ length: 6 }).map(() => ({
      top: Math.random() * height,
      left: width * 0.2 + Math.random() * (width * 0.6),
      size: 20 + Math.random() * 15,
    }))
  );

  // Animate the dashed line
  useEffect(() => {
    Animated.loop(
      Animated.timing(scrollAnim, {
        toValue: 1,
        duration: 2000, // slower and synchronized
        useNativeDriver: true,
      })
    ).start();
  }, []);

  // Move potholes
  useEffect(() => {
    const interval = setInterval(() => {
      setPotholes((prev) =>
        prev.map((p) => {
          let newTop = p.top + 2; // slower, matches dash speed
          if (newTop > height) {
            newTop = -p.size;
            return {
              ...p,
              top: newTop,
              left: width * 0.2 + Math.random() * (width * 0.6),
              size: 20 + Math.random() * 15,
            };
          }
          return { ...p, top: newTop };
        })
      );
    }, 1000 / 60); // 60fps
    return () => clearInterval(interval);
  }, []);

  const translateY = scrollAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 20], // smaller step for dashes
  });

  const dashes = Array.from({ length: 20 });

  return (
    <View style={styles.container}>
      {/* Road background */}
      <View style={styles.roadBackground} />

      {/* Side lines */}
      <View style={styles.sideLineLeft} />
      <View style={styles.sideLineRight} />

      {/* Middle dashed lane */}
      <Animated.View style={[styles.middleLane, { transform: [{ translateY }] }]}>
        {dashes.map((_, i) => (
          <View key={i} style={styles.dash} />
        ))}
      </Animated.View>

      {/* Potholes */}
      {potholes.map((p, index) => (
        <View
          key={index}
          style={{
            position: "absolute",
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size / 2,
            backgroundColor: "#222",
            borderRadius: p.size / 4,
          }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  roadBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#444",
  },
  sideLineLeft: {
    position: "absolute",
    left: width * 0.15,
    top: 0,
    width: 4,
    height: "100%",
    backgroundColor: "white",
  },
  sideLineRight: {
    position: "absolute",
    right: width * 0.15,
    top: 0,
    width: 4,
    height: "100%",
    backgroundColor: "white",
  },
  middleLane: {
    position: "absolute",
    top: 0,
    width: 4,
    alignItems: "center",
  },
  dash: {
    width: 4,
    height: 20,
    backgroundColor: "white",
    marginVertical: 10,
    borderRadius: 2,
  },
});
