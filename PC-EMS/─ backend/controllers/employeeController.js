const db = require('../config/db');
const { v4: uuidv4 } = require('uuid');

exports.createEmployee = (req, res) => {
  const id = uuidv4();
  const data = { ...req.body };
  const certificate = req.file ? req.file.path : null;

  db.query(
    `INSERT INTO employees 
    (id, personal_number, full_name, national_id, department, certificate_path) 
    VALUES (?, ?, ?, ?, ?, ?)`,
    [id, data.personal_number, data.full_name, data.national_id, data.department, certificate],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Employee submitted successfully" });
    }
  );
};

exports.getAllEmployees = (req, res) => {
  db.query("SELECT * FROM employees", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};