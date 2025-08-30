import axios from "axios";
import React, { useState, ChangeEvent, FormEvent } from "react";
import { useRouter } from "expo-router";
import bcrypt from "bcryptjs";

interface FormData {
  name: string;
  email: string;
  password: string;
}

const Login: React.FC = () => {
  const router = useRouter();
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validatePassword = (password: string) => {
    const regex = /^(?=.*[0-9]).{6,}$/;
    return regex.test(password);
  };

  // Signup handler
  const handleSignup = async (e: FormEvent) => {
    e.preventDefault();

    if (!validatePassword(formData.password)) {
      setMessage("Password must be at least 6 characters and include a number.");
      return;
    }

    try {
      // check if email already exists
      const res = await axios.get(
        `http://localhost:5000/users?email=${formData.email}`
      );
      if (res.data.length > 0) {
        setMessage("Email already registered. Please login.");
        return;
      }

      // hash the password before saving
      const hashedPassword = await bcrypt.hash(formData.password, 10);

      // save user with hashed password
      await axios.post("http://localhost:5000/users", {
        ...formData,
        password: hashedPassword,
      });

      setMessage("Signup successful! You can now login.");
      setIsSignup(false);
    } catch (err) {
      setMessage("Error during signup.");
    }
  };

  // Login handler
  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.get(
        `http://localhost:5000/users?email=${formData.email}`
      );

      if (res.data.length > 0) {
        const user = res.data[0];

        // compare entered password with stored hashed password
        const isMatch = await bcrypt.compare(formData.password, user.password);

        if (isMatch) {
          setMessage(`Welcome back, ${user.name}!`);
          localStorage.setItem("user", JSON.stringify(user));
          setTimeout(() => {
            router.replace("/");
          }, 1000);
        } else {
          setMessage("Invalid email or password.");
        }
      } else {
        setMessage("Invalid email or password.");
      }
    } catch (err) {
      setMessage("Error during login.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
        <div>
          <h2 className="mt-4 text-center text-3xl font-extrabold text-gray-900">
            {isSignup ? "Create your account" : "Welcome back"}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {isSignup ? "Sign up to get started" : "Sign in to your account"}
          </p>
        </div>

        <form
          className="mt-8 space-y-6"
          onSubmit={isSignup ? handleSignup : handleLogin}
        >
          <div className="rounded-md space-y-4">
            {isSignup && (
              <div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="appearance-none relative block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Full Name"
                  onChange={handleChange}
                />
              </div>
            )}

            <div>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Email address"
                onChange={handleChange}
              />
            </div>

            <div>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Password"
                onChange={handleChange}
              />
            </div>
          </div>

          {message && (
            <div
              className={`text-sm text-center p-2 rounded ${
                message.includes("successful") || message.includes("Welcome")
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {message}
            </div>
          )}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              {isSignup ? "Sign up" : "Sign in"}
            </button>
          </div>
        </form>

        <div className="text-sm text-center">
          <p className="text-gray-600">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              onClick={() => setIsSignup(!isSignup)}
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              {isSignup ? "Sign in" : "Sign up"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

