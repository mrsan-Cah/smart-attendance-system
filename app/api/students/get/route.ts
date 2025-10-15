// app/api/students/get/route.ts
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Student from "@/models/Student";

export async function GET(req: Request) {
  await connectDB();

  const url = new URL(req.url);
  const department = url.searchParams.get("department");
  const year = url.searchParams.get("year");
  const section = url.searchParams.get("section");
  const semester = url.searchParams.get("semester");

  if (!department || !year || !section || !semester) {
    return NextResponse.json(
      { message: "Please provide department, year, section, and semester" },
      { status: 400 }
    );
  }

  try {
    const students = await Student.find({
      department,
      year,
      section,
      semester,
    }).sort({ rollNo: 1 }); // Sort by Roll Number

    return NextResponse.json({ students });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to fetch students" }, { status: 500 });
  }
}
