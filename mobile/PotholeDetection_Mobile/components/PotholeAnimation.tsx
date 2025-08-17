// components/PotholeAnimation.tsx
import React, { useEffect, useRef, useState } from "react";
import { View, Text, Animated, Dimensions, StyleSheet } from "react-native";

const { width, height } = Dimensions.get("window");

export default function PotholeAnimation() {
  const [animationStep, setAnimationStep] = useState(0);
  const carAnim = useRef(new Animated.Value(0)).current;
  const flashAnim = useRef(new Animated.Value(0)).current;
  const uploadAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationStep((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Car movement
  useEffect(() => {
    if (animationStep === 1) {
      Animated.timing(carAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      }).start(() => carAnim.setValue(0));
    }
  }, [animationStep]);

  // Camera flash
  useEffect(() => {
    if (animationStep === 2) {
      flashAnim.setValue(0);
      Animated.timing(flashAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  }, [animationStep]);

  // Upload progress
  useEffect(() => {
    if (animationStep === 3) {
      uploadAnim.setValue(0);
      Animated.timing(uploadAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: false,
      }).start();
    }
  }, [animationStep]);

  const carPosition = carAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [width * 0.25, width * 0.75],
  });

  const flashOpacity = flashAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.8],
  });

  const uploadWidth = uploadAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={styles.container}>
      {/* Road */}
      <View style={styles.road}>
        {/* Middle lane dashes */}
        <View style={styles.middleLane}>
          {[...Array(8)].map((_, i) => (
            <View key={i} style={styles.dash} />
          ))}
        </View>
      </View>

      {/* Pothole */}
      {animationStep >= 1 && (
        <View style={styles.pothole}>
          <View style={styles.potholeHole} />
          <View style={styles.potholeWater} />
        </View>
      )}

      {/* Car */}
      <Animated.View style={[styles.car, { transform: [{ translateX: carPosition }] }]}>
        <View style={styles.carBody} />
        <View style={styles.carWheels}>
          <View style={styles.wheel} />
          <View style={styles.wheel} />
        </View>
        <View style={styles.carRoof} />
      </Animated.View>

      {/* Camera flash */}
      {animationStep >= 2 && <Animated.View style={[styles.flash, { opacity: flashOpacity }]} />}

      {/* Upload animation */}
      {animationStep >= 3 && (
        <View style={styles.uploadContainer}>
          <Text style={styles.uploadText}>Uploading...</Text>
          <View style={styles.uploadBarBackground}>
            <Animated.View style={[styles.uploadBarFill, { width: uploadWidth }]} />
          </View>
        </View>
      )}

      {/* Success notification */}
      {animationStep === 0 && (
        <View style={styles.success}>
          <Text style={styles.successText}>✓ Report submitted!</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width,
    height: height * 0.5,
    backgroundColor: "#87CEEB",
    overflow: "hidden",
    borderRadius: 16,
    marginVertical: 10,
  },
  road: {
    position: "absolute",
    bottom: 0,
    height: 120,
    width: "100%",
    backgroundColor: "#444",
    alignItems: "center",
  },
  middleLane: {
    position: "absolute",
    top: "50%",
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  dash: {
    width: 10,
    height: 4,
    backgroundColor: "white",
    borderRadius: 2,
  },
  pothole: {
    position: "absolute",
    bottom: 40,
    left: width / 2 - 25,
    width: 50,
    height: 25,
    borderRadius: 25,
    backgroundColor: "#333",
    alignItems: "center",
    justifyContent: "center",
  },
  potholeHole: {
    width: 50,
    height: 25,
    borderRadius: 25,
    backgroundColor: "#333",
  },
  potholeWater: {
    position: "absolute",
    width: 40,
    height: 12,
    borderRadius: 12,
    backgroundColor: "#1E40AF",
    opacity: 0.6,
  },
  car: {
    position: "absolute",
    bottom: 60,
    width: 50,
    height: 25,
  },
  carBody: {
    width: "100%",
    height: "60%",
    backgroundColor: "#1E40AF",
    borderRadius: 6,
  },
  carRoof: {
    position: "absolute",
    top: -6,
    left: 8,
    width: 34,
    height: 12,
    backgroundColor: "#60A5FA",
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  carWheels: {
    position: "absolute",
    bottom: -6,
    left: 0,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  wheel: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "black",
  },
  flash: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#fff",
  },
  uploadContainer: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 120,
    padding: 8,
    backgroundColor: "#fff",
    borderRadius: 8,
  },
  uploadText: {
    fontSize: 12,
    marginBottom: 4,
  },
  uploadBarBackground: {
    width: "100%",
    height: 6,
    backgroundColor: "#e0e0e0",
    borderRadius: 3,
    overflow: "hidden",
  },
  uploadBarFill: {
    height: "100%",
    backgroundColor: "#FACC15",
  },
  success: {
    position: "absolute",
    top: 10,
    left: 10,
    padding: 8,
    backgroundColor: "#22C55E",
    borderRadius: 8,
  },
  successText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
});
