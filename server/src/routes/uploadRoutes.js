import express from "express";
import { uploadMedia } from "../controllers/uploadController.js";
import { uploadImage } from "../middleware/uploadMiddleware.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, requireAdmin, uploadImage.single("image"), uploadMedia);

export default router;
