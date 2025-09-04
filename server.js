import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import studentRoutes from "./routes/studentRoutes.js";  // note the .js extension
import db from "./db.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(cors());        // enables CORS for all origins
app.use(express.json()); // parse JSON
app.use(morgan("dev"));  // logs HTTP requests

// Mount routes
app.use("/api/students", studentRoutes);

// Health route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "API is running!" });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
