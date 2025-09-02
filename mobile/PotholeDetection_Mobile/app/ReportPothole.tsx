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
  Image,
} from "react-native";
import { MapPin, Camera } from "phosphor-react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as Location from "expo-location";
import * as ImagePicker from "expo-image-picker";
import axios from "axios";

export default function ReportPothole() {
  const screenWidth = Dimensions.get("window").width;

  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<string | null>(null);

  const API_URL = "http://192.168.137.1:5000/reports";

  // Fetch GPS location and convert to address
  const getLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission Denied", "Location permission is required.");
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = loc.coords;

      let address = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      if (address.length > 0) {
        const place = address[0];
        const fullAddress = `${place.name ? place.name + ", " : ""}${
          place.street ? place.street + ", " : ""
        }${place.city ? place.city + ", " : ""}${
          place.region ? place.region + ", " : ""
        }${place.postalCode ? place.postalCode + ", " : ""}${place.country}`;

        setLocation(fullAddress);
      } else {
        setLocation(`${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);
      }
    } catch (error) {
      Alert.alert("Error", "Could not fetch location.");
    }
  };

  // Open camera or gallery
  const handleImagePicker = async () => {
    Alert.alert("Upload Photo", "Choose an option", [
      {
        text: "Take Photo",
        onPress: async () => {
          const cameraPerm = await ImagePicker.requestCameraPermissionsAsync();
          if (!cameraPerm.granted) {
            Alert.alert("Permission Denied", "Camera access is required.");
            return;
          }

          const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 0.7,
          });

          if (!result.canceled) {
            setImage(result.assets[0].uri);
          }
        },
      },
      {
        text: "Choose from Gallery",
        onPress: async () => {
          const galleryPerm =
            await ImagePicker.requestMediaLibraryPermissionsAsync();
          if (!galleryPerm.granted) {
            Alert.alert("Permission Denied", "Gallery access is required.");
            return;
          }

          const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 0.7,
          });

          if (!result.canceled) {
            setImage(result.assets[0].uri);
          }
        },
      },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  // Submit report to JSON server
  const handleSubmit = async () => {
    if (!location || !description || !image) {
      Alert.alert("Error", "Please fill all fields and upload a photo!");
      return;
    }

    try {
      const newReport = {
        location,
        description,
        image,
        createdAt: new Date().toISOString(),
      };

      await axios.post(API_URL, newReport);

      Alert.alert("✅ Success", "Pothole reported successfully!");
      setLocation("");
      setDescription("");
      setImage(null);
    } catch (error) {
      console.error(error);
      Alert.alert("❌ Error", "Could not submit the report.");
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
          <Text className="text-4xl font-extrabold text-yellow-400 text-center mb-8">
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
                onFocus={getLocation}
                onChangeText={setLocation}
              />
            </View>

            {/* Description Input */}
            <TextInput
              placeholder="Describe the pothole..."
              placeholderTextColor="#d1d5db"
              multiline
              numberOfLines={4}
              className="bg-white/20 text-white px-4 py-3 rounded-xl mb-4"
              value={description}
              onChangeText={setDescription}
            />

            {/* Upload Photo */}
            <TouchableOpacity
              onPress={handleImagePicker}
              className="flex-row items-center justify-center bg-blue-600 rounded-xl py-4 mb-4 shadow-md"
            >
              <Camera size={22} color="black" />
              <Text className="text-black font-bold text-lg ml-2">
                {image ? "Change Photo" : "Upload Photo"}
              </Text>
            </TouchableOpacity>

            {/* Show Preview */}
            {image && (
              <Image
                source={{ uri: image }}
                style={{
                  width: "100%",
                  height: 200,
                  borderRadius: 12,
                  marginBottom: 16,
                }}
              />
            )}

            {/* Submit Button */}
            <LinearGradient
              colors={["#facc15", "#eab308"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              className="rounded-xl shadow-lg"
            >
              <TouchableOpacity onPress={handleSubmit} className="py-4 rounded-xl">
                <Text className="text-black text-center font-extrabold text-lg">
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
