import express from "express";
import Service from "../models/Service.js";
import PortfolioProject from "../models/PortfolioProject.js";
import BlogPost from "../models/BlogPost.js";
import { asyncHandler } from "../middleware/errorMiddleware.js";

const router = express.Router();

const STATIC_ROUTES = [
  "/",
  "/about",
  "/services",
  "/portfolio",
  "/process",
  "/industries",
  "/why-choose-us",
  "/testimonials",
  "/pricing",
  "/blog",
  "/contact",
  "/request-a-quote",
  "/book-consultation",
  "/privacy-policy",
  "/terms-and-conditions",
];

router.get(
  "/sitemap.xml",
  asyncHandler(async (_req, res) => {
    const siteUrl = (process.env.CLIENT_URL || "https://sharvidigitalsolutions.com").replace(
      /\/$/,
      ""
    );

    const [services, projects, posts] = await Promise.all([
      Service.find({ isActive: true }).select("slug updatedAt"),
      PortfolioProject.find({ isPublished: true }).select("slug updatedAt"),
      BlogPost.find({ isPublished: true }).select("slug updatedAt"),
    ]);

    const urls = [
      ...STATIC_ROUTES.map((route) => ({
        loc: `${siteUrl}${route}`,
        priority: route === "/" ? "1.0" : "0.8",
      })),
      ...services.map((s) => ({
        loc: `${siteUrl}/services/${s.slug}`,
        lastmod: s.updatedAt?.toISOString(),
        priority: "0.85",
      })),
      ...projects.map((p) => ({
        loc: `${siteUrl}/portfolio/${p.slug}`,
        lastmod: p.updatedAt?.toISOString(),
        priority: "0.85",
      })),
      ...posts.map((b) => ({
        loc: `${siteUrl}/blog/${b.slug}`,
        lastmod: b.updatedAt?.toISOString(),
        priority: "0.75",
      })),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ""}
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

    res.header("Content-Type", "application/xml");
    res.send(xml);
  })
);

export default router;
