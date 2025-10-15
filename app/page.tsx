"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* 🌟 Centered Navbar */}
      <nav className="bg-white/80 backdrop-blur-md shadow-md py-4">
        <div className="container mx-auto flex justify-center">
          <h1 className="text-2xl md:text-3xl font-extrabold text-blue-700 tracking-wide">
            Smart Attendance System
          </h1>
        </div>
      </nav>

      {/* 💻 Main Section */}
      <main className="flex-grow flex flex-col items-center justify-center text-center px-6 py-12">
        <div className="bg-white rounded-2xl shadow-2xl p-10 md:p-14 max-w-2xl transition-all duration-300 hover:scale-[1.02]">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4">
            Welcome 👋
          </h2>
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-8">
            A modern, secure, and efficient platform to manage student
            attendance with ease.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link
              href="/login"
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
            >
              Student Login
            </Link>
            <Link
              href="/admin"
              className="bg-white border-2 border-blue-600 text-blue-700 px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all shadow-md hover:shadow-lg"
            >
              Admin Login
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
