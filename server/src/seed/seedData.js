import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";
import SiteSettings from "../models/SiteSettings.js";
import Service from "../models/Service.js";
import PortfolioProject from "../models/PortfolioProject.js";
import BlogPost from "../models/BlogPost.js";
import Testimonial from "../models/Testimonial.js";
import PricingPackage from "../models/PricingPackage.js";
import { DEFAULT_NAVBAR_ITEMS } from "../controllers/settingsController.js";

dotenv.config();

const SERVICES_DATA = [
  {
    title: "Website Design & Full-Stack Development",
    slug: "web-design-development",
    category: "Web & Technology",
    shortDescription:
      "Fast, conversion-focused websites and custom MERN web applications engineered to turn visitors into enquiries.",
    fullDescription:
      "Your website is your 24/7 digital flagship. We design and engineer responsive, lightning-fast websites, landing pages, and custom MERN stack platforms tailored for credibility, speed, and measurable lead generation.",
    icon: "Globe",
    coverImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    deliverables: [
      "Custom UI/UX Wireframes & High-Fidelity Design",
      "Responsive React / MERN Stack Build",
      "Technical SEO & Core Web Vitals Optimization",
      "Lead Capture Forms with WhatsApp & Email Alerts",
      "Admin CMS Integration & Analytics Setup",
    ],
    benefits: [
      "Sub-2-second page load performance on mobile",
      "Clear conversion architecture tailored to your buyers",
      "Scalable architecture built without bloated templates",
    ],
    techStack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Cloudinary"],
    processSteps: [
      { title: "Discovery & Sitemap", description: "Aligning business goals, buyer journeys, and content structure." },
      { title: "UI/UX Prototyping", description: "Designing clean, high-trust interfaces with brand consistency." },
      { title: "Full-Stack Engineering", description: "Building fast frontend views backed by secure APIs and CMS." },
      { title: "QA, Speed & Launch", description: "Testing across devices, setting up GA4, GSC, and going live." },
    ],
    faqs: [
      {
        question: "How long does a custom business website take?",
        answer: "Most corporate and lead-generation websites launch within 2 to 4 weeks depending on content readiness and custom features.",
      },
      {
        question: "Will I be able to edit text and portfolio items myself?",
        answer: "Yes. Every dynamic website we build includes a clean Admin CMS to update services, blogs, projects, and enquiries.",
      },
    ],
    startingPrice: "₹24,999",
    timeline: "2–4 Weeks",
    featured: true,
    order: 1,
    isActive: true,
    seoTitle: "Website Design & Development | Sharvi Digital Solutions",
    seoDescription: "Custom business websites and MERN stack web applications built for speed and conversions.",
  },
  {
    title: "Performance Marketing & Paid Ads",
    slug: "performance-marketing-paid-ads",
    category: "Digital Marketing",
    shortDescription:
      "ROI-driven Meta Ads and Google Search campaigns built to generate qualified local and regional leads.",
    fullDescription:
      "Stop burning ad budgets on vanity clicks. We structure full-funnel Meta (Instagram & Facebook) and Google Ads campaigns backed by persuasive creatives, local geo-targeting, and conversion tracking.",
    icon: "TrendingUp",
    coverImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    deliverables: [
      "Meta & Google Ads Account Architecture",
      "Ad Creative & Copywriting Studio",
      "Landing Page & WhatsApp Funnel Integration",
      "Pixel, Conversions API & GA4 Tracking",
      "Bi-Weekly ROI & Cost-Per-Lead Reporting",
    ],
    benefits: [
      "Predictable cost per qualified enquiry",
      "Hyper-local targeting across Maharashtra and pan-India",
      "Continuous A/B testing on hooks, audiences, and offers",
    ],
    techStack: ["Meta Ads Manager", "Google Ads", "GA4", "Tag Manager", "Looker Studio"],
    processSteps: [
      { title: "Offer & Funnel Audit", description: "Refining your service hook and lead capture destination." },
      { title: "Creative Production", description: "Crafting scroll-stopping static and reel ad creatives." },
      { title: "Campaign Launch", description: "Deploying structured prospecting and retargeting ad sets." },
      { title: "Scale Winners", description: "Cutting wasted spend and scaling high-ROI campaigns weekly." },
    ],
    faqs: [
      {
        question: "What minimum ad budget should we start with?",
        answer: "For local and regional businesses, we typically recommend starting at ₹15,000–₹25,000/month in ad spend to gather meaningful optimization data.",
      },
    ],
    startingPrice: "₹14,999/mo",
    timeline: "Ongoing Growth",
    featured: true,
    order: 2,
    isActive: true,
    seoTitle: "Performance Marketing & Paid Ads | Sharvi Digital Solutions",
    seoDescription: "Targeted Meta and Google Ads management to drive qualified business leads.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    slug: "search-engine-optimization",
    category: "Digital Marketing",
    shortDescription:
      "Rank higher on Google Search and Google Maps so high-intent customers find your business organically.",
    fullDescription:
      "Organic search delivers the highest-trust traffic over time. From Local SEO and Google Business Profile domination in Narayangaon & Pune to technical site architecture and authority content, we build compounding search visibility.",
    icon: "Search",
    coverImage:
      "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=1200&q=80",
    deliverables: [
      "Comprehensive Technical & On-Page SEO Audit",
      "Keyword & Competitor Opportunity Mapping",
      "Google Business Profile Optimization",
      "Schema Markup & XML Sitemap Configuration",
      "Monthly Search Console Ranking Reports",
    ],
    benefits: [
      "Long-term lead flow without paying for every click",
      "Higher visibility in local map packs and 'near me' searches",
      "Clean, crawlable structure built for Google Search Console",
    ],
    techStack: ["Google Search Console", "GA4", "Schema.org", "PageSpeed Insights"],
    processSteps: [
      { title: "Technical Baseline", description: "Fixing crawl errors, indexation, metadata, and speed." },
      { title: "Keyword Architecture", description: "Mapping buyer-intent keywords to dedicated service pages." },
      { title: "Content & Local Signals", description: "Publishing authoritative guides and optimizing local citations." },
      { title: "Measure & Refine", description: "Tracking impressions, clicks, and ranking gains monthly." },
    ],
    faqs: [
      {
        question: "When do SEO results typically become visible?",
        answer: "Local SEO improvements often appear within 4–8 weeks, while competitive organic keyword rankings compound significantly over 3–6 months.",
      },
    ],
    startingPrice: "₹12,999/mo",
    timeline: "3–6 Months",
    featured: true,
    order: 3,
    isActive: true,
    seoTitle: "Local & Technical SEO Services | Sharvi Digital Solutions",
    seoDescription: "Dominate Google Search and Maps with technical and local SEO strategies.",
  },
  {
    title: "Creative Branding & Visual Identity",
    slug: "branding-visual-identity",
    category: "Branding & Design",
    shortDescription:
      "Memorable logos, brand guidelines, packaging, and marketing collaterals that command market trust.",
    fullDescription:
      "Customers judge credibility within seconds. We craft cohesive brand identities—from primary logos and color systems to corporate stationery, brochures, and promotional campaign visuals.",
    icon: "Palette",
    coverImage:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
    deliverables: [
      "Primary & Secondary Brand Logo Suite",
      "Color Palette, Typography & Brand Guidelines",
      "Business Cards, Letterheads & Company Profile PDF",
      "Social Media & Print Promotional Templates",
      "Print-Ready & Vector Source Files",
    ],
    benefits: [
      "Instant visual consistency across print and digital touchpoints",
      "Premium brand perception that supports higher pricing",
      "Ready-to-use templates for fast internal marketing",
    ],
    techStack: ["Illustrator", "Figma", "Photoshop", "Brand Systems"],
    processSteps: [
      { title: "Brand Positioning", description: "Defining your audience, values, and visual territory." },
      { title: "Concept Exploration", description: "Presenting curated identity directions and mark concepts." },
      { title: "Identity System", description: "Building typography, color tokens, and real-world mockups." },
      { title: "Asset Handover", description: "Delivering complete vector, web, and print asset kits." },
    ],
    faqs: [
      {
        question: "Do we receive full vector source files?",
        answer: "Yes, every branding project includes SVG, EPS, PDF, and high-resolution PNG exports.",
      },
    ],
    startingPrice: "₹18,000",
    timeline: "1–3 Weeks",
    featured: true,
    order: 4,
    isActive: true,
    seoTitle: "Creative Branding & Logo Design | Sharvi Digital Solutions",
    seoDescription: "Strategic logo design, brand identity systems, and corporate collaterals.",
  },
  {
    title: "Social Media Management & Content",
    slug: "social-media-management",
    category: "Digital Marketing",
    shortDescription:
      "Consistent storytelling, reels, carousels, and community engagement that keep your brand top-of-mind.",
    fullDescription:
      "Build authority and genuine audience connection across Instagram, LinkedIn, and Facebook. We handle content calendars, graphic design, short-form video scripting, and monthly insights.",
    icon: "Share2",
    coverImage:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80",
    deliverables: [
      "Monthly Content Strategy & Calendar",
      "12–20 Branded Posts, Carousels & Reel Edits",
      "Caption Copywriting & Hashtag Research",
      "Profile Bio & Highlight Optimization",
      "Monthly Reach & Engagement Analytics",
    ],
    benefits: [
      "Zero stress maintaining consistent brand presence",
      "Educates and warms up prospects before they enquire",
      "Aligned with seasonal offers and local campaigns",
    ],
    techStack: ["Instagram", "LinkedIn", "Facebook", "Premiere Pro", "Figma"],
    processSteps: [
      { title: "Content Pillars", description: "Establishing themes that showcase expertise and trust." },
      { title: "Monthly Batching", description: "Designing visuals and scripts ahead of schedule for approval." },
      { title: "Scheduled Publishing", description: "Posting at optimal engagement windows." },
      { title: "Insights Review", description: "Doubling down on formats that drive saves, shares, and DMs." },
    ],
    faqs: [
      {
        question: "Do we review content before it goes live?",
        answer: "Always. You approve the monthly calendar and creatives in advance before anything is published.",
      },
    ],
    startingPrice: "₹11,999/mo",
    timeline: "Monthly Retainer",
    featured: false,
    order: 5,
    isActive: true,
    seoTitle: "Social Media Marketing Agency | Sharvi Digital Solutions",
    seoDescription: "End-to-end Instagram, LinkedIn, and Facebook content creation and growth management.",
  },
  {
    title: "Business Automation, CRM & WhatsApp Funnels",
    slug: "business-automation-n8n",
    category: "Web & Technology",
    shortDescription:
      "Automate lead capture, instant WhatsApp follow-ups, email nurturing, and CRM workflows with n8n & APIs.",
    fullDescription:
      "Speed-to-lead wins deals. We connect your website forms, Meta lead ads, Brevo email sequences, Google Sheets, and WhatsApp notifications using n8n workflows so no enquiry ever slips through the cracks.",
    icon: "Workflow",
    coverImage:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    deliverables: [
      "Custom n8n Workflow Architecture",
      "Instant Brevo Transactional & Drip Emails",
      "WhatsApp Enquiry Routing & Auto-Alerts",
      "Lead Pipeline Sync to CRM / Google Sheets",
      "Webhook Error Handling & Monitoring",
    ],
    benefits: [
      "Respond to leads in seconds instead of hours",
      "Eliminate manual copy-pasting between tools",
      "Full visibility on every incoming business enquiry",
    ],
    techStack: ["n8n", "Brevo API", "Webhooks", "Node.js", "WhatsApp Business"],
    processSteps: [
      { title: "Workflow Mapping", description: "Auditing where leads enter and where manual bottlenecks happen." },
      { title: "API & Webhook Setup", description: "Connecting forms, email, CRM, and notification channels." },
      { title: "End-to-End Testing", description: "Verifying fallback handling and payload security." },
      { title: "Handover & Docs", description: "Providing clear operational guides for your team." },
    ],
    faqs: [
      {
        question: "Can this integrate with our existing website or ad campaigns?",
        answer: "Yes. We connect custom MERN apps, WordPress forms, Meta Lead Ads, and Google Forms into unified n8n pipelines.",
      },
    ],
    startingPrice: "₹19,999",
    timeline: "1–2 Weeks",
    featured: true,
    order: 6,
    isActive: true,
    seoTitle: "Business & Marketing Automation | Sharvi Digital Solutions",
    seoDescription: "n8n workflow automation, Brevo email systems, and WhatsApp lead routing.",
  },
];

const PORTFOLIO_DATA = [
  {
    title: "Sahyadri Agro Exports — Global B2B Web Platform & Lead Engine",
    slug: "sahyadri-agro-exports-b2b-platform",
    clientName: "Sahyadri Agro Exports",
    industry: "Agriculture & Exports",
    category: "Web & Technology",
    summary:
      "Redesigned a legacy brochure site into a high-trust B2B export showcase with automated buyer RFQ capture and WhatsApp routing.",
    challenge:
      "International and domestic wholesale buyers struggled to find product grading specs, harvest calendars, and reliable contact channels on mobile.",
    solution:
      "We engineered a fast React & Node.js portal with structured crop catalogs, instant quote request forms connected to Brevo & n8n, and technical SEO schema.",
    results:
      "Within 90 days of launch, qualified wholesale buyer enquiries increased by 3.4x while bounce rate dropped below 32%.",
    metrics: [
      { label: "Qualified B2B Leads", value: "+240%" },
      { label: "Mobile PageSpeed", value: "97/100" },
      { label: "Avg. Quote Turnaround", value: "< 5 mins" },
    ],
    servicesUsed: ["Website Design & Full-Stack Development", "Search Engine Optimization (SEO)", "Business Automation"],
    deliverables: ["Custom Web App", "Product Catalog CMS", "RFQ Automation", "Technical SEO"],
    thumbnailUrl:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    ],
    liveUrl: "https://sharvidigitalsolutions.com",
    duration: "5 Weeks",
    featured: true,
    order: 1,
    isPublished: true,
  },
  {
    title: "Niramay Multispeciality Clinic — Local SEO & Appointment Funnel",
    slug: "niramay-clinic-local-seo-appointments",
    clientName: "Niramay Healthcare",
    industry: "Healthcare",
    category: "Digital Marketing",
    summary:
      "Scaled daily patient appointment bookings across Junnar & Narayangaon through Local SEO, Google Maps, and targeted search ads.",
    challenge:
      "Despite strong word-of-mouth, the clinic had low Google Map visibility and zero online appointment booking experience.",
    solution:
      "We rebuilt their service landing pages, optimized their Google Business Profile categories and citations, and deployed high-intent local Search Ads.",
    results:
      "Ranked #1–#2 across 14 high-intent local medical keywords and added 180+ monthly online consultation requests.",
    metrics: [
      { label: "Monthly Patient Calls", value: "+185%" },
      { label: "Top-3 Map Rankings", value: "14 Keywords" },
      { label: "Cost Per Booking", value: "₹68" },
    ],
    servicesUsed: ["Search Engine Optimization (SEO)", "Performance Marketing & Paid Ads", "Website Design"],
    deliverables: ["Local SEO Overhaul", "Google Maps Optimization", "Consultation Booking Flow"],
    thumbnailUrl:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    ],
    duration: "3 Months",
    featured: true,
    order: 2,
    isPublished: true,
  },
  {
    title: "Vedaant Infra Developers — Brand Identity & Real Estate Launch",
    slug: "vedaant-infra-brand-and-lead-campaign",
    clientName: "Vedaant Infra",
    industry: "Real Estate",
    category: "Branding & Design",
    summary:
      "Crafted a luxury visual identity, project microsite, and Meta Lead Ads campaign for a flagship residential plotting & villa project.",
    challenge:
      "Launching a new township required immediate buyer trust and steady weekend site-visit bookings from Pune & Nashik highway corridors.",
    solution:
      "Designed a crisp brand identity, interactive floor-plan microsite, and geo-fenced Meta reel campaigns feeding directly into their sales CRM.",
    results:
      "Generated 420+ verified buyer leads and 64 scheduled site visits in the first 45 days of campaign launch.",
    metrics: [
      { label: "Verified Buyer Leads", value: "420+" },
      { label: "Site Visits Booked", value: "64" },
      { label: "Campaign ROAS", value: "6.2x" },
    ],
    servicesUsed: ["Creative Branding & Visual Identity", "Performance Marketing & Paid Ads"],
    deliverables: ["Brand Identity Kit", "Project Brochure", "Landing Page", "Meta Ad Creatives"],
    thumbnailUrl:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    ],
    duration: "6 Weeks",
    featured: true,
    order: 3,
    isPublished: true,
  },
  {
    title: "Pragati Academy — Admissions Automation & Digital Presence",
    slug: "pragati-academy-admissions-automation",
    clientName: "Pragati Coaching Academy",
    industry: "Education",
    category: "Web & Technology",
    summary:
      "Unified student enquiry capture, automated brochure delivery via Brevo, and counselor notifications using n8n.",
    challenge:
      "Admission counsellors were losing 35% of prospective student enquiries during peak admission season due to manual spreadsheet tracking.",
    solution:
      "Implemented a streamlined course portal with automated instant email brochures, WhatsApp counselor alerts, and lead status tracking.",
    results:
      "Cut enquiry response time from 18 hours to under 2 minutes and boosted batch enrollments by 48%.",
    metrics: [
      { label: "Enrollment Growth", value: "+48%" },
      { label: "Response Time", value: "< 2 mins" },
      { label: "Follow-up Rate", value: "100%" },
    ],
    servicesUsed: ["Business Automation, CRM & WhatsApp Funnels", "Website Design & Full-Stack Development"],
    deliverables: ["Course Portal", "n8n Automation", "Brevo Email Sequences"],
    thumbnailUrl:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    ],
    duration: "4 Weeks",
    featured: false,
    order: 4,
    isPublished: true,
  },
];

const BLOG_DATA = [
  {
    title: "How Local Businesses in Maharashtra Can Dominate Google Maps in 2026",
    slug: "dominate-google-maps-local-seo-maharashtra",
    excerpt:
      "A practical blueprint for service businesses in Narayangaon, Pune, and tier-2 cities to capture high-intent 'near me' searches.",
    content: `Local search is often the highest-converting digital channel for regional businesses. When someone searches for a clinic, agency, restaurant, or supplier nearby, Google's Local Map Pack appears above organic listings.

## 1. Complete and Verify Your Google Business Profile
Ensure your business name, primary category, service areas, and WhatsApp/phone number are 100% consistent across your website and directories.

## 2. Build Dedicated Location & Service Pages
Instead of stuffing all services onto one generic homepage, create clear, fast-loading pages for each core service with structured schema markup.

## 3. Consistent Customer Reviews & Visual Proof
Encourage happy clients to leave specific reviews mentioning the service delivered. Pair this with real project photography uploaded monthly.

## 4. Connect Fast Lead Capture
Ranking is half the equation—make sure visitors can call, WhatsApp, or request a quote in two taps on mobile.`,
    coverImage:
      "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=1200&q=80",
    category: "SEO & Growth",
    tags: ["Local SEO", "Google Maps", "Lead Generation"],
    authorName: "Sharvi Strategy Desk",
    authorRole: "SEO & Growth Lead",
    readTime: "5 min read",
    isPublished: true,
    featured: true,
  },
  {
    title: "Why Slow Template Websites Cost You 60% of Your Paid Ad Leads",
    slug: "why-slow-websites-cost-paid-ad-leads",
    excerpt:
      "Running Meta or Google Ads to a sluggish website wastes budget. Learn what makes a modern MERN landing experience convert.",
    content: `Many businesses invest ₹30,000+ per month in Meta or Google Ads while sending all that traffic to an outdated, slow-loading webpage.

## Speed Directly Impacts Cost Per Click & Conversion
Every additional second of mobile load delay drops conversion rates sharply. Clean React + Tailwind interfaces backed by optimized CDN media deliver instant first impressions.

## Clarity Over Clutter
Visitors decide within five seconds whether you understand their problem. Lead with a crisp value proposition, social proof, and a frictionless CTA.

## Always Connect Tracking & Automation
Pair every landing page with Google Analytics 4 events, Meta Pixel, and instant WhatsApp/email notifications so your sales team responds while intent is hot.`,
    coverImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    category: "Web & Technology",
    tags: ["Web Performance", "CRO", "MERN Stack"],
    authorName: "Sharvi Engineering Team",
    authorRole: "Full-Stack Architecture",
    readTime: "4 min read",
    isPublished: true,
    featured: true,
  },
  {
    title: "Automating Client Enquiries with n8n, Brevo & WhatsApp",
    slug: "automating-client-enquiries-n8n-brevo-whatsapp",
    excerpt:
      "How smart workflow automation helps growing teams reply to every website enquiry in under 60 seconds.",
    content: `Response speed is one of the strongest predictors of closing B2B and service leads. Yet most teams still check form submissions once a day.

## The Modern Lead Pipeline
1. A prospect submits a Quote or Consultation request on your website.
2. Your backend validates and stores the lead in MongoDB Atlas.
3. Brevo immediately sends a branded confirmation email to the prospect and an alert to your team.
4. n8n triggers downstream automations—logging the lead to your CRM, alerting your sales desk, and queuing follow-up reminders.

With reliable automation in place, your agency or business delivers enterprise responsiveness from day one.`,
    coverImage:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    category: "Automation",
    tags: ["n8n", "Brevo", "CRM Automation"],
    authorName: "Sharvi Automation Lab",
    authorRole: "Systems & Integration",
    readTime: "6 min read",
    isPublished: true,
    featured: false,
  },
  {
    title: "Brand Consistency: The Secret Multiplier Behind Higher Conversion Rates",
    slug: "brand-consistency-higher-conversion-rates",
    excerpt:
      "Why unified typography, color systems, and messaging turn first-time website visitors into confident buyers.",
    content: `Great marketing cannot rescue an inconsistent brand experience. When your Instagram ad feels modern, your website feels disjointed, and your PDF proposal looks outdated, trust erodes silently.

## Establish Clear Visual Tokens
Stick to a disciplined palette—such as deep navy authority paired with a confident accent—and consistent typography across every digital and print touchpoint.

## Align Copy With Customer Outcomes
Speak directly to business growth, measurable ROI, and reliability rather than generic buzzwords.`,
    coverImage:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
    category: "Branding",
    tags: ["Brand Strategy", "Design Systems", "Trust"],
    authorName: "Sharvi Creative Studio",
    authorRole: "Brand & UI/UX",
    readTime: "4 min read",
    isPublished: true,
    featured: false,
  },
];

const TESTIMONIALS_DATA = [
  {
    clientName: "Rajeshwar Thorat",
    clientRole: "Managing Director",
    companyName: "Sahyadri Agro Exports",
    industry: "Agriculture & Exports",
    quote:
      "Sharvi Digital Solutions transformed how international buyers perceive our business. Our new website and automated RFQ workflow more than doubled our monthly wholesale enquiries.",
    rating: 5,
    projectType: "Web Platform & SEO",
    featured: true,
    isPublished: true,
    order: 1,
  },
  {
    clientName: "Dr. Snehal Deshmukh",
    clientRole: "Founder & Chief Physician",
    companyName: "Niramay Multispeciality Clinic",
    industry: "Healthcare",
    quote:
      "Their local SEO and Google Ads strategy put our clinic right at the top in Narayangaon and nearby towns. We now get consistent online appointment requests every single day.",
    rating: 5,
    projectType: "Local SEO & Google Ads",
    featured: true,
    isPublished: true,
    order: 2,
  },
  {
    clientName: "Amol Kulkarni",
    clientRole: "Director",
    companyName: "Vedaant Infra Developers",
    industry: "Real Estate",
    quote:
      "From brand identity to high-converting Meta campaigns, the Sharvi team delivered real site visits—not just vanity clicks. Transparent reporting and quick execution.",
    rating: 5,
    projectType: "Branding & Performance Ads",
    featured: true,
    isPublished: true,
    order: 3,
  },
  {
    clientName: "Priya Joshi",
    clientRole: "Academic Head",
    companyName: "Pragati Coaching Academy",
    industry: "Education",
    quote:
      "Connecting our website enquiries with automated email brochures and instant counselor alerts saved our team hours every day and visibly lifted admissions.",
    rating: 5,
    projectType: "Automation & Web Portal",
    featured: true,
    isPublished: true,
    order: 4,
  },
];

const PRICING_DATA = [
  {
    name: "Digital Launch",
    slug: "digital-launch",
    tagline: "Best for new businesses establishing a credible online presence",
    category: "Website & Brand Kickstart",
    priceINR: "₹24,999",
    billingCycle: "one-time project",
    description:
      "A fast, responsive multi-page business website with brand polish, local SEO foundation, and WhatsApp lead integration.",
    features: [
      "Up to 6 Custom Responsive Pages",
      "Modern UI Aligned to Your Brand",
      "On-Page SEO & Google Search Console Setup",
      "WhatsApp Click-to-Chat & Enquiry Forms",
      "GA4 Analytics & Speed Optimization",
      "30 Days Post-Launch Support",
    ],
    isPopular: false,
    ctaText: "Start Digital Launch",
    order: 1,
    isActive: true,
  },
  {
    name: "Growth Partner",
    slug: "growth-partner",
    tagline: "Our most popular monthly retainer for consistent leads & brand growth",
    category: "Full-Stack Marketing Retainer",
    priceINR: "₹34,999",
    billingCycle: "per month",
    description:
      "Complete digital marketing engine combining performance ads, SEO, social media content, and conversion optimization.",
    features: [
      "Meta Ads & Google Search Campaign Management",
      "Local & Technical SEO Optimization",
      "16 Custom Social Media Posts & Reels",
      "Dedicated Landing Page & Funnel Tweaks",
      "Brevo Email & n8n Lead Automation",
      "Bi-Weekly ROI & Lead Pipeline Review",
    ],
    isPopular: true,
    ctaText: "Choose Growth Partner",
    order: 2,
    isActive: true,
  },
  {
    name: "Custom Scale & Tech",
    slug: "custom-scale-tech",
    tagline: "Tailored MERN applications, e-commerce, and enterprise automation",
    category: "Custom Software & Scale",
    priceINR: "₹65,000+",
    billingCycle: "custom scope",
    description:
      "End-to-end custom web platforms, client portals, multi-channel ad scaling, and deep CRM/API integrations.",
    features: [
      "Custom Full-Stack MERN Web Application",
      "Admin CMS & Role-Based Dashboards",
      "Multi-Step n8n & Third-Party API Workflows",
      "Cloudinary Media Pipeline & High Availability",
      "Dedicated Creative & Performance Strategist",
      "Priority SLA & Monthly Growth Roadmap",
    ],
    isPopular: false,
    ctaText: "Request Custom Proposal",
    order: 3,
    isActive: true,
  },
];

const runSeed = async () => {
  try {
    await connectDB();

    const adminEmail = (process.env.ADMIN_EMAIL || "admin@sharvidigitalsolutions.com").toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMe@123!";
    const adminName = process.env.ADMIN_NAME || "Sharvi Admin";

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await User.create({
        name: adminName,
        email: adminEmail,
        password: adminPassword,
        role: "admin",
      });
      console.log(`Created admin user: ${adminEmail}`);
    } else {
      console.log(`Admin user already exists: ${adminEmail}`);
    }

    const existingSettings = await SiteSettings.findOne({ key: "primary" });
    if (!existingSettings) {
      await SiteSettings.create({
        key: "primary",
        navbarItems: DEFAULT_NAVBAR_ITEMS,
      });
      console.log("Seeded default SiteSettings & Navbar");
    }

    for (const service of SERVICES_DATA) {
      await Service.findOneAndUpdate({ slug: service.slug }, service, {
        upsert: true,
        new: true,
      });
    }
    console.log(`Seeded ${SERVICES_DATA.length} services`);

    for (const project of PORTFOLIO_DATA) {
      await PortfolioProject.findOneAndUpdate({ slug: project.slug }, project, {
        upsert: true,
        new: true,
      });
    }
    console.log(`Seeded ${PORTFOLIO_DATA.length} portfolio case studies`);

    for (const post of BLOG_DATA) {
      await BlogPost.findOneAndUpdate({ slug: post.slug }, post, {
        upsert: true,
        new: true,
      });
    }
    console.log(`Seeded ${BLOG_DATA.length} blog posts`);

    const existingTestimonials = await Testimonial.countDocuments();
    if (existingTestimonials === 0) {
      await Testimonial.insertMany(TESTIMONIALS_DATA);
      console.log(`Seeded ${TESTIMONIALS_DATA.length} testimonials`);
    }

    for (const pkg of PRICING_DATA) {
      await PricingPackage.findOneAndUpdate({ slug: pkg.slug }, pkg, {
        upsert: true,
        new: true,
      });
    }
    console.log(`Seeded ${PRICING_DATA.length} pricing packages`);

    console.log("Database seed completed successfully.");
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
};

runSeed();
