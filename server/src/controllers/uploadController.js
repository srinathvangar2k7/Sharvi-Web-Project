import { asyncHandler } from "../middleware/errorMiddleware.js";
import { uploadBufferToCloudinary } from "../config/cloudinary.js";

export const uploadMedia = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error("Please select an image file to upload.");
  }

  const folder = req.body.folder || "sharvi-digital";
  const result = await uploadBufferToCloudinary(req.file.buffer, folder);

  res.status(201).json({
    success: true,
    data: result,
  });
});
