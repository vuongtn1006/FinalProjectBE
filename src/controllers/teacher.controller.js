const Teacher = require("../models/Teacher");
const User = require("../models/User");

const randomCode = () =>
  Math.floor(1000000000 + Math.random() * 9000000000).toString();

/**
 * GET /teachers
 */
exports.getTeachers = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const teachers = await Teacher.find({ isDeleted: false })
      .populate({
        path: "userId",
        select: "name email phoneNumber address",
      })
      .populate({
        path: "teacherPositions",
        select: "name",
      })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Teacher.countDocuments({ isDeleted: false });

    const data = teachers.map(t => ({
      id: t._id,
      code: t.code,

      // user
      name: t.userId?.name || "",
      email: t.userId?.email || "",
      phone: t.userId?.phoneNumber || "",
      address: t.userId?.address || "",

      isActive: t.isActive,
      startDate: t.startDate,
      endDate: t.endDate,

      // positions (FE render được)
      positions: (t.teacherPositions || []).map(p => ({
        id: p._id,
        name: p.name,
      })),

      // degrees (FE render được)
      degrees: (t.degrees || []).map(d => ({
        degreeType: d.degreeType,
        school: d.school,
        major: d.major,
        year: d.year,
        isGraduated: d.isGraduated,
      })),
    }));

    res.json({
      data,
      total,
      page,
      limit,
    });
  } catch (err) {
    console.error("GET TEACHERS ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

/**
 * POST /teachers
 */
exports.createTeacher = async (req, res) => {
  try {
    console.log("CREATE TEACHER BODY:", JSON.stringify(req.body, null, 2));

    const { user, teacher } = req.body;

    if (!user || !teacher) {
      return res.status(400).json({ message: "Missing user or teacher" });
    }

    if (!user.name) {
      return res.status(400).json({ message: "Name is required" });
    }

    if (user.email) {
      const emailExist = await User.findOne({ email: user.email });
      if (emailExist) {
        return res.status(400).json({ message: "Email existed" });
      }
    }

    let code;
    do {
      code = randomCode();
    } while (await Teacher.findOne({ code }));

    const newUser = await User.create({
      name: user.name,
      email: user.email || undefined,
      phoneNumber: user.phoneNumber || undefined,
      address: user.address || undefined,
    });

    const newTeacher = await Teacher.create({
      userId: newUser._id,

      isActive: teacher.isActive ?? true,
      startDate: teacher.startDate || null,
      endDate: teacher.endDate || null,

      // ObjectId[]
      teacherPositions: Array.isArray(teacher.teacherPositions)
        ? teacher.teacherPositions
        : [],

      // degrees sub-document
      degrees: Array.isArray(teacher.degrees)
        ? teacher.degrees.map(d => ({
            degreeType: d.degreeType,
            school: d.school || "",
            major: d.major || "",
            year: d.year || null,
            isGraduated: d.isGraduated ?? true,
          }))
        : [],

      code,
    });

    res.status(201).json({
      message: "Create teacher successfully",
      data: newTeacher,
    });
  } catch (err) {
    console.error("CREATE TEACHER ERROR FULL:", err);
    res.status(500).json({
      message: err.message,
    });
  }
};
