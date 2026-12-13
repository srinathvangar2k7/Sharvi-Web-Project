import { asyncHandler } from "../middleware/errorMiddleware.js";
import { slugify } from "../utils/slugify.js";

export const createCrudController = (
  Model,
  {
    hasSlug = true,
    defaultSort = { order: 1, createdAt: -1 },
    publicFilter = {},
    searchFields = ["title", "name"],
  } = {}
) => {
  const listPublic = asyncHandler(async (req, res) => {
    const filter = { ...publicFilter };
    if (req.query.category && req.query.category !== "All") {
      filter.category = req.query.category;
    }
    if (req.query.featured === "true") {
      filter.featured = true;
    }
    if (req.query.search) {
      const regex = new RegExp(req.query.search.trim(), "i");
      filter.$or = searchFields.map((field) => ({ [field]: regex }));
    }

    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 0;
    const query = Model.find(filter).sort(defaultSort);
    if (limit > 0) query.limit(limit);

    const items = await query;
    res.json({ success: true, count: items.length, data: items });
  });

  const getBySlugOrId = asyncHandler(async (req, res) => {
    const { identifier } = req.params;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(identifier);
    const query = isObjectId ? { _id: identifier } : { slug: identifier.toLowerCase() };

    const item = await Model.findOne(query);
    if (!item) {
      res.status(404);
      throw new Error("Item not found");
    }

    res.json({ success: true, data: item });
  });

  const listAdmin = asyncHandler(async (_req, res) => {
    const items = await Model.find().sort(defaultSort);
    res.json({ success: true, count: items.length, data: items });
  });

  const createItem = asyncHandler(async (req, res) => {
    const payload = { ...req.body };
    if (hasSlug && !payload.slug) {
      payload.slug = slugify(payload.title || payload.name);
    }
    const created = await Model.create(payload);
    res.status(201).json({ success: true, data: created });
  });

  const updateItem = asyncHandler(async (req, res) => {
    const payload = { ...req.body };
    if (hasSlug && payload.slug) {
      payload.slug = slugify(payload.slug);
    }
    const updated = await Model.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      res.status(404);
      throw new Error("Item not found");
    }
    res.json({ success: true, data: updated });
  });

  const deleteItem = asyncHandler(async (req, res) => {
    const deleted = await Model.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404);
      throw new Error("Item not found");
    }
    res.json({ success: true, message: "Deleted successfully" });
  });

  return {
    listPublic,
    getBySlugOrId,
    listAdmin,
    createItem,
    updateItem,
    deleteItem,
  };
};
