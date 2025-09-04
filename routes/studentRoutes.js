import express from "express";
import {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} from "../controllers/studentController.js";

const router = express.Router();

router.post("/", createStudent);        // CREATE
router.get("/", getStudents);           // READ all
router.get("/:id", getStudentById);     // READ by ID
router.put("/:id", updateStudent);      // UPDATE
router.delete("/:id", deleteStudent);   // DELETE

export default router;
