import mongoose from "mongoose";

const navChildSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    path: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
  },
  { _id: false }
);

const navItemSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    path: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
    isButton: { type: Boolean, default: false },
    hasDropdown: { type: Boolean, default: false },
    dropdownSource: {
      type: String,
      enum: ["none", "services", "custom"],
      default: "none",
    },
    children: { type: [navChildSchema], default: [] },
  },
  { _id: false }
);

const siteSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "primary",
      unique: true,
    },
    businessName: {
      type: String,
      default: "Sharvi Digital Solutions",
    },
    tagline: {
      type: String,
      default: "Your Digital Growth Partner.",
    },
    slogan: {
      type: String,
      default: "Take Your Business Online.",
    },
    location: {
      type: String,
      default: "Narayangaon, Maharashtra, India.",
    },
    phone: {
      type: String,
      default: "+91 89994 13686",
    },
    whatsappNumber: {
      type: String,
      default: "918999413686",
    },
    email: {
      type: String,
      default: "hello@sharvidigitalsolutions.com",
    },
    logoUrl: {
      type: String,
      default: "",
    },
    navbarItems: {
      type: [navItemSchema],
      default: [],
    },
    hero: {
      badge: { type: String, default: "Your Digital Growth Partner" },
      headline: {
        type: String,
        default: "Grow Your Business.\nBuild Your Digital Future.",
      },
      supportingText: {
        type: String,
        default:
          "We help businesses build a powerful online presence through creative branding, digital marketing, smart technology and result-driven digital solutions.",
      },
      primaryCtaText: { type: String, default: "Let's Grow Together" },
      primaryCtaLink: { type: String, default: "/request-a-quote" },
      secondaryCtaText: { type: String, default: "View Our Work" },
      secondaryCtaLink: { type: String, default: "/portfolio" },
    },
    socialLinks: {
      instagram: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      facebook: { type: String, default: "" },
      youtube: { type: String, default: "" },
    },
    seo: {
      defaultTitle: {
        type: String,
        default: "Sharvi Digital Solutions | Your Digital Growth Partner",
      },
      defaultDescription: {
        type: String,
        default:
          "Full-service digital marketing, web development, branding, SEO, and automation agency in Narayangaon, Maharashtra.",
      },
      ga4MeasurementId: { type: String, default: "" },
      gscVerificationCode: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

const SiteSettings =
  mongoose.models.SiteSettings || mongoose.model("SiteSettings", siteSettingsSchema);
export default SiteSettings;
