const TeacherPosition = require("../models/TeacherPosition");

exports.getPositions = async (req, res) => {
  const data = await TeacherPosition.find({ isDeleted: false });
  res.json(data);
};

exports.createPosition = async (req, res) => {
  const exist = await TeacherPosition.findOne({ code: req.body.code });
  if (exist)
    return res.status(400).json({ message: "Code existed" });

  const data = await TeacherPosition.create(req.body);
  res.json(data);
};
