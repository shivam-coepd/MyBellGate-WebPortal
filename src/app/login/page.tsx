"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User, Eye, EyeOff, AlertCircle, Calendar, CreditCard, Megaphone, ArrowUpRight } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
const logo = '/assets/mygatebell_logo.png';

const Login: React.FC = () => {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (loading) return;
    if (!phone.trim() || !password.trim()) {
      setError("Enter your account ID and password.");
      document.getElementById(!phone.trim() ? "accountId" : "password")?.focus();
      return;
    }
    setLoading(true);

    try {
      await login(phone.trim(), password);

      // Redirect based on role
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        if (user.role === "super_admin") {
          navigate.push("/super-admin/dashboard");
        } else if (user.role === "admin") {
          navigate.push("/admin/dashboard");
        } else {
          navigate.push("/login");
          setError(
            "This portal is for administrators only. Please use the mobile app.",
          );
        }
      }
    } catch {
      setError("Sign-in failed. Check your details and connection, then try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.15)), url('/assets/heroBackground-1920.webp')` }}>

      {/* Header / Navbar */}
      <header className="w-full px-12 py-6 flex justify-end items-center space-x-8 text-sm font-medium text-gray-700 z-10 bg-white/60 backdrop-blur-sm shadow-sm">
        <a href="/" className="hover:text-blue-600 transition">Home</a>
        <a href="/about" className="hover:text-blue-600 transition">About</a>
        <a href="/contact" className="hover:text-blue-600 transition">Contact</a>
      </header>

      {/* Main Login Card Container */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 z-10">
        <div className="bg-white rounded-[24px] shadow-2xl w-full max-w-4xl overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[500px]">

          {/* Left Column: Interactive Form */}
          <div className="md:col-span-7 p-8 lg:p-12 flex flex-col justify-center">
            {/* Logo and Brand Heading */}
            <div className="flex items-center space-x-2 mb-2">
              <div className="p-2 bg-blue-50 rounded-xl text-blue-600">
                <img src={logo} alt="logo" width={32} height={32} />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-slate-800 block">MyGateBell</span>
                <span className="text-[10px] text-gray-400 tracking-wider block -mt-1 font-semibold">Seamless Community Living</span>
              </div>
            </div>

            <div className="mb-6">
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Welcome Back!</h1>
              <p className="text-xs lg:text-sm text-gray-500 mt-1">Sign in to manage your community</p>
            </div>

            {error && (
              <div role="alert" className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span className="text-red-700 text-xs font-medium">{error}</span>
              </div>
            )}

            <form noValidate onSubmit={handleSubmit} className="space-y-4">
              {/* Phone Field */}
              <div>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text" id="accountId" autoComplete="username" aria-label="Account ID"

                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-800 transition"
                    placeholder="Username/Email or Phone"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password" autoComplete="current-password" aria-label="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-12 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-800 transition"
                    placeholder="Password"
                    required
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Utilities */}
              <div className="flex items-center justify-between text-xs font-medium px-1">
                <a href="/help#account" className="text-blue-500 hover:underline">Password help</a>

              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-secondary-container text-white py-3 rounded-xl hover:bg-bg-primary-container transition duration-200 disabled:bg-gray-300 disabled:cursor-not-allowed font-semibold text-sm flex items-center justify-center space-x-1 mt-6 shadow-md shadow-blue-500/10"
              >
                <span>{loading ? "SIGNING IN..." : "SIGN IN"}</span>
                {!loading && <ArrowUpRight className="w-4 h-4" />}
              </button>
            </form>
          </div>

          {/* Right Column: Promotional Branding Layout (Occupies 5 columns always) */}
          <div className="col-span-5 bg-gradient-to-br from-slate-50 to-blue-50/50 p-6 lg:p-8 flex flex-col justify-between items-center text-center border-l border-gray-100">

            {/* Features Array */}
            <div className="grid grid-cols-3 gap-2 lg:gap-4 w-full mt-4 lg:mt-8">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-teal-500 border border-slate-100">
                  <Calendar className="w-4 h-4 lg:w-5 h-5" />
                </div>
                <span className="text-[9px] lg:text-[11px] font-medium text-gray-600 mt-2">Calendar</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-blue-500 border border-slate-100">
                  <CreditCard className="w-4 h-4 lg:w-5 h-5" />
                </div>
                <span className="text-[9px] lg:text-[11px] font-medium text-gray-600 mt-2">Payment</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-orange-400 border border-slate-100">
                  <Megaphone className="w-4 h-4 lg:w-5 h-5" />
                </div>
                <span className="text-[9px] lg:text-[11px] font-medium text-gray-600 mt-2">Announcements</span>
              </div>
            </div>

            {/* Illustration/Image Display Area */}
            <div className="my-4 relative w-full aspect-square max-w-[140px] lg:max-w-[280px] bg-white rounded-full p-2 shadow-inner border border-slate-100 overflow-hidden flex items-center justify-center">
              <img
                src="/assets/heroBackground-768.webp"
                alt="Community Lifestyle Representation"
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            {/* Sub-tagline */}
            <div className="mb-2 lg:mb-4">
              <p className="text-xs lg:text-sm font-semibold text-gray-800 tracking-wide">Simplify your society life</p>
            </div>
          </div>

        </div>
      </main>

      {/* Footer Details */}
      <footer className="w-full px-12 py-4 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-500 bg-white/70 backdrop-blur-xs border-t border-gray-200/50 z-10">
        <div className="flex space-x-4 mb-2 sm:mb-0">
          <a href="/privacy-policy" className="hover:underline">Privacy policy</a>
        </div>
        <div>
          <span>© 2026 MyGateBell</span>
        </div>
      </footer>

    </div>
  );
};

export default Login;
