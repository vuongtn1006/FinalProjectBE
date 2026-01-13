const mongoose = require("mongoose");

const teacherPositionSchema = new mongoose.Schema({
  name: String,
  code: { type: String, unique: true },
  des: String,
  isActive: { type: Boolean, default: true },
  isDeleted: { type: Boolean, default: false },
});

module.exports = mongoose.model("TeacherPosition", teacherPositionSchema);
