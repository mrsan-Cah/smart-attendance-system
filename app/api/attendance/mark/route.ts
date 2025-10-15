// app/api/attendance/mark/route.ts
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Attendance from "@/models/Attendance";

export async function POST(req: Request) {
  await connectDB();
  const { records } = await req.json();

  if (!records || !records.length) {
    return NextResponse.json({ message: "No attendance records provided" }, { status: 400 });
  }

  try {
    await Attendance.insertMany(records);
    return NextResponse.json({ message: "Attendance marked successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to mark attendance" }, { status: 500 });
  }
}
