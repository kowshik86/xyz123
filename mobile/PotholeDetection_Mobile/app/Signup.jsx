import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import axios from "axios";
import { useRouter } from "expo-router";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSignup = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill all fields!");
      return;
    }

    try {
      const res = await axios.get(`http://192.168.137.1:5000/users?email=${email}`);
      
      if (res.data.length > 0) {
        Alert.alert("Error", "Email already exists!");
        return;
      }

      await axios.post("http://192.168.137.1:5000/users", {
        name,
        email,
        password,
      });

      Alert.alert("Success", "Account created successfully!");
      router.push("/LandingPage"); // Navigate to Home screen after signup
    } catch (error) {
      Alert.alert("Error", "Failed to register. Try again!");
    }
  };

  return (
    <View className="flex-1 bg-black justify-center items-center p-6">
      {/* Title */}
      <Text className="text-yellow-400 text-3xl font-bold mb-8">
        Create Account
      </Text>

      {/* Glassy Card */}
      <View className="w-full max-w-sm bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-lg">
        {/* Name Field */}
        <Text className="text-white text-lg mb-2">Full Name</Text>
        <TextInput
          placeholder="Enter your name"
          placeholderTextColor="#888"
          value={name}
          onChangeText={setName}
          className="w-full bg-white/20 text-white rounded-xl p-3 mb-4"
        />

        {/* Email Field */}
        <Text className="text-white text-lg mb-2">Email</Text>
        <TextInput
          placeholder="Enter your email"
          placeholderTextColor="#888"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          className="w-full bg-white/20 text-white rounded-xl p-3 mb-4"
        />

        {/* Password Field */}
        <Text className="text-white text-lg mb-2">Password</Text>
        <TextInput
          placeholder="Enter your password"
          placeholderTextColor="#888"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          className="w-full bg-white/20 text-white rounded-xl p-3 mb-6"
        />

        {/* Signup Button */}
        <TouchableOpacity
          onPress={handleSignup}
          className="w-full bg-yellow-400 py-3 rounded-xl active:opacity-80"
        >
          <Text className="text-black text-lg font-bold text-center">
            Sign Up
          </Text>
        </TouchableOpacity>

        {/* Already Have Account */}
        <TouchableOpacity onPress={() => router.push("/Login")}>
          <Text className="text-yellow-400 text-center mt-4">
            Already have an account? Login
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
