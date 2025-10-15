// app/api/students/add/route.ts
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Student from "@/models/Student";

export async function POST(req: Request) {
  await connectDB();
  const { rollNo, name, dob, department, year, section, semester } = await req.json();

  if (!rollNo || !name || !dob || !department || !year || !section || !semester) {
    return NextResponse.json({ message: "All fields are required" }, { status: 400 });
  }

  try {
    const existing = await Student.findOne({ rollNo });
    if (existing) {
      return NextResponse.json({ message: "Student already exists" }, { status: 400 });
    }

    const student = new Student({
      rollNo,
      name,
      dob,
      department,
      year,
      section,
      semester,
    });

    await student.save();
    return NextResponse.json({ message: "Student added successfully" });
  } catch (error) {
    return NextResponse.json({ message: "Failed to add student" }, { status: 500 });
  }
}
