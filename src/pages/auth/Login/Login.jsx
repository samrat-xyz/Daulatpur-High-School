import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  School,
  BookOpen,
  Users,
  Shield,
  ArrowRight,
  LogIn,
} from "lucide-react";
import { Link } from "react-router";

function Login() {
  const [userType, setUserType] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      userType: "student",
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    console.log("Login Data:", data);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    alert(`Login successful! Welcome ${data.email}`);
    setIsLoading(false);
    reset();
  };

  const handleForgotPassword = () => {
    alert(`Password reset link sent to your ${userType} email`);
  };


  return (
    <div className="min-h-screen  bg-gradient-to-br from-blue-50 via-green-50 to-blue-50 py-12 px-4">
      <div className="max-w-6xl mx-auto ">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center mb-4"></div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            দৌলতপুর উচ্চ বিদ্যালয়
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-10  container mx-auto">
          {/* Left Side - Login Form */}
          <div className="lg:w-2/3 mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800">
                    Welcome Back
                  </h2>
                  <p className="text-gray-600 mt-1">
                    Sign in to your {userType} account to continue
                  </p>
                </div>
              </div>

              {/* User Type Selection */}
              <div className="mb-10">
                <label className="block text-sm font-semibold text-gray-700 mb-4">
                  Select Account Type *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    {
                      id: "student",
                      label: "Student",
                      icon: School,
                      color: "from-blue-500 to-blue-600",
                    },
                    {
                      id: "teacher",
                      label: "Teacher",
                      icon: BookOpen,
                      color: "from-green-500 to-green-600",
                    },
                    {
                      id: "guardian",
                      label: "Guardian",
                      icon: Users,
                      color: "from-purple-500 to-purple-600",
                    },
                    {
                      id: "admin",
                      label: "Admin",
                      icon: Shield,
                      color: "from-red-500 to-red-600",
                    },
                  ].map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setUserType(type.id)}
                      className={`relative px-4 py-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-[1.02] ${
                        userType === type.id
                          ? `border-transparent bg-gradient-to-r ${type.color} text-white shadow-lg`
                          : "border-gray-200 hover:border-gray-300 bg-white text-gray-700 hover:shadow-md"
                      }`}
                    >
                      <type.icon
                        className={`inline w-5 h-5 mr-2 ${
                          userType === type.id ? "text-white" : "text-gray-500"
                        }`}
                      />
                      <span className="font-medium">{type.label}</span>

                      {userType === type.id && (
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                          <div
                            className={`w-3 h-3 rounded-full bg-gradient-to-r ${type.color}`}
                          ></div>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
                <input
                  type="hidden"
                  {...register("userType", { required: true })}
                  value={userType}
                />
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Email/Username Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="inline w-4 h-4 mr-2 text-green-600" />
                    {userType === "student"
                      ? "Student ID / Email"
                      : userType === "teacher"
                      ? "Teacher ID / Email"
                      : userType === "guardian"
                      ? "Guardian ID / Email"
                      : "Admin Username / Email"}{" "}
                    *
                  </label>
                  <input
                    type="text"
                    className={`w-full px-4 py-4 rounded-xl border focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-lg ${
                      errors.email ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder={
                      userType === "student"
                        ? "student@daulatpurhigh.edu"
                        : userType === "teacher"
                        ? "teacher@daulatpurhigh.edu"
                        : userType === "guardian"
                        ? "guardian@example.com"
                        : "admin@daulatpurhigh.edu"
                    }
                    {...register("email", {
                      required: `${
                        userType === "student"
                          ? "Student ID"
                          : userType === "teacher"
                          ? "Teacher ID"
                          : userType === "guardian"
                          ? "Guardian ID"
                          : "Admin username"
                      } is required`,
                      pattern: {
                        value:
                          userType === "admin"
                            ? /^[a-zA-Z0-9._-]+$/
                            : /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message:
                          userType === "admin"
                            ? "Invalid username format"
                            : "Invalid email address",
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Lock className="inline w-4 h-4 mr-2 text-green-600" />
                    Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      className={`w-full px-4 py-4 rounded-xl border focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-lg pr-12 ${
                        errors.password ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="Enter your password"
                      {...register("password", {
                        required: "Password is required",
                        minLength: {
                          value: 6,
                          message: "Password must be at least 6 characters",
                        },
                      })}
                    />
                    <button
                      type="button"
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="rememberMe"
                      className="w-5 h-5 text-green-600 rounded focus:ring-green-500 border-gray-300"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <label
                      htmlFor="rememberMe"
                      className="ml-2 text-gray-700 font-medium"
                    >
                      Remember me
                    </label>
                  </div>

                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-green-600 hover:text-green-700 font-semibold transition-colors flex items-center"
                  >
                    Forgot Password?
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 ${
                    isLoading
                      ? "opacity-75 cursor-not-allowed"
                      : "hover:from-green-700 hover:to-green-800"
                  }`}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg
                        className="animate-spin h-5 w-5 mr-3 text-white"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Signing in...
                    </span>
                  ) : (
                    `Sign In as ${
                      userType.charAt(0).toUpperCase() + userType.slice(1)
                    }`
                  )}
                </button>

                {/* Divider */}
                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">
                      Or continue with
                    </span>
                  </div>
                </div>

                {/* Registration Link */}
                <div className="text-center pt-6 border-t border-gray-200">
                  <p className="text-gray-600">
                    Don't have an account?
                    <Link
                      to="/signup"
                      className="ml-2 text-green-600 hover:text-green-700 font-bold transition-colors"
                    >
                      Register Now
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>

         
        </div>
      </div>
    </div>
  );
}

export default Login;
