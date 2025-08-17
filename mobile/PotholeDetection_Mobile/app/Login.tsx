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

export default function Login() {
  const router = useRouter();
  const screenWidth = Dimensions.get("window").width;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }
    Alert.alert("Success", "Logged in!");
    router.push("/LandingPage");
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
            Login
          </Text>

          {/* Glassy Login Card */}
          <View
            style={{ width: screenWidth * 0.9 }}
            className="bg-white/10 rounded-2xl p-6 shadow-2xl border border-white/20 backdrop-blur-xl"
          >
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
              className="bg-white/20 text-white px-4 py-3 rounded-xl mb-6 border border-white/20"
            />

            {/* Login Button */}
            <TouchableOpacity
              className="py-4 rounded-xl shadow-lg"
              style={{ backgroundColor: "#FACC15" }}
              onPress={handleLogin}
            >
              <Text className="text-center text-black font-bold text-lg">
                Login
              </Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <Text className="text-gray-300 mt-6 text-sm text-center">
            Don’t have an account?{" "}
            <Text
              className="text-yellow-400 font-semibold"
              onPress={() => router.push("/Signup")}
            >
              Sign Up
            </Text>
          </Text>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
