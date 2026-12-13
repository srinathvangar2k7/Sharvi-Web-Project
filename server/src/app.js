import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import { connectDB } from "./config/db.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
import { createResourceRouter } from "./routes/resourceRouter.js";
import authRoutes from "./routes/authRoutes.js";
import settingsRoutes from "./routes/settingsRoutes.js";
import leadRoutes from "./routes/leadRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import sitemapRoutes from "./routes/sitemapRoutes.js";

import Service from "./models/Service.js";
import PortfolioProject from "./models/PortfolioProject.js";
import Testimonial from "./models/Testimonial.js";
import PricingPackage from "./models/PricingPackage.js";

const app = express();

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes("*")) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    credentials: true,
  })
);

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// Ensure MongoDB connection is active (helpful for serverless environments like Vercel)
app.use(async (req, _res, next) => {
  if (req.path === "/api/health") return next();
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    service: "Sharvi Digital Solutions API",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/settings", settingsRoutes);
app.use(
  "/api/services",
  createResourceRouter(Service, {
    defaultSort: { order: 1, createdAt: -1 },
    publicFilter: { isActive: true },
    searchFields: ["title", "shortDescription", "category"],
  })
);
app.use(
  "/api/portfolio",
  createResourceRouter(PortfolioProject, {
    defaultSort: { order: 1, createdAt: -1 },
    publicFilter: { isPublished: true },
    searchFields: ["title", "clientName", "industry", "category", "summary"],
  })
);
app.use("/api/blog", blogRoutes);
app.use(
  "/api/testimonials",
  createResourceRouter(Testimonial, {
    hasSlug: false,
    defaultSort: { order: 1, createdAt: -1 },
    publicFilter: { isPublished: true },
    searchFields: ["clientName", "companyName", "quote"],
  })
);
app.use(
  "/api/pricing",
  createResourceRouter(PricingPackage, {
    defaultSort: { order: 1, createdAt: -1 },
    publicFilter: { isActive: true },
    searchFields: ["name", "tagline", "category"],
  })
);
app.use("/api/leads", leadRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api", sitemapRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
