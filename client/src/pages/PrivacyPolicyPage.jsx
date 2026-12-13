import SEO from "../components/common/SEO";
import { useSite } from "../context/SiteContext";

export default function PrivacyPolicyPage() {
  const { settings } = useSite();

  return (
    <>
      <SEO
        title="Privacy Policy | Sharvi Digital Solutions"
        description="Privacy Policy detailing how Sharvi Digital Solutions collects, processes, and protects client and visitor data."
      />

      <section className="bg-[#F5F7FA] py-14 sm:py-16">
        <div className="container-agency max-w-4xl">
          <h1 className="font-display text-4xl font-extrabold text-[#061B35]">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Last updated: December 2026 • {settings.businessName}
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-agency max-w-4xl space-y-6 text-sm leading-relaxed text-slate-700">
          <p>
            {settings.businessName} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;),
            located in {settings.location}, respects your privacy and is committed to protecting
            the personal information you share with us through our website.
          </p>

          <h2 className="font-display text-xl font-bold text-[#061B35]">
            1. Information We Collect
          </h2>
          <p>
            When you submit a contact enquiry, quote request, or consultation booking, we collect
            your name, email address, phone/WhatsApp number, company details, and project
            requirements. We also use privacy-respecting analytics (Google Analytics 4) to
            understand aggregate website traffic and improve user experience.
          </p>

          <h2 className="font-display text-xl font-bold text-[#061B35]">
            2. How We Use Your Information
          </h2>
          <p>
            We use your information strictly to respond to your enquiries, prepare requested
            project proposals, schedule strategy consultations, send transactional confirmations
            via Brevo, and automate internal lead routing via n8n workflows. We never sell or rent
            your personal data to third parties.
          </p>

          <h2 className="font-display text-xl font-bold text-[#061B35]">
            3. Data Storage & Security
          </h2>
          <p>
            Enquiry records are stored securely on MongoDB Atlas with industry-standard
            encryption in transit and restricted administrative access protected by JWT
            authentication.
          </p>

          <h2 className="font-display text-xl font-bold text-[#061B35]">
            4. Your Rights & Contact
          </h2>
          <p>
            You may request access to, correction of, or deletion of your contact records at any
            time by emailing us at <strong>{settings.email}</strong> or calling{" "}
            <strong>{settings.phone}</strong>.
          </p>
        </div>
      </section>
    </>
  );
}
