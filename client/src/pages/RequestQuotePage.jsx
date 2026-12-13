import { useSearchParams } from "react-router-dom";
import { CheckCircle2, ShieldCheck, Clock } from "lucide-react";
import SEO from "../components/common/SEO";
import LeadCaptureForm from "../components/common/LeadCaptureForm";

export default function RequestQuotePage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get("service") || "";
  const preselectedPackage = searchParams.get("package") || "";

  return (
    <>
      <SEO
        title="Request a Quote | Sharvi Digital Solutions"
        description="Request a tailored project proposal and pricing estimate for your website, SEO, branding, or digital marketing goals."
      />

      <section className="bg-[#F5F7FA] py-14 sm:py-20">
        <div className="container-agency grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <span className="inline-block rounded-full bg-[#FF5A24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
              Project Proposal
            </span>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#061B35] sm:text-5xl">
              Let's Scope Your Growth Roadmap
            </h1>
            <p className="text-base leading-relaxed text-slate-600">
              Share your business goals, timeline, and budget range. We will prepare a
              transparent proposal with deliverables, timeline, and investment breakdown.
            </p>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
              {[
                {
                  icon: CheckCircle2,
                  title: "Tailored Scope — No Cookie-Cutter Quotes",
                  desc: "Every estimate matches your actual business goals and stage.",
                },
                {
                  icon: Clock,
                  title: "24-Hour Proposal Turnaround",
                  desc: "Fast response with clear milestones and next steps.",
                },
                {
                  icon: ShieldCheck,
                  title: "Zero Obligation",
                  desc: "Honest recommendations even if a leaner approach fits best.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A24]" />
                  <div>
                    <div className="text-sm font-bold text-[#061B35]">{item.title}</div>
                    <div className="text-xs text-slate-500">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadCaptureForm
              type="quote"
              preselectedService={preselectedService}
              preselectedPackage={preselectedPackage}
              title="Request a Custom Quote"
              subtitle="Tell us what you are looking to build or market."
              submitLabel="Request My Proposal"
            />
          </div>
        </div>
      </section>
    </>
  );
}
