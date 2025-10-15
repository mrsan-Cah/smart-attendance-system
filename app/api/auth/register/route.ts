import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Admin from "@/models/Admin";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  await connectDB();

  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return NextResponse.json(
        { message: "Username and password are required" },
        { status: 400 }
      );
    }

    // Normalize username
    const normalizedUsername = username.trim().toLowerCase();

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ username: normalizedUsername });
    if (existingAdmin) {
      return NextResponse.json(
        { message: "Admin with this username already exists" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new admin
    const newAdmin = new Admin({ username: normalizedUsername, password: hashedPassword });
    await newAdmin.save();

    return NextResponse.json({
      message: "Admin registered successfully",
      redirectTo: "/admin", // redirect to login page
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to register admin" },
      { status: 500 }
    );
  }
}
