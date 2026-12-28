const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    rollNo: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    course: { type: String, required: true, trim: true },
    year: { type: Number, required: true, min: 1, max: 4 },
  },
  { timestamps: true, collection: "students" }
);

module.exports = mongoose.model("Student", studentSchema);
