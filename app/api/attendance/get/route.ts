// app/api/attendance/get/route.ts
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Attendance from "@/models/Attendance";

export async function GET(req: Request) {
  await connectDB();
  const url = new URL(req.url);
  const rollNo = url.searchParams.get("rollNo");

  if (!rollNo) {
    return NextResponse.json({ message: "Roll number is required" }, { status: 400 });
  }

  try {
    const records = await Attendance.find({ rollNo }).sort({ date: -1 });
    return NextResponse.json({ attendance: records });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to fetch attendance" }, { status: 500 });
  }
}
