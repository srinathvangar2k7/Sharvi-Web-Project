import mongoose from "mongoose";

const metricSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    value: { type: String, required: true },
  },
  { _id: false }
);

const portfolioProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    clientName: { type: String, required: true, trim: true },
    industry: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    summary: { type: String, required: true },
    challenge: { type: String, required: true },
    solution: { type: String, required: true },
    results: { type: String, required: true },
    metrics: { type: [metricSchema], default: [] },
    servicesUsed: { type: [String], default: [] },
    deliverables: { type: [String], default: [] },
    thumbnailUrl: { type: String, default: "" },
    galleryImages: { type: [String], default: [] },
    liveUrl: { type: String, default: "" },
    duration: { type: String, default: "6 Weeks" },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
  },
  { timestamps: true }
);

const PortfolioProject =
  mongoose.models.PortfolioProject ||
  mongoose.model("PortfolioProject", portfolioProjectSchema);
export default PortfolioProject;
