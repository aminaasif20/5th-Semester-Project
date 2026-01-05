import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useActivity } from "../../context/ActivityContext";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { RxCross2 } from "react-icons/rx";

function Login({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { login } = useAuth();
  const { addActivity } = useActivity();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    // At least 8 characters, one letter and one number
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    return passwordRegex.test(password);
  };

  const validateName = (name) => {
    // At least 3 characters, only letters and spaces
    const nameRegex = /^[a-zA-Z\s]{3,}$/;
    return nameRegex.test(name);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (isLogin) {
      if (!formData.email || !formData.password) {
        setError("Email and password are required");
        return;
      }
      if (!validateEmail(formData.email)) {
        setError("Please enter a valid email");
        return;
      }

      const result = await login(formData.email, formData.password);
      if (result.success) {
        setSuccess("Login successful!");
        addActivity({
          type: "LOGIN",
          email: formData.email,
          name: formData.email.split("@")[0],
          status: "success",
          action: "User logged in",
        });
        setTimeout(() => {
          onClose();
          setFormData({ name: "", email: "", password: "", confirmPassword: "" });
        }, 500);
      } else {
        setError(result.message);
      }
    } else {
      if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
        setError("All fields are required");
        return;
      }
      if (!validateName(formData.name)) {
        setError("Name must be at least 3 characters and contain only letters");
        return;
      }
      if (!validateEmail(formData.email)) {
        setError("Please enter a valid email");
        return;
      }
      if (!validatePassword(formData.password)) {
        setError("Password must be at least 8 characters and contain both letters and numbers");
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match");
        return;
      }

      const result = await signup(formData.name, formData.email, formData.password);
      if (result.success) {
        setSuccess("Account created successfully!");
        addActivity({
          type: "SIGNUP",
          email: formData.email,
          name: formData.name,
          status: "success",
          action: "New account created",
        });
        setTimeout(() => {
          onClose();
          setFormData({ name: "", email: "", password: "", confirmPassword: "" });
        }, 500);
      } else {
        setError(result.message);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 20 }}
        className="bg-white rounded-lg shadow-2xl max-w-md w-full p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition"
        >
          <RxCross2 size={24} className="text-gray-600" />
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 libertinus-mono-regular">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            {isLogin ? "Login to your account" : "Join NatureNest today"}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name Field (Sign Up Only) */}
          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-amber-800 transition"
              />
            </div>
          )}

          {/* Email Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-amber-800 transition"
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-amber-800 transition"
            />
          </div>

          {/* Confirm Password Field (Sign Up Only) */}
          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-amber-800 transition"
              />
            </div>
          )}

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 border-l-4 border-red-500 p-4 rounded"
            >
              <p className="text-red-700 text-sm">{error}</p>
            </motion.div>
          )}

          {/* Success Message */}
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-50 border-l-4 border-green-500 p-4 rounded"
            >
              <p className="text-green-700 text-sm">{success}</p>
            </motion.div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-amber-800 hover:bg-amber-900 text-white font-semibold py-3 rounded-lg transition duration-200 mt-6"
          >
            {isLogin ? "Login" : "Create Account"}
          </button>
        </form>

        {/* Toggle Form */}
        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
                setSuccess("");
                setFormData({ name: "", email: "", password: "", confirmPassword: "" });
              }}
              className="text-amber-800 hover:text-amber-900 font-semibold transition"
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Login;
