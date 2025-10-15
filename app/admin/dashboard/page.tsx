"use client";

import Navbar from "@/components/Navbar";
import { UserPlus, ClipboardList, BarChart2 } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-green-50 via-green-100 to-green-50">
      {/* Navbar */}
      <Navbar role="admin" />

      <div className="p-6 max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-green-700 mb-12 text-center">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Add Student */}
          <a
            href="/admin/dashboard/add-student"
            className="bg-gradient-to-tr from-green-100 to-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 border border-green-200"
          >
            <div className="flex items-center mb-4">
              <UserPlus className="w-10 h-10 text-green-600 mr-3 animate-bounce" />
              <h2 className="text-xl font-semibold text-green-700">Add Student</h2>
            </div>
            <p className="text-gray-600 mb-4">
              Add new student details including Roll No, Department, Year, Section, and Semester.
            </p>
            <button className="bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 font-medium transition">
              Go
            </button>
          </a>

          {/* Manage Attendance */}
          <a
            href="/admin/dashboard/manage-attendance"
            className="bg-gradient-to-tr from-green-100 to-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 border border-green-200"
          >
            <div className="flex items-center mb-4">
              <ClipboardList className="w-10 h-10 text-green-600 mr-3 animate-pulse" />
              <h2 className="text-xl font-semibold text-green-700">Manage Attendance</h2>
            </div>
            <p className="text-gray-600 mb-4">
              Mark attendance for students by Department, Year, Semester, Section, and Subject.
            </p>
            <button className="bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 font-medium transition">
              Go
            </button>
          </a>

          {/* View Reports */}
          <a
            href="/admin/dashboard/view-reports"
            className="bg-gradient-to-tr from-green-100 to-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 border border-green-200"
          >
            <div className="flex items-center mb-4">
              <BarChart2 className="w-10 h-10 text-green-600 mr-3 animate-bounce" />
              <h2 className="text-xl font-semibold text-green-700">View Reports</h2>
            </div>
            <p className="text-gray-600 mb-4">
              View subject-wise and student-wise attendance reports and analytics.
            </p>
            <button className="bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 font-medium transition">
              Go
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}
