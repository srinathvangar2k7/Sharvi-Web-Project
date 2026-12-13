import express from "express";
import rateLimit from "express-rate-limit";
import {
  createLead,
  listLeads,
  updateLead,
  deleteLead,
  getAdminDashboardStats,
} from "../controllers/leadController.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

const leadLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 15,
  message: { success: false, message: "Too many submissions. Please wait a few minutes." },
});

router.post("/", leadLimiter, createLead);
router.get("/stats", protect, requireAdmin, getAdminDashboardStats);
router.get("/", protect, requireAdmin, listLeads);
router.patch("/:id", protect, requireAdmin, updateLead);
router.delete("/:id", protect, requireAdmin, deleteLead);

export default router;
