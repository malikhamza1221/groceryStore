import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Simple form validation
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email format";

    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Login successful", formData);
      // 🔹 Handle login logic here
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-100 to-pink-100">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-8">
        <h1 className="text-3xl font-extrabold text-purple-700 text-center mb-6">
          Welcome Back
        </h1>
        <p className="text-gray-500 text-center mb-6">
          Log in to your account to continue
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Field */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="example@email.com"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

    <div className="relative">
     <label className="block text-gray-700 font-medium mb-1">Password</label>
     <div className="relative">
       <input
         type={showPassword ? "text" : "password"}
         name="password"
         value={formData.password}
         onChange={handleChange}
         className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition ${
           errors.password ? "border-red-500" : "border-gray-300"
         }`}
         placeholder="********"
       />
       <span
         onClick={() => setShowPassword(!showPassword)}
         className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-gray-500 hover:text-purple-600 transition"
       >
         {showPassword ? <EyeOff /> : <Eye />}
       </span>
     </div>
     {errors.password && (
       <p className="text-red-500 text-sm mt-1">{errors.password}</p>
     )}
   </div>


          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-purple-700 hover:bg-purple-800 text-white font-semibold py-2 rounded-lg transition"
          >
            Log In
          </button>
        </form>

        {/* Extra Links */}
        <div className="mt-5 text-center">
          <p className="text-gray-500 text-sm">
            Don't have an account?{" "}
            <a href="/register" className="text-purple-700 font-medium hover:underline">
              Sign Up
            </a>
          </p>
          <p className="text-gray-500 text-sm mt-1">
            <a href="/forgot-password" className="text-purple-700 hover:underline">
              Forgot password?
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
