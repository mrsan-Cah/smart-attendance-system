import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Admin from "@/models/Admin";
import Student from "@/models/Student";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  await connectDB();

  try {
    const { role, username, password, rollNo, dob } = await req.json();

    if (!role) {
      return NextResponse.json({ message: "Role is required" }, { status: 400 });
    }

    // ---------- STUDENT LOGIN ----------
    if (role === "student") {
      if (!rollNo || !dob) {
        return NextResponse.json(
          { message: "Roll Number and Date of Birth are required" },
          { status: 400 }
        );
      }

      const student = await Student.findOne({
        rollNo: rollNo.trim(),
        dob: dob.trim(),
      });

      if (!student) {
        return NextResponse.json(
          { message: "Invalid Roll Number or Date of Birth" },
          { status: 401 }
        );
      }

      return NextResponse.json({
        message: "Student login success",
        student: {
          rollNo: student.rollNo,
          name: student.name,
          department: student.department,
          year: student.year,
          section: student.section,
          semester: student.semester,
        },
      });
    }

    // ---------- ADMIN LOGIN ----------
    if (role === "admin") {
      if (!username || !password) {
        return NextResponse.json(
          { message: "Username and password are required" },
          { status: 400 }
        );
      }

      const admin = await Admin.findOne({ username: username.trim().toLowerCase() });
      if (!admin) {
        return NextResponse.json({ message: "Invalid admin username" }, { status: 401 });
      }

 
      const isMatch = await bcrypt.compare(password, admin.password);
      if (!isMatch) {
        return NextResponse.json({ message: "Invalid admin password", status: 401 });
      }

      return NextResponse.json({
        message: "Admin login success",
        redirectTo: "/admin/dashboard", // admin dashboard
      });
    }

    return NextResponse.json({ message: "Role not recognized" }, { status: 400 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Login failed", status: 500 });
  }
}
