import mongoose from "mongoose";

const pricingPackageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    tagline: { type: String, required: true },
    category: { type: String, default: "Growth Retainer" },
    priceINR: { type: String, required: true },
    billingCycle: { type: String, default: "per month" },
    description: { type: String, required: true },
    features: { type: [String], default: [] },
    isPopular: { type: Boolean, default: false },
    ctaText: { type: String, default: "Choose Plan" },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const PricingPackage =
  mongoose.models.PricingPackage ||
  mongoose.model("PricingPackage", pricingPackageSchema);
export default PricingPackage;
