import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";

import studentRoutes from "./routes/studentRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/students", studentRoutes);
app.use("/api/courses", courseRoutes);

// Health
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "API is running!" });
});

// Start server
app.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`));
