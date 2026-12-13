import SEO from "../components/common/SEO";
import { useSite } from "../context/SiteContext";

export default function TermsConditionsPage() {
  const { settings } = useSite();

  return (
    <>
      <SEO
        title="Terms & Conditions | Sharvi Digital Solutions"
        description="Terms and Conditions governing website usage and agency services provided by Sharvi Digital Solutions."
      />

      <section className="bg-[#F5F7FA] py-14 sm:py-16">
        <div className="container-agency max-w-4xl">
          <h1 className="font-display text-4xl font-extrabold text-[#061B35]">
            Terms & Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Last updated: December 2026 • {settings.businessName}
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-agency max-w-4xl space-y-6 text-sm leading-relaxed text-slate-700">
          <p>
            By accessing or using the {settings.businessName} website and services, you agree to be
            bound by these Terms and Conditions.
          </p>

          <h2 className="font-display text-xl font-bold text-[#061B35]">
            1. Scope of Agency Services
          </h2>
          <p>
            All website development, branding, SEO, performance marketing, and automation services
            are governed by specific written proposals, timelines, and Statements of Work (SOW)
            agreed upon between {settings.businessName} and the client.
          </p>

          <h2 className="font-display text-xl font-bold text-[#061B35]">
            2. Payments & Deliverables
          </h2>
          <p>
            Project engagements typically require an initial milestone deposit prior to kickoff,
            with remaining payments tied to agreed delivery milestones or monthly retainer cycles.
            Third-party ad spend (Meta, Google) and third-party hosting/API subscriptions are
            billed directly or as specified in your proposal.
          </p>

          <h2 className="font-display text-xl font-bold text-[#061B35]">
            3. Intellectual Property
          </h2>
          <p>
            Upon full payment of agreed project fees, final custom deliverables and brand assets
            transfer to the client as outlined in the project agreement. Pre-existing agency
            frameworks and reusable libraries remain licensed for client use.
          </p>

          <h2 className="font-display text-xl font-bold text-[#061B35]">
            4. Contact
          </h2>
          <p>
            Questions regarding these terms may be sent to <strong>{settings.email}</strong> or{" "}
            <strong>{settings.phone}</strong>.
          </p>
        </div>
      </section>
    </>
  );
}
