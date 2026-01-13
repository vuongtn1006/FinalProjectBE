const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  isActive: { type: Boolean, default: true },
  isDeleted: { type: Boolean, default: false },

  code: {
    type: String,
    unique: true,
  },

  startDate: Date,
  endDate: Date,

  teacherPositions: [
    { type: mongoose.Schema.Types.ObjectId, ref: "TeacherPosition" },
  ],

  degrees: [
    {
      degreeType: {
        type: String,
        enum: ["BACHELOR", "MASTER", "DOCTOR"],
        required: true,
      },
      school: String,
      major: String,
      year: Number,
      isGraduated: Boolean,
    },
  ],
});

module.exports = mongoose.model("Teacher", teacherSchema);
