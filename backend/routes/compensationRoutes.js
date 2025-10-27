const express = require("express");
const router = express.Router();
const db = require("../db");

// Ensure compensation columns exist
const ensureColumns = () => {
  const columns = {
    salary: "DECIMAL(10,2)",
    bonus: "DECIMAL(10,2)",
    pay_frequency: "VARCHAR(20)",
  };
  for (const [col, type] of Object.entries(columns)) {
    const sql = `ALTER TABLE employees ADD COLUMN IF NOT EXISTS ${col} ${type}`;
    db.query(sql, (err) => {
      if (err && !err.message.includes("Duplicate column"))
        console.error(err.message);
    });
  }
};
ensureColumns();

router.put("/:id", (req, res) => {
  const {salary, bonus, pay_frequency} = req.body;
  const sql = `UPDATE employees SET salary=?, bonus=?, pay_frequency=? WHERE id=?`;
  db.query(sql, [salary, bonus, pay_frequency, req.params.id], (err) => {
    if (err) return res.status(500).json({success: false, error: err});
    res.json({success: true});
  });
});

module.exports = router;
