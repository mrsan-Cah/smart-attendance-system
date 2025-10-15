import Student from "@/models/Student";
import Admin from "@/models/Admin";
import connectDB from "./db";
import bcrypt from "bcryptjs";

/**
 * Check if student credentials are valid
 */
export const authenticateStudent = async (rollNo: string, dob: string) => {
  await connectDB();
  const student = await Student.findOne({ rollNo, dob });
  return student;
};

/**
 * Check if admin credentials are valid
 */
export const authenticateAdmin = async (username: string, password: string) => {
  await connectDB();
  const admin = await Admin.findOne({ username });
  if (!admin) return null;

  // Compare hashed password
  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) return null;

  return admin;
};

/**
 * Optional: Middleware to protect API routes
 */
export const requireRole = (role: "student" | "admin", userRole: string) => {
  if (role !== userRole) {
    throw new Error("Unauthorized: Insufficient permissions");
  }
};
