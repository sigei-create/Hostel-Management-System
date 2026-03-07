import express from "express";
import { protect, admin } from "../middleware/authMiddleware.js";
import {
  getAdminDashboardSummary,
  getStudentDashboardSummary,
} from "../controllers/dashboardController.js";

const router = express.Router();

// Admin dashboard summary (requires admin)
router.get("/summary", protect, admin, getAdminDashboardSummary);

// Student dashboard summary (requires login, but not admin)
router.get("/student-summary", protect, getStudentDashboardSummary);

export default router;



