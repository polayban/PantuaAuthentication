"use client";

import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";
import { API_BASE } from "@/lib/config";

export default function RegisterPage() {
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  async function handleRegister(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!firstName || !lastName || !email || !username || !password) {
      setError("All fields are required");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          first_name: firstName,
          last_name: lastName,
          email,
          username,
          password,
          role: "user",
        }),
      });

      const data = await res.json();

      // ✅ FIXED LOGIC (no more false errors)
      if (!res.ok) {
        throw new Error(data.message || "Registration failed");
      }

      // ✅ REDIRECT AFTER SUCCESS
      router.push("/login");

    } catch (err: any) {
      setError(err.message || "Something went wrong");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-800 to-pink-700 px-4">
      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl p-6 sm:p-8 text-white">

        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          LET&apos;S GET STARTED
        </h1>
        <p className="text-center text-gray-300 mb-6">Register</p>

        <form onSubmit={handleRegister} className="space-y-4">

          {/* First & Last Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              className="w-full rounded-md bg-white/20 px-4 py-2 placeholder-gray-300 outline-none focus:ring-2 focus:ring-white"
              placeholder="Enter your first name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
            <input
              className="w-full rounded-md bg-white/20 px-4 py-2 placeholder-gray-300 outline-none focus:ring-2 focus:ring-white"
              placeholder="Enter your last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>

          {/* Username */}
          <input
            className="w-full rounded-md bg-white/20 px-4 py-2 placeholder-gray-300 outline-none focus:ring-2 focus:ring-white"
            placeholder="Enter your username (max 8 chars)"
            maxLength={8}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          {/* Email */}
          <input
            type="email"
            className="w-full rounded-md bg-white/20 px-4 py-2 placeholder-gray-300 outline-none focus:ring-2 focus:ring-white"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className="w-full rounded-md bg-white/20 px-4 py-2 pr-10 placeholder-gray-300 outline-none focus:ring-2 focus:ring-white"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-8 0-11-8-11-8a18.55 18.55 0 0 1 4.06-5.94" />
                  <path d="M1 1l22 22" />
                  <path d="M9.88 9.88A3 3 0 0 0 14.12 14.12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-white text-black font-semibold rounded-md py-2 hover:bg-gray-200 transition"
          >
            Create an Account
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm mt-5">
          Already have an account?{" "}
          <span
            onClick={() => router.push("/login")}
            className="underline cursor-pointer hover:text-gray-300"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}
