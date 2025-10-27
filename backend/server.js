const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const db = require("./db");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json()); // ✅ parse JSON requests
app.use(express.static("public"));

// Route imports
const employeeRoutes = require("./routes/employeeRoutes");
const personalRoutes = require("./routes/personalRoutes");
const jobRoutes = require("./routes/jobRoutes");
const compensationRoutes = require("./routes/compensationRoutes");
const complianceRoutes = require("./routes/complianceRoutes");
const accessRoutes = require("./routes/accessRoutes");
const trainingRoutes = require("./routes/trainingRoutes");
const probationRoutes = require("./routes/probationRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

// Route setup
app.use("/api/employees", employeeRoutes);
app.use("/api/employees/personal", personalRoutes);
app.use("/api/employees/job", jobRoutes);
app.use("/api/employees/compensation", compensationRoutes);
app.use("/api/employees/compliance", complianceRoutes);
app.use("/api/employees/access", accessRoutes);
app.use("/api/employees/training", trainingRoutes);
app.use("/api/employees/probation", probationRoutes);
app.use("/api/employees/review", reviewRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
