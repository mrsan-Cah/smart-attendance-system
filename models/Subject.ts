import mongoose, { Schema, model, models } from "mongoose";

const SubjectSchema = new Schema({
  name: { type: String, required: true },
  department: { type: String, required: true },
  year: { type: String, required: true },
  section: { type: String, required: true },
  semester: { type: String, required: true },
});

const Subject = models.Subject || model("Subject", SubjectSchema);

export default Subject;
