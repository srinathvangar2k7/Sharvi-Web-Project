import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useSite } from "../../context/SiteContext";
import { getWhatsAppUrl } from "../../utils/whatsapp";

export default function CTABanner({
  eyebrow = "Take Your Business Online",
  title = "Ready to Build a Powerful Digital Presence?",
  description = "Partner with Sharvi Digital Solutions for strategy, high-converting websites, performance marketing, and automation built for measurable growth.",
  primaryText = "Let's Grow Together",
  primaryLink = "/request-a-quote",
  secondaryText = "Book a Consultation",
  secondaryLink = "/book-consultation",
}) {
  const { settings } = useSite();

  return (
    <section className="section-padding bg-white">
      <div className="container-agency">
        <div className="relative overflow-hidden rounded-3xl bg-[#082B55] px-6 py-14 text-white shadow-elevated sm:px-12 lg:px-16 lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FF5A24]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-white/5 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
                {eyebrow}
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link to={primaryLink} className="btn-primary whitespace-nowrap">
                {primaryText}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={secondaryLink}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                {secondaryText}
              </Link>
              <a
                href={getWhatsAppUrl(
                  "Hello Sharvi Digital Solutions, I'd like to discuss growing my business.",
                  settings.whatsappNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white transition hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
