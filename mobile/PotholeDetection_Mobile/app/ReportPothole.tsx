  import React from "react";
  import { View, Text, TextInput, TouchableOpacity, ScrollView, Dimensions, KeyboardAvoidingView, Platform } from "react-native";
  import { MapPin, Camera } from "phosphor-react-native";
  import { LinearGradient } from "expo-linear-gradient";

  export default function ReportPothole() {
    const screenWidth = Dimensions.get("window").width;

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
            contentContainerStyle={{ flexGrow: 1, justifyContent: "center", alignItems: "center", paddingVertical: 20 }}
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
                <Text className="text-black font-bold text-lg ml-2">Upload Photo</Text>
              </TouchableOpacity>
      
              {/* Submit Button */}
            <LinearGradient
    colors={["#3B82F6", "#2563EB"]} // blue-500 to blue-600
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 0 }}
    className=" shadow-lg"
  >
    <TouchableOpacity className="py-4 rounded-xl " >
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
