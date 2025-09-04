import db from "../db.js";

// CREATE student
export const createStudent = async (req, res) => {
  const { name, email, course, year_level } = req.body;
  if (!name || !email || !course || !year_level)
    return res.status(400).json({ error: "All fields are required" });

  try {
    const [result] = await db.query(
      "INSERT INTO students (name, email, course, year_level) VALUES (?, ?, ?, ?)",
      [name, email, course, year_level]
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") return res.status(409).json({ error: "Email already exists" });
    res.status(500).json({ error: err.message });
  }
};

// READ all students
export const getStudents = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM students");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ student by ID
export const getStudentById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.query("SELECT * FROM students WHERE id = ?", [id]);
    if (rows.length === 0) return res.status(404).json({ error: "Student not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE student
export const updateStudent = async (req, res) => {
  const { id } = req.params;
  const { name, email, course, year_level } = req.body;
  try {
    const [result] = await db.query(
      "UPDATE students SET name=?, email=?, course=?, year_level=? WHERE id=?",
      [name, email, course, year_level, id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: "Student not found" });
    res.json({ id: parseInt(id), name, email, course, year_level });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE student
export const deleteStudent = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.query("DELETE FROM students WHERE id=?", [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Student deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
