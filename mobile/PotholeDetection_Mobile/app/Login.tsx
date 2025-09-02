import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import axios from "axios";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      if (!email || !password) {
        Alert.alert("Error", "Please enter both email and password");
        return;
      }
      const response = await axios.get("http://192.168.137.1:5000/users");
      const users = response.data;
      const user = users.find(
        (u: any) => u.email === email && u.password === password
      );
      if (user) {
        Alert.alert("Login Successful ✅", `Welcome ${user.name}`);
        router.push("/LandingPage"); // Navigate to Home screen after login
      } else {
        Alert.alert("Login Failed ❌", "Invalid email or password");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Unable to connect to the server");
    }
  };
  return (
    <View className="flex-1 bg-black justify-center items-center px-6">
      {/* Glassy Card */}
      <View className="w-full max-w-md bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-lg">
        <Text className="text-3xl font-bold text-white text-center mb-6">
Login</Text>
        {/* Email Input */}
        <TextInput
          placeholder="Enter Email"
          placeholderTextColor="#ccc"
          className="bg-white/20 text-white rounded-xl px-4 py-3 mb-4 border border-white/30"
          value={email}
          onChangeText={setEmail}
        />
        {/* Password Input */}
        <TextInput
          placeholder="Enter Password"
          placeholderTextColor="#ccc"
          className="bg-white/20 text-white rounded-xl px-4 py-3 mb-6 border border-white/30"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        {/* Login Button */}
        <TouchableOpacity
          onPress={handleLogin}
          className="bg-yellow-500 py-3 rounded-xl shadow-md active:scale-95"
        >
          <Text className="text-black font-bold text-lg text-center">Login</Text>
        </TouchableOpacity>
        {/* Sign Up Link */}
        <TouchableOpacity
          onPress={() => router.push("/Signup")}
          className="mt-4"
        >
          <Text className="text-yellow-400 text-center">
            Don’t have an account? Sign Up
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
