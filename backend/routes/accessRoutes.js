const express = require("express");
const router = express.Router();
const db = require("../db");

const ensureColumns = () => {
  const columns = {
    email_access: "VARCHAR(100)",
    system_access: "VARCHAR(100)",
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
  const {email_access, system_access} = req.body;
  const sql = `UPDATE employees SET email_access=?, system_access=? WHERE id=?`;
  db.query(sql, [email_access, system_access, req.params.id], (err) => {
    if (err) return res.status(500).json({success: false, error: err});
    res.json({success: true});
  });
});

module.exports = router;
