const express = require("express");
const router = express.Router();
const db = require("../db");

const ensureColumns = () => {
  const columns = {
    probation_period: "INT",
    probation_review: "DATE",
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
  const {probation_period, probation_review} = req.body;
  const sql = `UPDATE employees SET probation_period=?, probation_review=? WHERE id=?`;
  db.query(sql, [probation_period, probation_review, req.params.id], (err) => {
    if (err) return res.status(500).json({success: false, error: err});
    res.json({success: true});
  });
});

module.exports = router;
