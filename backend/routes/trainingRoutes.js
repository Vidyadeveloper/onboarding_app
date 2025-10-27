const express = require("express");
const router = express.Router();
const db = require("../db");

const ensureColumns = () => {
  const columns = {
    training_assigned: "VARCHAR(100)",
    training_completion: "DATE",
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
  const {training_assigned, training_completion} = req.body;
  const sql = `UPDATE employees SET training_assigned=?, training_completion=? WHERE id=?`;
  db.query(
    sql,
    [training_assigned, training_completion, req.params.id],
    (err) => {
      if (err) return res.status(500).json({success: false, error: err});
      res.json({success: true});
    }
  );
});

module.exports = router;
