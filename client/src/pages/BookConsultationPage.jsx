import { Calendar, Video, Sparkles } from "lucide-react";
import SEO from "../components/common/SEO";
import LeadCaptureForm from "../components/common/LeadCaptureForm";

export default function BookConsultationPage() {
  return (
    <>
      <SEO
        title="Book a Consultation | Sharvi Digital Solutions"
        description="Schedule a 1-on-1 digital strategy consultation with Sharvi Digital Solutions to audit your website, SEO, or marketing funnel."
      />

      <section className="bg-[#F5F7FA] py-14 sm:py-20">
        <div className="container-agency grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <span className="inline-block rounded-full bg-[#FF5A24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
              1-on-1 Strategy Session
            </span>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#061B35] sm:text-5xl">
              Book Your Free Growth Consultation
            </h1>
            <p className="text-base leading-relaxed text-slate-600">
              Reserve a focused 30-minute call (in-person in Narayangaon or Google Meet / phone)
              to review your brand, website performance, and lead-generation opportunities.
            </p>

            <div className="space-y-4 rounded-2xl bg-[#082B55] p-6 text-white">
              <div className="flex items-start gap-3">
                <Video className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A24]" />
                <div>
                  <div className="font-bold">What We Cover in 30 Minutes</div>
                  <p className="mt-1 text-xs text-slate-300">
                    Quick audit of your current website or social presence + actionable growth
                    recommendations.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A24]" />
                <div>
                  <div className="font-bold">Flexible IST Time Slots</div>
                  <p className="mt-1 text-xs text-slate-300">
                    Pick a date and window that works for you; instant email confirmation sent via
                    Brevo.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A24]" />
                <div>
                  <div className="font-bold">Clear Action Plan</div>
                  <p className="mt-1 text-xs text-slate-300">
                    Leave the session with concrete steps—whether you work with us or execute
                    in-house.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadCaptureForm
              type="consultation"
              title="Schedule Your Strategy Call"
              subtitle="Select your preferred date and time slot."
              submitLabel="Confirm Consultation Slot"
            />
          </div>
        </div>
      </section>
    </>
  );
}
