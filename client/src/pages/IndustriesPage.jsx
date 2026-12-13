import { Link } from "react-router-dom";
import {
  Stethoscope,
  Building2,
  GraduationCap,
  Sprout,
  ShoppingBag,
  Factory,
  Utensils,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import SEO from "../components/common/SEO";
import CTABanner from "../components/common/CTABanner";

const INDUSTRIES = [
  {
    icon: Stethoscope,
    name: "Healthcare & Clinics",
    desc: "Patient appointment funnels, Local SEO, Google Maps ranking, and trust-building doctor portals.",
  },
  {
    icon: Building2,
    name: "Real Estate & Infrastructure",
    desc: "Project microsites, brochure downloads, geo-targeted Meta lead campaigns, and site-visit booking systems.",
  },
  {
    icon: Sprout,
    name: "Agriculture & Agro Exports",
    desc: "B2B product catalogs, wholesale RFQ portals, export branding, and international buyer credibility.",
  },
  {
    icon: GraduationCap,
    name: "Education & Coaching Institutes",
    desc: "Course portals, admission lead capture, automated brochure delivery, and counselor WhatsApp workflows.",
  },
  {
    icon: ShoppingBag,
    name: "Retail, D2C & E-Commerce",
    desc: "High-converting storefronts, catalog photography, Meta retargeting ads, and repeat-customer retention.",
  },
  {
    icon: Factory,
    name: "Manufacturing & Industrial B2B",
    desc: "Technical capability websites, dealer enquiry engines, LinkedIn positioning, and search visibility.",
  },
  {
    icon: Utensils,
    name: "Hospitality, Resorts & Food",
    desc: "Direct booking experiences, reel storytelling, local search dominance, and seasonal campaign launches.",
  },
  {
    icon: Briefcase,
    name: "Professional Services & Finance",
    desc: "Authority websites, consultation schedulers, content marketing, and automated client onboarding.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <SEO
        title="Industries We Serve | Sharvi Digital Solutions"
        description="Tailored digital marketing, web development, and automation solutions across healthcare, real estate, agro exports, education, retail, and B2B."
      />

      <section className="bg-[#F5F7FA] py-16 sm:py-20">
        <div className="container-agency max-w-4xl">
          <span className="inline-block rounded-full bg-[#FF5A24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
            Industries
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#061B35] sm:text-5xl">
            Tailored Digital Playbooks Across Key Growth Sectors
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Every industry has a different buyer journey. We adapt our messaging, design, and
            acquisition funnels to match how your customers actually research and buy.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-agency grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((item) => (
            <div key={item.name} className="card-surface flex flex-col justify-between p-6">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#082B55]/5 text-[#082B55]">
                  <item.icon className="h-6 w-6 text-[#FF5A24]" />
                </div>
                <h2 className="mt-5 font-display text-lg font-bold text-[#061B35]">
                  {item.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
              <Link
                to={`/request-a-quote?service=${encodeURIComponent(item.name)}`}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082B55] hover:text-[#FF5A24]"
              >
                Discuss Your Sector <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
