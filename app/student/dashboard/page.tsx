"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import AttendanceTable from "@/components/AttendanceTable";
import Navbar from "@/components/Navbar";

interface Attendance {
  subject: string;
  date: string;
  status: string;
}

interface StudentInfo {
  rollNo: string;
  name: string;
  department: string;
  year: string;
  section: string;
  semester: string;
}

export default function StudentDashboard() {
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [studentInfo, setStudentInfo] = useState<StudentInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedStudent = localStorage.getItem("studentInfo");
    if (!storedStudent) return;

    let student: StudentInfo | null = null;
    try {
      student = JSON.parse(storedStudent);
      if (!student || !student.rollNo) return;
    } catch (error) {
      console.error("Error parsing student info:", error);
      return;
    }

    setStudentInfo(student);

    const fetchAttendance = async () => {
      try {
        const res = await axios.get("/api/attendance/get", {
          params: { rollNo: student!.rollNo },
        });
        setAttendance(res.data.attendance || []);
      } catch (error) {
        console.error("Error fetching attendance:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, []);

  if (!studentInfo) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* ✅ Navbar for Student */}
      <Navbar role="student" />

      <div className="p-6 max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-green-700 mb-2 tracking-tight">
            Welcome, {studentInfo.name} 👋
          </h1>
          <p className="text-gray-600 text-lg">
            Here’s your latest attendance overview and details.
          </p>
        </div>

        {/* Student Info Card */}
        <div className="bg-white shadow-xl border border-gray-100 rounded-2xl p-6 md:p-8 mb-10 hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
          <h2 className="text-2xl font-semibold text-green-700 mb-4 border-b pb-2">
            Student Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-gray-700">
            <p>
              <strong>🎓 Roll No:</strong> {studentInfo.rollNo}
            </p>
            <p>
              <strong>🏫 Department:</strong> {studentInfo.department}
            </p>
            <p>
              <strong>📅 Year:</strong> {studentInfo.year}
            </p>
            <p>
              <strong>👥 Section:</strong> {studentInfo.section}
            </p>
            <p>
              <strong>📚 Semester:</strong> {studentInfo.semester}
            </p>
          </div>
        </div>

        {/* Attendance Table Section */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-lg p-6 md:p-8 transition hover:shadow-2xl">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-2xl font-bold text-blue-700">
              📖 Subject-wise Attendance
            </h2>
            <span className="text-gray-500 text-sm">
              Last updated: {new Date().toLocaleDateString()}
            </span>
          </div>

          {loading ? (
            <p className="text-gray-500 text-center animate-pulse">
              Loading attendance records...
            </p>
          ) : attendance.length > 0 ? (
            <AttendanceTable attendance={attendance} />
          ) : (
            <div className="text-center py-6">
              <p className="text-gray-600 text-lg">No attendance records found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
