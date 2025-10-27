const express = require("express");
const router = express.Router();
const db = require("../db");

// Auto-create columns for personal info
const ensureColumns = () => {
  const columns = {
    gender: "VARCHAR(10)",
    dob: "DATE",
    nationality: "VARCHAR(50)",
    marital_status: "VARCHAR(20)",
    contact: "VARCHAR(20)",
    address: "TEXT",
  };

  for (const [col, type] of Object.entries(columns)) {
    const sql = `ALTER TABLE employees ADD COLUMN IF NOT EXISTS ${col} ${type}`;
    db.query(sql, (err) => {
      if (err && !err.message.includes("Duplicate column")) {
        console.error(`❌ Error adding column ${col}:`, err.message);
      } else {
        console.log(`✅ Column ${col} ready`);
      }
    });
  }
};
ensureColumns();

// POST personal info
router.post("/", (req, res) => {
  const {
    name,
    gender,
    dob,
    nationality,
    marital_status,
    contact,
    email,
    address,
  } = req.body;

  const sql = `INSERT INTO employees 
    (name, gender, dob, nationality, marital_status, contact, email, address) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(
    sql,
    [name, gender, dob, nationality, marital_status, contact, email, address],
    (err, result) => {
      if (err) return res.status(500).json({error: err});
      res.json({success: true, employeeId: result.insertId});
    }
  );
});

module.exports = router;
