"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [bgIndex, setBgIndex] = useState(0);

  // 🔹 Background slideshow
  const backgrounds = [
    "/images/admin-bg1.jpg",
    "/images/admin-bg2.jpg",
    "/images/admin-bg3.jpg",
    "/images/admin-bg4.jpg",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgrounds.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please fill in all fields");
      return;
    }

    try {
      const res = await axios.post("/api/auth/login", {
        role: "admin",
        username,
        password,
      });

      if (res.data.redirectTo) {
        router.push(res.data.redirectTo);
      } else {
        setError(res.data.message);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="relative flex justify-center items-center min-h-screen overflow-hidden">
      {/* 🔹 Animated background slideshow */}
      <div className="absolute inset-0 transition-all duration-1000 ease-in-out">
        {backgrounds.map((bg, i) => (
          <div
            key={i}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[2000ms] ${
              i === bgIndex ? "opacity-100 scale-105" : "opacity-0 scale-100"
            }`}
            style={{
              backgroundImage: `url(${bg})`,
              transformOrigin: "center",
            }}
          />
        ))}
      </div>

      {/* 🔹 Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-green-800/70 to-black/70"></div>

      {/* 🔹 Login Card (No glassmorphism) */}
      <form
        onSubmit={handleLogin}
        className="relative z-10 w-full max-w-md bg-gradient-to-br from-green-900 to-green-700 p-10 rounded-3xl shadow-2xl border border-green-600/40"
      >
        <h2 className="text-4xl font-extrabold text-center mb-6 text-white tracking-wide animate-pulse">
          Admin Login
        </h2>

        {error && (
          <p className="text-red-300 bg-red-900/40 border border-red-500/50 p-2 rounded-lg mb-4 text-center font-medium animate-shake">
            {error}
          </p>
        )}

        <div className="mb-5">
          <label className="block mb-1 font-semibold text-white text-sm uppercase tracking-wider">
            Username
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 rounded-lg bg-green-950 text-white border border-green-400 focus:outline-none focus:ring-2 focus:ring-green-300 placeholder-gray-400"
            placeholder="admin"
          />
        </div>

        <div className="mb-6">
          <label className="block mb-1 font-semibold text-white text-sm uppercase tracking-wider">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg bg-green-950 text-white border border-green-400 focus:outline-none focus:ring-2 focus:ring-green-300 placeholder-gray-400"
            placeholder="password"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-gradient-to-r from-green-500 to-lime-500 text-black font-bold tracking-wide text-lg hover:scale-105 transition-all duration-300 shadow-md"
        >
          Login
        </button>

        <p className="mt-4 text-center text-gray-200 text-sm">
          Don’t have an account?{" "}
          <span
            className="text-lime-300 cursor-pointer hover:underline"
            onClick={() => router.push("/admin/register")}
          >
            Register here
          </span>
        </p>

        {/* 🔹 Back to Home Button */}
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="text-sm bg-green-900 hover:bg-green-800 text-white py-2 px-6 rounded-full transition-all duration-300 border border-green-400"
          >
            ← Back to Home
          </button>
        </div>
      </form>
    </div>
  );
}
