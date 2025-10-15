// app/api/attendance/report/route.ts
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Attendance from "@/models/Attendance";
import Student from "@/models/Student";

export async function GET(req: Request) {
  await connectDB();
  const url = new URL(req.url);

  const department = url.searchParams.get("department");
  const year = url.searchParams.get("year");
  const section = url.searchParams.get("section");
  const semester = url.searchParams.get("semester");
  const subject = url.searchParams.get("subject");

  if (!department || !year || !section || !semester) {
    return NextResponse.json(
      { message: "Please provide department, year, section, and semester" },
      { status: 400 }
    );
  }

  try {
    // Find students based on filters
    const students = await Student.find({ department, year, section, semester });
    const rollNos = students.map((s) => s.rollNo);

    // Find attendance records for those students
    const query: any = { rollNo: { $in: rollNos } };
    if (subject) query.subject = subject;

    const records = await Attendance.find(query).sort({ date: -1 });

    // Prepare report
    const report = students.map((student) => {
      const studentRecords = records.filter((r) => r.rollNo === student.rollNo);
      const total = studentRecords.length;
      const present = studentRecords.filter((r) => r.status === "Present").length;
      const absent = total - present;

      return {
        rollNo: student.rollNo,
        name: student.name,
        total,
        present,
        absent,
        attendance: studentRecords,
      };
    });

    return NextResponse.json({ report });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to generate report" }, { status: 500 });
  }
}
