import { Link } from "react-router-dom";
import { ArrowRight, Target, Compass, Award, MapPin } from "lucide-react";
import SEO from "../components/common/SEO";
import CTABanner from "../components/common/CTABanner";
import { SectionHeader } from "../components/common/StateBlocks";
import { useSite } from "../context/SiteContext";

export default function AboutPage() {
  const { settings } = useSite();

  return (
    <>
      <SEO
        title="About Us | Sharvi Digital Solutions"
        description="Learn about Sharvi Digital Solutions in Narayangaon, Maharashtra — your digital growth partner for branding, marketing, web engineering, and automation."
      />

      <section className="bg-[#F5F7FA] py-16 sm:py-24">
        <div className="container-agency">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FF5A24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
              About Sharvi Digital Solutions
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#061B35] sm:text-5xl">
              Your Digital Growth Partner From Narayangaon to the World.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Sharvi Digital Solutions is a full-service digital marketing and technology agency
              founded on a clear belief: ambitious local and regional businesses deserve the same
              caliber of brand strategy, custom web engineering, and automation as leading
              enterprise brands.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-agency grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeader
              eyebrow="Our Mission"
              title="Take Your Business Online With Clarity & Measurable ROI"
              subtitle="Headquartered in Narayangaon, Maharashtra, we combine creative storytelling with disciplined engineering so your digital presence consistently generates qualified enquiries."
            />
            <p className="text-slate-600 leading-relaxed">
              Too many businesses invest in disconnected freelancers—one for a logo, another for a
              slow template website, and someone else for ads—resulting in broken funnels and wasted
              budgets. We unify brand identity, MERN web platforms, SEO, paid performance, and n8n
              lead automation under one accountable roof.
            </p>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F5F7FA] p-4 text-sm font-medium text-[#082B55]">
              <MapPin className="h-5 w-5 shrink-0 text-[#FF5A24]" />
              <span>Serving Narayangaon, Pune, Nashik, Maharashtra & pan-India clients.</span>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
            {[
              {
                icon: Target,
                title: "Outcome-Driven",
                desc: "Every design and campaign ties back to qualified leads, bookings, and revenue.",
              },
              {
                icon: Compass,
                title: "Strategic Clarity",
                desc: "Clear roadmaps, honest timelines, and transparent performance tracking.",
              },
              {
                icon: Award,
                title: "Craft & Speed",
                desc: "Minimal, premium interfaces built on fast, modern full-stack architecture.",
              },
              {
                icon: MapPin,
                title: "Local Roots, Global Standards",
                desc: "Deep understanding of regional Indian buyers paired with international UX standards.",
              },
            ].map((item) => (
              <div key={item.title} className="card-surface p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#082B55] text-white">
                  <item.icon className="h-5 w-5 text-[#FF5A24]" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#061B35]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#082B55] text-white">
        <div className="container-agency flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              Want to see how we execute every project?
            </h2>
            <p className="mt-3 text-slate-300">
              Explore our structured 4-stage methodology or reach out directly at{" "}
              <span className="font-semibold text-white">{settings.phone}</span>.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/process" className="btn-primary">
              See Our Process <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Explore Case Studies
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
