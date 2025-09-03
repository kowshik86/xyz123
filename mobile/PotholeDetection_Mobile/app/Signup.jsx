import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  Animated,
  Dimensions,
} from "react-native";
import axios from "axios";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const [popupVisible, setPopupVisible] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.8));

  const showPopup = (message) => {
    setPopupMessage(message);
    setPopupVisible(true);

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.8,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start(() => setPopupVisible(false));
    }, 3000);
  };

  const handleSignup = async () => {
    if (!name || !email || !password) {
      showPopup("Please fill all fields!");
      return;
    }

    try {
      const res = await axios.get(
        `http://192.168.137.1:5000/users?email=${email}`
      );

      if (res.data.length > 0) {
        showPopup("Email already exists!");
        return;
      }

      await axios.post("http://192.168.137.1:5000/users", {
        name,
        email,
        password,
      });

      showPopup("Account created successfully!");
      setTimeout(() => {
        router.push("/LandingPage");
      }, 1500);
    } catch (error) {
      showPopup("Failed to register. Try again!");
    }
  };

  return (
    <View className="flex-1 bg-black justify-center items-center p-6">
      <Text className="text-yellow-400 text-3xl font-bold mb-8">
        Create Account
      </Text>

      <View className="w-full max-w-sm bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-lg">
        <Text className="text-white text-lg mb-2">Full Name</Text>
        <TextInput
          placeholder="Enter your name"
          placeholderTextColor="#888"
          value={name}
          onChangeText={setName}
          className="w-full bg-white/20 text-white rounded-xl p-3 mb-4"
        />

        <Text className="text-white text-lg mb-2">Email</Text>
        <TextInput
          placeholder="Enter your email"
          placeholderTextColor="#888"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          className="w-full bg-white/20 text-white rounded-xl p-3 mb-4"
        />

        <Text className="text-white text-lg mb-2">Password</Text>
        <TextInput
          placeholder="Enter your password"
          placeholderTextColor="#888"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          className="w-full bg-white/20 text-white rounded-xl p-3 mb-6"
        />

        <TouchableOpacity
          onPress={handleSignup}
          className="w-full bg-yellow-400 py-3 rounded-xl active:opacity-80"
        >
          <Text className="text-black text-lg font-bold text-center">
            Sign Up
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/Login")}>
          <Text className="text-yellow-400 text-center mt-4">
            Already have an account? Login
          </Text>
        </TouchableOpacity>
      </View>

      {/* Big Custom Popup */}
      <Modal transparent visible={popupVisible} animationType="none">
        <View className="flex-1 justify-center items-center bg-black/50">
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
              width: width * 0.8,
            }}
            className="bg-black px-8 py-6 rounded-3xl border"
          >
            <Text
              className="text-yellow-400 text-2xl font-bold text-center"
              style={{
                borderColor: "#d4a017",
                borderWidth: 4,
                paddingHorizontal: 15,
                paddingVertical: 10,
                borderRadius: 18,
              }}
            >
              {popupMessage}
            </Text>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
}
