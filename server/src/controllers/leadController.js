import Lead from "../models/Lead.js";
import Service from "../models/Service.js";
import PortfolioProject from "../models/PortfolioProject.js";
import BlogPost from "../models/BlogPost.js";
import Testimonial from "../models/Testimonial.js";
import PricingPackage from "../models/PricingPackage.js";
import { asyncHandler } from "../middleware/errorMiddleware.js";
import { sendLeadEmails } from "../services/brevoService.js";
import { triggerN8nLeadWebhook } from "../services/n8nService.js";

export const createLead = asyncHandler(async (req, res) => {
  const {
    type = "contact",
    name,
    email,
    phone,
    company = "",
    location = "",
    serviceInterest = "",
    packageInterest = "",
    budgetRange = "",
    timeline = "",
    preferredDate = "",
    preferredTime = "",
    websiteUrl = "",
    message,
    sourcePage = "/",
  } = req.body;

  if (!name || !email || !phone || !message) {
    res.status(400);
    throw new Error("Please provide your name, email, phone number, and project details.");
  }

  const lead = await Lead.create({
    type,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    company: company.trim(),
    location: location.trim(),
    serviceInterest,
    packageInterest,
    budgetRange,
    timeline,
    preferredDate,
    preferredTime,
    websiteUrl,
    message: message.trim(),
    sourcePage,
  });

  // Trigger Brevo emails & n8n webhook asynchronously without blocking response failure
  const [emailStatus, n8nStatus] = await Promise.all([
    sendLeadEmails(lead),
    triggerN8nLeadWebhook(lead),
  ]);

  lead.automationStatus = {
    brevoAdminNotified: emailStatus.brevoAdminNotified,
    brevoClientConfirmed: emailStatus.brevoClientConfirmed,
    n8nTriggered: n8nStatus.triggered,
    lastError: [emailStatus.error, n8nStatus.error].filter(Boolean).join(" | "),
  };
  await lead.save();

  res.status(201).json({
    success: true,
    message: "Thank you! Your request has been received. Our team will reach out shortly.",
    data: {
      id: lead._id,
      type: lead.type,
      createdAt: lead.createdAt,
    },
  });
});

export const listLeads = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.type && req.query.type !== "all") {
    filter.type = req.query.type;
  }
  if (req.query.status && req.query.status !== "all") {
    filter.status = req.query.status;
  }

  const leads = await Lead.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, count: leads.length, data: leads });
});

export const updateLead = asyncHandler(async (req, res) => {
  const { status, adminNotes } = req.body;
  const lead = await Lead.findByIdAndUpdate(
    req.params.id,
    { ...(status && { status }), ...(adminNotes !== undefined && { adminNotes }) },
    { new: true, runValidators: true }
  );

  if (!lead) {
    res.status(404);
    throw new Error("Lead not found");
  }

  res.json({ success: true, data: lead });
});

export const deleteLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findByIdAndDelete(req.params.id);
  if (!lead) {
    res.status(404);
    throw new Error("Lead not found");
  }
  res.json({ success: true, message: "Lead removed" });
});

export const getAdminDashboardStats = asyncHandler(async (_req, res) => {
  const [
    totalLeads,
    newLeads,
    servicesCount,
    portfolioCount,
    blogCount,
    testimonialsCount,
    pricingCount,
    recentLeads,
  ] = await Promise.all([
    Lead.countDocuments(),
    Lead.countDocuments({ status: "new" }),
    Service.countDocuments(),
    PortfolioProject.countDocuments(),
    BlogPost.countDocuments(),
    Testimonial.countDocuments(),
    PricingPackage.countDocuments(),
    Lead.find().sort({ createdAt: -1 }).limit(6),
  ]);

  res.json({
    success: true,
    data: {
      counts: {
        totalLeads,
        newLeads,
        servicesCount,
        portfolioCount,
        blogCount,
        testimonialsCount,
        pricingCount,
      },
      recentLeads,
    },
  });
});
