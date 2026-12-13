import SiteSettings from "../models/SiteSettings.js";
import { asyncHandler } from "../middleware/errorMiddleware.js";

export const DEFAULT_NAVBAR_ITEMS = [
  { label: "Home", path: "/", order: 1, isVisible: true, isButton: false, hasDropdown: false, dropdownSource: "none", children: [] },
  { label: "About", path: "/about", order: 2, isVisible: true, isButton: false, hasDropdown: false, dropdownSource: "none", children: [] },
  { label: "Services", path: "/services", order: 3, isVisible: true, isButton: false, hasDropdown: true, dropdownSource: "services", children: [] },
  { label: "Portfolio", path: "/portfolio", order: 4, isVisible: true, isButton: false, hasDropdown: false, dropdownSource: "none", children: [] },
  { label: "Process", path: "/process", order: 5, isVisible: true, isButton: false, hasDropdown: false, dropdownSource: "none", children: [] },
  { label: "Blog", path: "/blog", order: 6, isVisible: true, isButton: false, hasDropdown: false, dropdownSource: "none", children: [] },
  { label: "Contact", path: "/contact", order: 7, isVisible: true, isButton: false, hasDropdown: false, dropdownSource: "none", children: [] },
  { label: "Get a Quote", path: "/request-a-quote", order: 8, isVisible: true, isButton: true, hasDropdown: false, dropdownSource: "none", children: [] },
];

export const getSettings = asyncHandler(async (_req, res) => {
  let settings = await SiteSettings.findOne({ key: "primary" });
  if (!settings) {
    settings = await SiteSettings.create({
      key: "primary",
      navbarItems: DEFAULT_NAVBAR_ITEMS,
    });
  }
  res.json({ success: true, data: settings });
});

export const updateSettings = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  delete payload.key;

  const settings = await SiteSettings.findOneAndUpdate(
    { key: "primary" },
    { $set: payload },
    { new: true, upsert: true, runValidators: true }
  );

  res.json({ success: true, data: settings });
});
