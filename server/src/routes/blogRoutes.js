import express from "express";
import BlogPost from "../models/BlogPost.js";
import { createCrudController } from "../controllers/crudFactory.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";
import { asyncHandler } from "../middleware/errorMiddleware.js";

const router = express.Router();
const controller = createCrudController(BlogPost, {
  defaultSort: { publishedAt: -1, createdAt: -1 },
  publicFilter: { isPublished: true },
  searchFields: ["title", "excerpt", "category", "tags"],
});

router.get("/", controller.listPublic);
router.get("/admin/all", protect, requireAdmin, controller.listAdmin);

router.get(
  "/:identifier",
  asyncHandler(async (req, res) => {
    const { identifier } = req.params;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(identifier);
    const query = isObjectId ? { _id: identifier } : { slug: identifier.toLowerCase() };

    const post = await BlogPost.findOneAndUpdate(
      query,
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!post) {
      res.status(404);
      throw new Error("Article not found");
    }
    res.json({ success: true, data: post });
  })
);

router.post("/", protect, requireAdmin, controller.createItem);
router.put("/:id", protect, requireAdmin, controller.updateItem);
router.delete("/:id", protect, requireAdmin, controller.deleteItem);

export default router;
