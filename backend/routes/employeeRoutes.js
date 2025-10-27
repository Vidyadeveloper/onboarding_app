const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all employees
router.get("/", (req, res) => {
  const sql = "SELECT * FROM employees";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({error: err});
    res.json(results);
  });
});

// POST add employee
router.post("/", (req, res) => {
  const {name, department, email, join_date, status} = req.body;
  const sql =
    "INSERT INTO employees (name, department, email, join_date, status) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, department, email, join_date, status], (err, result) => {
    if (err) return res.status(500).json({error: err});
    res.json({message: "Employee added successfully", id: result.insertId});
  });
});

// DELETE employee
router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM employees WHERE id = ?";
  db.query(sql, [req.params.id], (err) => {
    if (err) return res.status(500).json({error: err});
    res.json({message: "Employee deleted successfully"});
  });
});

// UPDATE employee
router.put("/:id", (req, res) => {
  const {name, department, email, join_date, status} = req.body;
  const sql =
    "UPDATE employees SET name=?, department=?, email=?, join_date=?, status=? WHERE id=?";
  db.query(
    sql,
    [name, department, email, join_date, status, req.params.id],
    (err) => {
      if (err) return res.status(500).json({error: err});
      res.json({message: "Employee updated successfully"});
    }
  );
});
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

// Call once at the top of the file
ensureColumns();
router.post("/personal", (req, res) => {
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
