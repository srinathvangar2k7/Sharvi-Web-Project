import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import SEO from "../components/common/SEO";
import LeadCaptureForm from "../components/common/LeadCaptureForm";
import { useSite } from "../context/SiteContext";
import { getWhatsAppUrl } from "../utils/whatsapp";

export default function ContactPage() {
  const { settings } = useSite();

  return (
    <>
      <SEO
        title="Contact Us | Sharvi Digital Solutions"
        description="Get in touch with Sharvi Digital Solutions in Narayangaon, Maharashtra. Call or WhatsApp +91 89994 13686."
      />

      <section className="bg-[#F5F7FA] py-16 sm:py-20">
        <div className="container-agency max-w-3xl">
          <span className="inline-block rounded-full bg-[#FF5A24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
            Contact Us
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#061B35] sm:text-5xl">
            Let's Discuss Your Digital Growth
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Have a question or ready to take your business online? Reach our team directly or
            send us a message below.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-agency grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-[#082B55] p-8 text-white shadow-card">
              <h2 className="font-display text-2xl font-extrabold">
                Sharvi Digital Solutions
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                {settings.tagline} {settings.slogan}
              </p>

              <div className="mt-8 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A24]" />
                  <div>
                    <div className="font-bold text-white">Office Location</div>
                    <div className="text-slate-300">{settings.location}</div>
                  </div>
                </div>

                <a
                  href={`tel:${(settings.phone || "+918999413686").replace(/\s+/g, "")}`}
                  className="flex items-start gap-3.5 hover:text-[#FF5A24]"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A24]" />
                  <div>
                    <div className="font-bold text-white">Phone & WhatsApp</div>
                    <div className="text-slate-300">{settings.phone}</div>
                  </div>
                </a>

                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-start gap-3.5 hover:text-[#FF5A24]"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A24]" />
                  <div>
                    <div className="font-bold text-white">Email</div>
                    <div className="text-slate-300">{settings.email}</div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A24]" />
                  <div>
                    <div className="font-bold text-white">Working Hours</div>
                    <div className="text-slate-300">Mon – Sat: 10:00 AM – 7:00 PM IST</div>
                  </div>
                </div>
              </div>

              <a
                href={getWhatsAppUrl(
                  "Hello Sharvi Digital Solutions, I'd like to connect with your team.",
                  settings.whatsappNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white transition hover:brightness-95"
              >
                <MessageCircle className="h-5 w-5" />
                Chat Instantly on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadCaptureForm
              type="contact"
              title="Send Us a Message"
              subtitle="Fill out the form and our team will respond within one business day."
              submitLabel="Send Message"
            />
          </div>
        </div>
      </section>
    </>
  );
}
