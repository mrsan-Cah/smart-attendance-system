"use client";

import { useState } from "react";
import axios from "axios";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function AddStudentPage() {
  const [form, setForm] = useState({
    rollNo: "",
    name: "",
    dob: "",
    department: "",
    year: "",
    section: "",
    semester: "",
  });

  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post("/api/students/add", form);
      setMessage(res.data.message || "Student added successfully!");
      setShowPopup(true);

      // Reset form after submission
      setForm({
        rollNo: "",
        name: "",
        dob: "",
        department: "",
        year: "",
        section: "",
        semester: "",
      });

      // Hide popup automatically after 3 seconds
      setTimeout(() => setShowPopup(false), 3000);
    } catch (error: any) {
      setMessage(error.response?.data?.message || "Failed to add student");
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-emerald-200 to-green-100 flex items-center justify-center relative overflow-hidden p-6">
      {/* Background circles for soft animation */}
      <div className="absolute w-80 h-80 bg-green-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob"></div>
      <div className="absolute w-80 h-80 bg-emerald-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute w-80 h-80 bg-lime-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-4000"></div>

      {/* Main form container */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-lg bg-white/40 backdrop-blur-lg border border-white/30 shadow-2xl rounded-3xl p-8"
      >
        <h2 className="text-3xl font-bold text-green-800 mb-6 text-center drop-shadow-sm">
          🎓 Add New Student
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { label: "Roll Number", name: "rollNo", type: "text" },
            { label: "Student Name", name: "name", type: "text" },
            { label: "Date of Birth", name: "dob", type: "date" },
          ].map((input) => (
            <div key={input.name}>
              <label className="block font-medium text-green-800 mb-1">
                {input.label}
              </label>
              <input
                type={input.type}
                name={input.name}
                value={(form as any)[input.name]}
                onChange={handleChange}
                className="w-full border border-green-300 bg-white/70 p-3 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition"
                required
              />
            </div>
          ))}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-medium text-green-800 mb-1">Department</label>
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                className="w-full border border-green-300 bg-white/70 p-3 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition"
                required
              >
                <option value="">Select Department</option>
                <option value="CSE">CSE</option>
                <option value="ECE">ECE</option>
                <option value="EEE">EEE</option>
                <option value="MECH">MECH</option>
                <option value="CIVIL">CIVIL</option>
              </select>
            </div>

            <div>
              <label className="block font-medium text-green-800 mb-1">Year</label>
              <select
                name="year"
                value={form.year}
                onChange={handleChange}
                className="w-full border border-green-300 bg-white/70 p-3 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition"
                required
              >
                <option value="">Select Year</option>
                <option value="I">I</option>
                <option value="II">II</option>
                <option value="III">III</option>
                <option value="IV">IV</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-medium text-green-800 mb-1">Section</label>
              <select
                name="section"
                value={form.section}
                onChange={handleChange}
                className="w-full border border-green-300 bg-white/70 p-3 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition"
                required
              >
                <option value="">Select Section</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
              </select>
            </div>

            <div>
              <label className="block font-medium text-green-800 mb-1">Semester</label>
              <select
                name="semester"
                value={form.semester}
                onChange={handleChange}
                className="w-full border border-green-300 bg-white/70 p-3 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition"
                required
              >
                <option value="">Select Semester</option>
                {[...Array(8)].map((_, i) => (
                  <option key={i} value={i + 1}>
                    Semester {i + 1}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white py-3 rounded-2xl shadow-lg hover:shadow-xl font-semibold transition-all"
          >
            Add Student
          </motion.button>
        </form>

        <div className="text-center mt-6">
          <Link
            href="/admin/dashboard"
            className="inline-block bg-green-100 text-green-700 py-2 px-6 rounded-xl hover:bg-green-200 transition font-medium"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </motion.div>

      {/* Success/Error Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.4 }}
            className={`fixed bottom-10 right-10 bg-white shadow-2xl rounded-2xl px-6 py-4 border-l-8 ${
              message.includes("success") || message.includes("added")
                ? "border-green-500"
                : "border-red-500"
            }`}
          >
            <p
              className={`text-lg font-semibold ${
                message.includes("success") || message.includes("added")
                  ? "text-green-700"
                  : "text-red-600"
              }`}
            >
              {message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Blob animation style */}
      <style jsx>{`
        .animate-blob {
          animation: blob 10s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes blob {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
      `}</style>
    </div>
  );
}
