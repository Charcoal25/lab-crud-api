import express from "express";
import {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse
} from "../controllers/courseController.js";

const router = express.Router();

router.post("/", createCourse);       // CREATE
router.get("/", getCourses);          // READ all
router.get("/:id", getCourseById);    // READ by ID
router.put("/:id", updateCourse);     // UPDATE
router.delete("/:id", deleteCourse);  // DELETE

export default router;
