"use client";

import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar({ role }: { role: "admin" | "student" }) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    router.push("/");
  };

  // 🔹 Define role-based navigation links
  const links =
    role === "admin"
      ? [
          { name: "Dashboard", path: "/admin/dashboard" },
        ]
      : [
          { name: "Dashboard", path: "/student/dashboard" },
        ];

  return (
    <nav className="bg-green-700 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Title */}
        <h1
          className="text-xl md:text-2xl font-bold cursor-pointer hover:text-yellow-300 transition"
          onClick={() =>
            router.push(role === "admin" ? "/admin/dashboard" : "/student/dashboard")
          }
        >
          Smart Attendance System
        </h1>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6 items-center">
          {links.map((link) => (
            <button
              key={link.name}
              onClick={() => router.push(link.path)}
              className={`hover:text-yellow-300 transition ${
                pathname === link.path ? "text-yellow-300 font-semibold" : ""
              }`}
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm font-semibold"
          >
            Logout
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden bg-green-800 p-2 rounded-lg hover:bg-green-900 transition"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Links */}
      {open && (
        <div className="md:hidden flex flex-col items-center bg-green-800 pb-3 space-y-2 animate-fade-in">
          {links.map((link) => (
            <button
              key={link.name}
              onClick={() => {
                setOpen(false);
                router.push(link.path);
              }}
              className={`py-2 text-lg w-full text-center ${
                pathname === link.path ? "text-yellow-300 font-semibold" : "text-white"
              }`}
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              handleLogout();
            }}
            className="mt-2 bg-red-500 hover:bg-red-600 px-6 py-2 rounded-lg text-sm font-semibold"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
