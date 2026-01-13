const express = require("express");
const router = express.Router();
const controller = require("../controllers/teacher.controller");

router.get("/", controller.getTeachers);
router.post("/", controller.createTeacher);

module.exports = router;
