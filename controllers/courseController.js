// controllers/courseController.js
import db from "../db.js";

// CREATE a course
export const createCourse = async (req, res) => {
  try {
    const { code, title, units } = req.body;

    if (!code || !title || !units) {
      return res.status(400).json({ error: "Code, title, and units are required" });
    }

    const [result] = await db.execute(
      "INSERT INTO courses (code, title, units) VALUES (?, ?, ?)",
      [code, title, units]
    );

    const [course] = await db.execute(
      "SELECT * FROM courses WHERE id = ?",
      [result.insertId]
    );

    res.status(201).json(course[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ all courses
export const getCourses = async (req, res) => {
  try {
    const [courses] = await db.execute("SELECT * FROM courses");
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ course by ID
export const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    const [course] = await db.execute("SELECT * FROM courses WHERE id = ?", [id]);
    if (!course[0]) return res.status(404).json({ error: "Course not found" });
    res.json(course[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE course
export const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { code, title, units } = req.body;
    await db.execute(
      "UPDATE courses SET code = ?, title = ?, units = ? WHERE id = ?",
      [code, title, units, id]
    );
    const [course] = await db.execute("SELECT * FROM courses WHERE id = ?", [id]);
    res.json(course[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE course
export const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute("DELETE FROM courses WHERE id = ?", [id]);
    res.json({ message: "Course deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
