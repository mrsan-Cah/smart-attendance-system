"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { ArrowLeftCircleIcon } from "@heroicons/react/24/solid";

interface Student {
  _id: string;
  rollNo: string;
  name: string;
}

export default function ManageAttendance() {
  const router = useRouter();

  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [section, setSection] = useState("");
  const [semester, setSemester] = useState("");
  const [subject, setSubject] = useState("");
  const [students, setStudents] = useState<Student[]>([]);
  const [attendance, setAttendance] = useState<{ [key: string]: string }>({});
  const [message, setMessage] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch students
  const fetchStudents = async () => {
    if (!department || !year || !section || !semester) return;

    setLoading(true);
    try {
      const res = await axios.get("/api/students/get", {
        params: { department, year, section, semester },
      });
      setStudents(res.data.students || []);

      const initAttendance: { [key: string]: string } = {};
      res.data.students.forEach((s: Student) => (initAttendance[s.rollNo] = "Present"));
      setAttendance(initAttendance);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (department && year && section && semester) {
      fetchStudents();
    }
  }, [department, year, section, semester]);

  const handleStatusChange = (rollNo: string, status: string) => {
    setAttendance({ ...attendance, [rollNo]: status });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject) {
      setMessage("⚠️ Please select a subject");
      return;
    }

    try {
      const records = students.map((s) => ({
        rollNo: s.rollNo,
        subject,
        date: new Date().toISOString().split("T")[0],
        status: attendance[s.rollNo],
      }));

      const res = await axios.post("/api/attendance/mark", { records });
      setMessage(res.data.message || "✅ Attendance submitted successfully!");
    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to mark attendance");
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8 mt-8 border border-gray-100">
      <h2 className="text-3xl font-extrabold text-green-700 mb-8 text-center tracking-wide">
        Manage Attendance
      </h2>

      {message && (
        <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg mb-6 font-medium border border-blue-200 text-center">
          {message}
        </div>
      )}

      {/* Department Selection */}
      <div className="mb-6">
        <label className="block text-gray-700 font-semibold mb-2">Department</label>
        <select
          value={department}
          onChange={(e) => {
            setDepartment(e.target.value);
            setShowFilters(!!e.target.value);
          }}
          className="border-2 border-gray-300 focus:border-green-500 focus:ring-green-400 transition p-3 rounded-lg w-full bg-gray-50"
        >
          <option value="">-- Select Department --</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
          <option value="CSBS">CSBS</option>
        </select>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <input
            type="text"
            placeholder="Year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="border-2 border-gray-300 focus:border-green-500 focus:ring-green-400 transition p-3 rounded-lg bg-gray-50"
          />
          <input
            type="text"
            placeholder="Section"
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="border-2 border-gray-300 focus:border-green-500 focus:ring-green-400 transition p-3 rounded-lg bg-gray-50"
          />
          <input
            type="text"
            placeholder="Semester"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="border-2 border-gray-300 focus:border-green-500 focus:ring-green-400 transition p-3 rounded-lg bg-gray-50"
          />
          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="border-2 border-gray-300 focus:border-green-500 focus:ring-green-400 transition p-3 rounded-lg bg-gray-50"
          />
        </div>
      )}

      {/* Student List */}
      {department && year && section && semester ? (
        loading ? (
          <p className="text-gray-500 mt-4 text-center animate-pulse">Loading students...</p>
        ) : students.length > 0 ? (
          <form onSubmit={handleSubmit} className="space-y-2">
            <div className="overflow-y-auto max-h-[400px] pr-2">
              {students.map((s) => (
                <div
                  key={s._id}
                  className="flex items-center justify-between border-b py-3 hover:bg-green-50 transition rounded-md px-2"
                >
                  <span className="font-medium text-gray-800">
                    {s.rollNo} — {s.name}
                  </span>
                  <select
                    value={attendance[s.rollNo]}
                    onChange={(e) => handleStatusChange(s.rollNo, e.target.value)}
                    className="border border-gray-300 rounded-lg px-2 py-1 text-sm bg-white"
                  >
                    <option value="Present">✅ Present</option>
                    <option value="Absent">❌ Absent</option>
                  </select>
                </div>
              ))}
            </div>

            <div className="flex justify-between mt-6">
              {/* 🔙 Back Button */}
              <button
                type="button"
                onClick={() => router.back()}
                className="flex items-center gap-2 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition font-medium border border-gray-300"
              >
                <ArrowLeftCircleIcon className="w-5 h-5 text-gray-600" />
                Back
              </button>

              <button
                type="submit"
                className="bg-green-600 text-white py-2 px-6 rounded-xl hover:bg-green-700 transition font-semibold shadow-sm"
              >
                Submit Attendance
              </button>
            </div>
          </form>
        ) : (
          <p className="text-gray-500 mt-4 text-center">
            No students found for the selected filters.
          </p>
        )
      ) : (
        department && (
          <p className="text-gray-500 text-center mt-4">
            Please select Year, Section, and Semester to view students.
          </p>
        )
      )}
    </div>
  );
}
