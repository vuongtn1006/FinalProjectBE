const express = require("express");
const cors = require("cors");

const teacherRoutes = require("./routes/teacher.route");
const positionRoutes = require("./routes/teacherPosition.route");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/teachers", teacherRoutes);
app.use("/teacher-positions", positionRoutes);

module.exports = app;
