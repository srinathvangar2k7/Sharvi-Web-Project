import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SEO from "../components/common/SEO";
import CTABanner from "../components/common/CTABanner";

const STAGES = [
  {
    number: "01",
    title: "Discovery, Market Research & Digital Audit",
    duration: "Week 1",
    description:
      "We start by understanding your business model, ideal customer profile, regional competition, and existing website/ad analytics.",
    outputs: [
      "Competitor & Keyword Opportunity Audit",
      "Buyer Persona & Funnel Friction Review",
      "Defined KPI Targets & Scope Roadmap",
    ],
  },
  {
    number: "02",
    title: "Strategy, Brand Positioning & UX Architecture",
    duration: "Week 1–2",
    description:
      "Before writing code or launching ads, we design the messaging hierarchy, visual system, sitemap, and automation flow.",
    outputs: [
      "Messaging & Offer Positioning",
      "UI Wireframes & Brand Design Tokens",
      "Lead Routing & CRM Workflow Blueprint",
    ],
  },
  {
    number: "03",
    title: "Full-Stack Engineering, Creative & Campaign Build",
    duration: "Week 2–4",
    description:
      "Our MERN developers, designers, and media buyers build fast, responsive web assets, ad creatives, and Brevo/n8n integrations.",
    outputs: [
      "Production React + Node.js / Express Platform",
      "Cloudinary Media & Technical SEO Schema",
      "Brevo Emails & n8n Webhook Automations",
    ],
  },
  {
    number: "04",
    title: "QA, Launch, Analytics & Continuous Scaling",
    duration: "Launch & Ongoing",
    description:
      "We rigorously test mobile UX, Core Web Vitals, GA4 conversion events, and Search Console indexing—then iterate weekly on live data.",
    outputs: [
      "GA4, Meta Pixel & Search Console Live",
      "Bi-Weekly ROI & Cost-Per-Lead Optimization",
      "Dedicated Growth & Maintenance Support",
    ],
  },
];

export default function ProcessPage() {
  return (
    <>
      <SEO
        title="Our Process | Sharvi Digital Solutions"
        description="Discover our 4-step agency execution process from discovery and UX architecture to full-stack build, automation, and scaling."
      />

      <section className="bg-[#F5F7FA] py-16 sm:py-20">
        <div className="container-agency max-w-4xl">
          <span className="inline-block rounded-full bg-[#FF5A24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
            Our Process
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#061B35] sm:text-5xl">
            How We Turn Business Goals Into Predictable Digital Growth
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            No vague timelines or black-box marketing. Every engagement follows a transparent
            four-stage execution rhythm.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-agency space-y-8">
          {STAGES.map((stage) => (
            <div
              key={stage.number}
              className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-soft md:grid-cols-12 md:p-10"
            >
              <div className="md:col-span-4">
                <div className="inline-flex items-center gap-3">
                  <span className="font-display text-4xl font-extrabold text-[#FF5A24]">
                    {stage.number}
                  </span>
                  <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-xs font-bold text-[#082B55]">
                    {stage.duration}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-[#061B35]">
                  {stage.title}
                </h2>
              </div>

              <div className="md:col-span-8 md:border-l md:border-slate-100 md:pl-8">
                <p className="text-base leading-relaxed text-slate-600">
                  {stage.description}
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {stage.outputs.map((out) => (
                    <div
                      key={out}
                      className="flex items-start gap-2 rounded-xl bg-[#F5F7FA] p-3.5 text-xs font-semibold text-[#082B55]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A24]" />
                      <span>{out}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <div className="pt-6 text-center">
            <Link to="/book-consultation" className="btn-primary">
              Schedule Your Discovery Call <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
