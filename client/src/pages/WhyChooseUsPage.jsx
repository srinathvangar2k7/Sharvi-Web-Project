import { Link } from "react-router-dom";
import {
  Zap,
  ShieldCheck,
  LineChart,
  Layers,
  Workflow,
  Headphones,
  ArrowRight,
} from "lucide-react";
import SEO from "../components/common/SEO";
import CTABanner from "../components/common/CTABanner";

const PILLARS = [
  {
    icon: Layers,
    title: "Custom MERN Architecture — Not Cookie-Cutter Templates",
    desc: "We build fast, maintainable React + Node.js platforms tailored to your exact workflows rather than sluggish bloated themes.",
  },
  {
    icon: LineChart,
    title: "ROI-Focused Marketing Execution",
    desc: "We measure success by qualified enquiries, booked consultations, and customer acquisition cost—never vanity impressions.",
  },
  {
    icon: Workflow,
    title: "Built-In Automation From Day One",
    desc: "Every form connects seamlessly to Brevo emails, n8n workflows, and instant WhatsApp routing so leads get fast responses.",
  },
  {
    icon: Zap,
    title: "Core Web Vitals & SEO Foundation",
    desc: "Clean semantic markup, structured schema, dynamic XML sitemaps, and GA4/Search Console tracking come baked in.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Ownership & Zero Lock-In",
    desc: "You own your domain, brand assets, analytics accounts, and codebase—backed by clear documentation.",
  },
  {
    icon: Headphones,
    title: "Direct Partner Communication",
    desc: "Work directly with strategists and engineers in Narayangaon who care deeply about your business reputation.",
  },
];

export default function WhyChooseUsPage() {
  return (
    <>
      <SEO
        title="Why Choose Us | Sharvi Digital Solutions"
        description="Discover why growing brands choose Sharvi Digital Solutions for custom MERN engineering, ROI-focused marketing, and business automation."
      />

      <section className="bg-[#082B55] py-16 text-white sm:py-24">
        <div className="container-agency max-w-4xl">
          <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
            Why Choose Sharvi
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Built Like a Technology Partner. Driven Like a Growth Team.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            Most agencies only do design or only run ads. We bridge creative branding, full-stack
            software engineering, and automated growth systems into one cohesive partner.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-agency grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <div key={p.title} className="card-surface p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF5A24]/10 text-[#FF5A24]">
                <p.icon className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#061B35]">
                {p.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="container-agency mt-14 text-center">
          <Link to="/portfolio" className="btn-navy">
            See Proof in Our Portfolio <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
