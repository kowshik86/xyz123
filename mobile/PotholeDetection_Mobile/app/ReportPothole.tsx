import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { MapPin, Camera } from "phosphor-react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as Location from "expo-location";

export default function ReportPothole() {
  const screenWidth = Dimensions.get("window").width;
  const [location, setLocation] = useState("");

  // Function to fetch GPS location and convert to address
  const getLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission Denied",
          "Location permission is required to fetch GPS coordinates."
        );
        return;
      }

      // Get GPS coordinates
      let loc = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = loc.coords;

      // Convert to human-readable address
      let address = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      if (address.length > 0) {
        const place = address[0];
        // Build readable address string
        const fullAddress = `${place.name ? place.name + ", " : ""}${
          place.street ? place.street + ", " : ""
        }${place.city ? place.city + ", " : ""}${
          place.region ? place.region + ", " : ""
        }${place.postalCode ? place.postalCode + ", " : ""}${place.country}`;

        setLocation(fullAddress);
      } else {
        // fallback to lat/long if address fails
        setLocation(`${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);
      }
    } catch (error) {
      Alert.alert("Error", "Could not fetch location.");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <LinearGradient
        colors={["#111827", "#1F2937", "#000000"]}
        style={{ flex: 1, paddingHorizontal: 16 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            alignItems: "center",
            paddingVertical: 20,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Title */}
          <Text className="text-4xl font-extrabold text-white text-center mb-8">
            Report a Pothole
          </Text>

          {/* Glassmorphic Card */}
          <View
            style={{ width: screenWidth * 0.9 }}
            className="bg-white/10 rounded-2xl p-6 shadow-lg backdrop-blur-md"
          >
            {/* Location Input */}
            <View className="flex-row items-center bg-white/20 rounded-xl px-4 mb-4">
              <MapPin size={22} color="white" />
              <TextInput
                placeholder="Enter Location"
                placeholderTextColor="#d1d5db"
                className="flex-1 px-3 py-3 text-white"
                value={location}
                onFocus={getLocation} // fetch GPS + address when user taps
                onChangeText={setLocation} // allow manual edits too
              />
            </View>

            {/* Description Input */}
            <TextInput
              placeholder="Describe the pothole..."
              placeholderTextColor="#d1d5db"
              multiline
              numberOfLines={4}
              className="bg-white/20 text-white px-4 py-3 rounded-xl mb-4"
            />

            {/* Upload/Camera Button */}
            <TouchableOpacity className="flex-row items-center justify-center bg-yellow-400 rounded-xl py-4 mb-6 shadow-md">
              <Camera size={22} color="white" />
              <Text className="text-black font-bold text-lg ml-2">
                Upload Photo
              </Text>
            </TouchableOpacity>

            {/* Submit Button */}
            <LinearGradient
              colors={["#3B82F6", "#2563EB"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              className=" shadow-lg"
            >
              <TouchableOpacity className="py-4 rounded-xl">
                <Text className="text-white text-center font-bold text-lg">
                  Submit Report
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>

          {/* Footer */}
          <Text className="text-gray-400 text-center mt-6 text-sm">
            Your report helps make roads safer 🚧
          </Text>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}



// CAMERA 1
// USER PAGE 2 
// ADMIN PAGE 2 
// MAP PAGE 1

