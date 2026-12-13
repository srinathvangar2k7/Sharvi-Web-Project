import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["contact", "quote", "consultation"],
      required: true,
      default: "contact",
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    company: { type: String, default: "", trim: true },
    location: { type: String, default: "", trim: true },
    serviceInterest: { type: String, default: "" },
    packageInterest: { type: String, default: "" },
    budgetRange: { type: String, default: "" },
    timeline: { type: String, default: "" },
    preferredDate: { type: String, default: "" },
    preferredTime: { type: String, default: "" },
    websiteUrl: { type: String, default: "" },
    message: { type: String, required: true },
    sourcePage: { type: String, default: "/" },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "proposal_sent", "won", "archived"],
      default: "new",
    },
    adminNotes: { type: String, default: "" },
    automationStatus: {
      brevoAdminNotified: { type: Boolean, default: false },
      brevoClientConfirmed: { type: Boolean, default: false },
      n8nTriggered: { type: Boolean, default: false },
      lastError: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

const Lead = mongoose.models.Lead || mongoose.model("Lead", leadSchema);
export default Lead;
