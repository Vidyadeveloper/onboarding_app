const express = require("express");
const router = express.Router();
const db = require("../db");

const ensureColumns = () => {
  const columns = {
    tax_id: "VARCHAR(50)",
    ssn: "VARCHAR(20)",
    policy_agreement: "VARCHAR(20)",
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
  const {tax_id, ssn, policy_agreement} = req.body;
  const sql = `UPDATE employees SET tax_id=?, ssn=?, policy_agreement=? WHERE id=?`;
  db.query(sql, [tax_id, ssn, policy_agreement, req.params.id], (err) => {
    if (err) return res.status(500).json({success: false, error: err});
    res.json({success: true});
  });
});

module.exports = router;
