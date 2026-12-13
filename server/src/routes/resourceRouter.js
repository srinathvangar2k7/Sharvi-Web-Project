import express from "express";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";
import { createCrudController } from "../controllers/crudFactory.js";

export const createResourceRouter = (Model, options = {}) => {
  const router = express.Router();
  const controller = createCrudController(Model, options);

  router.get("/", controller.listPublic);
  router.get("/admin/all", protect, requireAdmin, controller.listAdmin);
  router.get("/:identifier", controller.getBySlugOrId);

  router.post("/", protect, requireAdmin, controller.createItem);
  router.put("/:id", protect, requireAdmin, controller.updateItem);
  router.delete("/:id", protect, requireAdmin, controller.deleteItem);

  return router;
};
