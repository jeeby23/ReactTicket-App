import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";
import AuthBackground from "@/assets/AuthBackground.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import useVisibilityToggle from "@/hooks/useVisibilityToggle";
import { useFormValidation } from "@/hooks/useFormValidation";
import { toast } from "react-toastify";

export default function Signup() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { visible: showPassword, toggle: togglePassword } = useVisibilityToggle(false);
  const { errors, validateRequired } = useFormValidation(["name", "email", "password"]);

  async function handleSignup(e) {
    e.preventDefault();
    setIsLoading(true);

    try {
      const fields = { name, email, password };

      if (!validateRequired(fields)) {
        setIsLoading(false);
        return;
      }

      const users = JSON.parse(localStorage.getItem("ticketapp_users") || "[]");
      const exists = users.find((u) => u.email === email);

      if (exists) {
        toast.error("An account with this email already exists!");
        setIsLoading(false);
        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 1000));

      const newUser = { name, email, password };
      users.push(newUser);
      localStorage.setItem("ticketapp_users", JSON.stringify(users));

      toast.success("Account created successfully! You can now log in.");

      setTimeout(() => {
        navigate("/login");
        setIsLoading(false);
      }, 800);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <div>
      {/* <Navbar /> */}
      <div
        className="bg-cover bg-no-repeat bg-center min-h-screen w-full flex items-center justify-center px-4"
        style={{ backgroundImage: `url(${AuthBackground})` }}
      >
        <div className="backdrop-blur-md bg-white/70 shadow-xl rounded-2xl w-full max-w-md p-8 md:p-10 flex flex-col justify-center">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Join Ticket</h1>
            <p className="text-sm text-gray-400">Create your account to get started</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-6">
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="block text-gray-700 font-medium mb-2 text-sm">
                Full Name
              </label>
              <input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="Enter your full name"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-gray-700 font-medium mb-2 text-sm">
                Email
              </label>
              <input
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div className="relative">
              <label htmlFor="password" className="block text-gray-700 font-medium mb-2 text-sm">
                Password
              </label>
              <input
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                type="button"
                onClick={togglePassword}
                className="absolute right-3 top-[38px] text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
              </button>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>

            {/* Submit */}
            <button
              disabled={isLoading}
              type="submit"
              className="w-full bg-gray-400 text-white font-semibold rounded-xl py-3 hover:bg-gray-600 transition duration-300 shadow-md disabled:opacity-70"
            >
              {!isLoading ? "Sign Up" : "Loading..."}
            </button>

            <p className="text-sm text-gray-700 mt-6 text-center">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-400 font-semibold hover:underline">
                Log In
              </Link>
            </p>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}