import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import bgImage from "../assets/bg.png";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = ({ loginUser }) => {
  const navigate = useNavigate();

  // 🔹 states
  const [mode, setMode] = useState("login"); // login | forgot | otp | reset
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // ===================== LOGIN =====================
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:2000/login", {
        email,
        password,
      });
      const user = res.data?.user;

      if (!user) return toast.error("User not found!");

      localStorage.setItem("userId", user._id);
      localStorage.setItem("role", user.role);
      localStorage.setItem("name", user.name);
      localStorage.setItem("email", user.email);

      loginUser(user);

      if (user.role === "organizer") navigate("/dashboard");
      else if (user.role === "exhibitor") navigate("/exhibitorsDashboard");
      else if (user.role === "attendee") navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed!");
    }
  };

  // ===================== FORGOT PASSWORD =====================
  const handleSendOtp = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:2000/forgot-password", { email });
      toast.success("OTP sent to your email!");
      setMode("otp");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send OTP.");
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:2000/verify-otp", { email, otp });
      toast.success("OTP verified!");
      setMode("reset");
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid OTP!");
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:2000/reset-password", {
        email,
        password: newPassword,
      });
      toast.success("Password reset successfully!");
      setMode("login");
      setOtp("");
      setNewPassword("");
      setPassword("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Reset failed!");
    }
  };

  // ===================== UI =====================
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />

      <div
        className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat animate-fadeIn"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="bg-white/30 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full max-w-md animate-slideUp">
          <h2 className="text-[32px] font-extrabold mb-6 text-center text-gray-900">
            {mode === "login" && "Welcome Back"}
            {mode === "forgot" && "Forgot Password"}
            {mode === "otp" && "Verify OTP"}
            {mode === "reset" && "Set New Password"}
          </h2>

          {/* ===================== LOGIN FORM ===================== */}
          {mode === "login" && (
            <form className="space-y-5" onSubmit={handleLogin}>
              <div>
                <label className="block mb-1 font-medium text-gray-800">
                  Email
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-700 
                  focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-md bg-white/50 transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block mb-1 font-medium text-gray-800">
                  Password
                </label>
                <input
                  type="password"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-700 
                  focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-md bg-white/50 transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </div>

              <div className="flex justify-between items-center text-sm">
                <button
                  type="button"
                  className="text-blue-600 hover:underline"
                  onClick={() => setMode("forgot")}
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-3 
                rounded-lg font-semibold shadow-lg hover:scale-105 active:scale-95 transition-transform duration-300"
              >
                Login
              </button>
            </form>
          )}

          {/* ===================== FORGOT FORM ===================== */}
          {mode === "forgot" && (
            <form className="space-y-5" onSubmit={handleSendOtp}>
              <input
                type="email"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-700 focus:outline-none 
                focus:ring-2 focus:ring-blue-500 shadow-md bg-white/50"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Send OTP
              </button>
              <p
                className="text-sm text-gray-600 text-center cursor-pointer hover:underline"
                onClick={() => setMode("login")}
              >
                Back to Login
              </p>
            </form>
          )}

          {/* ===================== OTP VERIFY ===================== */}
          {mode === "otp" && (
            <form className="space-y-5" onSubmit={handleVerifyOtp}>
              <input
                type="text"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-700 focus:outline-none 
                focus:ring-2 focus:ring-green-500 shadow-md bg-white/50"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP"
              />
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
              >
                Verify OTP
              </button>
            </form>
          )}

          {/* ===================== RESET PASSWORD ===================== */}
          {mode === "reset" && (
            <form className="space-y-5" onSubmit={handleResetPassword}>
              <input
                type="password"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-700 focus:outline-none 
                focus:ring-2 focus:ring-purple-500 shadow-md bg-white/50"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
              />
              <button
                type="submit"
                className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
              >
                Reset Password
              </button>
            </form>
          )}

          {/* ===================== REGISTER LINK ===================== */}
          {mode === "login" && (
            <div className="mt-6 text-center">
              <span className="text-gray-800">Don’t have an account?</span>{" "}
              <Link to="/register" className="text-blue-600 hover:underline">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Login;
