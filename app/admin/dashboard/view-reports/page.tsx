"use client";

import { useState } from "react";
import axios from "axios";
import Link from "next/link";
import jsPDF from "jspdf";
// @ts-ignore
import autoTable from "jspdf-autotable";

interface AttendanceRecord {
  rollNo: string;
  name: string;
  total: number;
  present: number;
  absent: number;
}

export default function ViewReports() {
  const [filters, setFilters] = useState({
    department: "",
    year: "",
    section: "",
    semester: "",
    subject: "",
  });

  const [report, setReport] = useState<AttendanceRecord[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  // 🔹 Fetch report
  const fetchReport = async () => {
    setMessage("");
    setLoading(true);
    try {
      const params = new URLSearchParams(filters as any).toString();
      const res = await axios.get(`/api/attendance/report?${params}`);
      setReport(res.data.report || []);
      if (!res.data.report?.length) {
        setMessage("No records found for the selected filters.");
      }
    } catch (error: any) {
      console.error(error);
      setMessage(error.response?.data?.message || "Failed to fetch report");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Trigger fetch when "Enter" is pressed in Subject field
  const handleSubjectKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      fetchReport();
    }
  };

  // 🔹 Generate PDF
  const downloadPDF = () => {
    if (report.length === 0) return;

    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Attendance Report", 14, 20);

    const filterText = `Dept: ${filters.department || "All"}, Year: ${filters.year || "All"}, Section: ${filters.section || "All"}, Semester: ${filters.semester || "All"}, Subject: ${filters.subject || "All"}`;
    doc.setFontSize(10);
    doc.text(filterText, 14, 28);

    const columns = ["Roll No", "Name", "Total", "Present", "Absent"];
    const rows = report.map((r) => [r.rollNo, r.name, r.total, r.present, r.absent]);

    // @ts-ignore
    autoTable(doc, {
      head: [columns],
      body: rows,
      startY: 35,
      theme: "grid",
      headStyles: { fillColor: [34, 197, 94] },
      styles: { fontSize: 10 },
    });

    doc.save("attendance-report.pdf");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-50 via-green-100 to-green-50 p-4">
      <div className="max-w-6xl mx-auto bg-white shadow-2xl rounded-2xl p-8 transform hover:scale-[1.01] transition-all duration-300">
        <h2 className="text-3xl font-extrabold text-green-700 mb-6 text-center">
          Attendance Reports
        </h2>

        {message && <p className="text-center text-red-600 mb-4 font-medium">{message}</p>}

        {/* 🔹 Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
          {["department", "year", "section", "semester"].map((key) => (
            <input
              key={key}
              type="text"
              name={key}
              placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
              value={filters[key as keyof typeof filters]}
              onChange={handleChange}
              className="border border-green-300 p-3 rounded-xl focus:ring-2 focus:ring-green-400 outline-none transition"
            />
          ))}
          <input
            type="text"
            name="subject"
            placeholder="Subject (press Enter)"
            value={filters.subject}
            onChange={handleChange}
            onKeyDown={handleSubjectKeyDown}
            className="border border-green-300 p-3 rounded-xl focus:ring-2 focus:ring-green-400 outline-none transition"
          />
        </div>

        {/* 🔹 Action Buttons */}
        <div className="flex justify-center gap-4 mb-6 flex-wrap">
          <button
            onClick={fetchReport}
            disabled={loading}
            className="bg-green-600 text-white py-3 px-6 rounded-2xl hover:bg-green-700 font-semibold transition disabled:opacity-60"
          >
            {loading ? "Loading..." : "Generate Report"}
          </button>
          {report.length > 0 && (
            <button
              onClick={downloadPDF}
              className="bg-blue-600 text-white py-3 px-6 rounded-2xl hover:bg-blue-700 font-semibold transition"
            >
              Download PDF
            </button>
          )}
        </div>

        {/* 🔹 Report Table */}
        <div className="overflow-x-auto">
          {report.length > 0 ? (
            <table className="min-w-full border rounded-lg overflow-hidden">
              <thead className="bg-green-600 text-white">
                <tr>
                  <th className="py-3 px-4">Roll No</th>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Total</th>
                  <th className="py-3 px-4">Present</th>
                  <th className="py-3 px-4">Absent</th>
                </tr>
              </thead>
              <tbody>
                {report.map((r, i) => (
                  <tr
                    key={i}
                    className={`transition hover:bg-green-100 ${i % 2 === 0 ? "bg-gray-50" : ""}`}
                  >
                    <td className="py-2 px-4">{r.rollNo}</td>
                    <td className="py-2 px-4">{r.name}</td>
                    <td className="py-2 px-4">{r.total}</td>
                    <td className="py-2 px-4 text-green-600 font-semibold">{r.present}</td>
                    <td className="py-2 px-4 text-red-600 font-semibold">{r.absent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            !loading && <p className="text-gray-500 mt-4 text-center">No records to display.</p>
          )}
        </div>

        {/* 🔹 Back to Dashboard */}
        <div className="text-center mt-6">
          <Link
            href="/admin/dashboard"
            className="inline-block bg-green-100 text-green-700 py-2 px-6 rounded-2xl hover:bg-green-200 transition font-medium"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
