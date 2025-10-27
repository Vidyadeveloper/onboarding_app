const express = require("express");
const router = express.Router();
const db = require("../db");

// Auto-create job columns if not exist
const ensureJobColumns = () => {
  const columns = {
    job_title: "VARCHAR(100)",
    department: "VARCHAR(50)",
    manager: "VARCHAR(50)",
    employment_type: "VARCHAR(20)",
    join_date: "DATE",
  };

  for (const [col, type] of Object.entries(columns)) {
    const sql = `ALTER TABLE employees ADD COLUMN IF NOT EXISTS ${col} ${type}`;
    db.query(sql, (err) => {
      if (err && !err.message.includes("Duplicate column"))
        console.error(err.message);
    });
  }
};
ensureJobColumns();

// PUT route to update job info
router.put("/:id", (req, res) => {
  const {job_title, department, manager, employment_type, join_date} = req.body;

  const sql = `UPDATE employees SET job_title=?, department=?, manager=?, employment_type=?, join_date=? WHERE id=?`;
  db.query(
    sql,
    [job_title, department, manager, employment_type, join_date, req.params.id],
    (err) => {
      if (err) return res.status(500).json({success: false, error: err});
      res.json({success: true});
    }
  );
});

module.exports = router;
