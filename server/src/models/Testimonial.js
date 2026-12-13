import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: true, trim: true },
    clientRole: { type: String, required: true, trim: true },
    companyName: { type: String, required: true, trim: true },
    industry: { type: String, default: "" },
    quote: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    avatarUrl: { type: String, default: "" },
    projectType: { type: String, default: "" },
    featured: { type: Boolean, default: true },
    isPublished: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Testimonial =
  mongoose.models.Testimonial || mongoose.model("Testimonial", testimonialSchema);
export default Testimonial;
