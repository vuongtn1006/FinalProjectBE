const express = require("express");
const router = express.Router();
const controller = require("../controllers/teacherPosition.controller");

router.get("/", controller.getPositions);
router.post("/", controller.createPosition);

module.exports = router;
