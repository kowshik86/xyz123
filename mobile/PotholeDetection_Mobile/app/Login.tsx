import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import axios from "axios";
import bcrypt from "bcryptjs";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Login() {
  const router = useRouter();
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (key: string, value: string) => {
    setFormData({ ...formData, [key]: value });
  };

  const validatePassword = (password: string) => {
    const regex = /^(?=.*[0-9]).{6,}$/;
    return regex.test(password);
  };

  // Signup handler
  const handleSignup = async () => {
    if (!validatePassword(formData.password)) {
      Alert.alert("Error", "Password must be at least 6 characters and include a number.");
      return;
    }

    try {
      const res = await axios.get(`http://localhost:5000/users?email=${formData.email}`);
      if (res.data.length > 0) {
        Alert.alert("Error", "Email already registered. Please login.");
        return;
      }

      const hashedPassword = await bcrypt.hash(formData.password, 10);
      await axios.post("http://localhost:5000/users", {
        ...formData,
        password: hashedPassword,
      });

      Alert.alert("Success", "Signup successful! You can now login.");
      setIsSignup(false);
    } catch (err) {
      Alert.alert("Error", "Error during signup.");
    }
  };

  // Login handler
  const handleLogin = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/users?email=${formData.email}`);
      if (res.data.length > 0) {
        const user = res.data[0];
        const isMatch = await bcrypt.compare(formData.password, user.password);

        if (isMatch) {
          await AsyncStorage.setItem("user", JSON.stringify(user));
          Alert.alert("Success", `Welcome back, ${user.name}!`);
          router.replace("/");
        } else {
          Alert.alert("Error", "Invalid email or password.");
        }
      } else {
        Alert.alert("Error", "Invalid email or password.");
      }
    } catch (err) {
      Alert.alert("Error", "Error during login.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{isSignup ? "Create your account" : "Welcome back"}</Text>
      <Text style={styles.subtitle}>
        {isSignup ? "Sign up to get started" : "Sign in to your account"}
      </Text>

      {isSignup && (
        <TextInput
          style={styles.input}
          placeholder="Full Name"
          value={formData.name}
          onChangeText={(text) => handleChange("name", text)}
        />
      )}

      <TextInput
        style={styles.input}
        placeholder="Email address"
        value={formData.email}
        onChangeText={(text) => handleChange("email", text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={formData.password}
        onChangeText={(text) => handleChange("password", text)}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={isSignup ? handleSignup : handleLogin}
      >
        <Text style={styles.buttonText}>{isSignup ? "Sign up" : "Sign in"}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setIsSignup(!isSignup)}>
        <Text style={styles.switchText}>
          {isSignup ? "Already have an account? Sign in" : "Don't have an account? Sign up"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111827",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#9CA3AF",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  button: {
    width: "100%",
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  switchText: {
    color: "#FACC15",
    marginTop: 10,
    fontSize: 14,
  },
});
