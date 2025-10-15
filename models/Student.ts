// models/Student.ts
import * as mongoose from "mongoose";
const { Schema, model, models } = mongoose;


const studentSchema = new Schema({
  rollNo: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  dob: { type: String, required: true },
  department: { type: String, required: true },
  year: { type: String, required: true },
  section: { type: String, required: true },
  semester: { type: String, required: true },
});

export default models.Student || model("Student", studentSchema);
