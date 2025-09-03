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

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [popupVisible, setPopupVisible] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.8));

  const showPopup = (message: string) => {
    setPopupMessage(message);
    setPopupVisible(true);

    // Animate popup appearance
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

    // Auto close after 3 seconds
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

  const handleLogin = async () => {
    try {
      if (!email || !password) {
        showPopup("Please enter both email & password");
        return;
      }

      const response = await axios.get("http://192.168.137.1:5000/users");
      const users = response.data;

      const user = users.find(
        (u: any) => u.email === email && u.password === password
      );

      if (user) {
        showPopup(`Welcome ${user.name}`);
        setTimeout(() => {
          router.push("/LandingPage");
        }, 1500);
      } else {
        showPopup("Invalid email or password");
      }
    } catch (error) {
      console.error(error);
      showPopup("Unable to connect to the server");
    }
  };

  return (
    <View className="flex-1 bg-black justify-center items-center px-6">
      {/* Glassy Login Card */}
      <View className="w-full max-w-md bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-lg">
        <Text className="text-3xl font-bold text-white text-center mb-6">
          Login
        </Text>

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
          <Text className="text-black font-bold text-lg text-center">
            Login
          </Text>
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
