import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function Signup() {
  const router = useRouter();
  const screenWidth = Dimensions.get("window").width;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }
    Alert.alert("Success", "Account created!");
    router.push("/Login");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <LinearGradient
        colors={["#111827", "#1F2937", "#000000"]}
        className="flex-1 justify-center items-center px-4"
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Title */}
          <Text className="text-3xl font-bold text-white mb-8 text-center">
            Sign Up
          </Text>

          {/* Signup Card */}
          <View
            style={{ width: screenWidth * 0.9 }}
            className="bg-white/10 rounded-2xl p-6 shadow-2xl border border-white/20 backdrop-blur-xl"
          >
            {/* Name */}
            <Text className="text-white mb-2 text-sm font-medium">Name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              placeholderTextColor="#d1d5db"
              className="bg-white/20 text-white px-4 py-3 rounded-xl mb-4 border border-white/20"
            />

            {/* Email */}
            <Text className="text-white mb-2 text-sm font-medium">Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              placeholderTextColor="#d1d5db"
              className="bg-white/20 text-white px-4 py-3 rounded-xl mb-4 border border-white/20"
            />

            {/* Password */}
            <Text className="text-white mb-2 text-sm font-medium">Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              placeholderTextColor="#d1d5db"
              secureTextEntry
              className="bg-white/20 text-white px-4 py-3 rounded-xl mb-4 border border-white/20"
            />

            {/* Confirm Password */}
            <Text className="text-white mb-2 text-sm font-medium">
              Confirm Password
            </Text>
            <TextInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm your password"
              placeholderTextColor="#d1d5db"
              secureTextEntry
              className="bg-white/20 text-white px-4 py-3 rounded-xl mb-6 border border-white/20"
            />

            {/* Signup Button */}
            <TouchableOpacity
              className="py-4 rounded-xl shadow-lg"
              style={{ backgroundColor: "#FACC15" }}
              onPress={handleSignup}
            >
              <Text className="text-center text-black font-bold text-lg">
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <Text className="text-gray-300 mt-6 text-sm text-center">
            Already have an account?{" "}
            <Text
              className="text-yellow-400 font-semibold"
              onPress={() => router.push("/Login")}
            >
              Login
            </Text>
          </Text>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
