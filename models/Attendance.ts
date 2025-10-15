// models/Attendance.ts
import mongoose, { Schema, model, models } from "mongoose";

const attendanceSchema = new Schema({
  rollNo: { type: String, required: true },
  subject: { type: String, required: true },
  date: { type: String, required: true },
  status: { type: String, enum: ["Present", "Absent"], required: true },
});

export default models.Attendance || model("Attendance", attendanceSchema);
