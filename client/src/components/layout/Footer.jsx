import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, ArrowUpRight, MessageCircle } from "lucide-react";
import BrandLogo from "../common/BrandLogo";
import { useSite } from "../../context/SiteContext";
import { getWhatsAppUrl } from "../../utils/whatsapp";

export default function Footer() {
  const { settings, navServices } = useSite();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#061B35] text-slate-300">
      <div className="container-agency py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo dark logoUrl={settings.logoUrl} />
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              {settings.tagline} {settings.slogan} We partner with ambitious businesses to
              build high-converting digital ecosystems, brand authority, and scalable lead engines.
            </p>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A24]" />
                <span>{settings.location}</span>
              </div>
              <a
                href={`tel:${(settings.phone || "+918999413686").replace(/\s+/g, "")}`}
                className="flex items-center gap-2.5 hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#FF5A24]" />
                <span>{settings.phone}</span>
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-2.5 hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#FF5A24]" />
                <span>{settings.email}</span>
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Agency
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-[#FF5A24]">About Us</Link></li>
              <li><Link to="/process" className="hover:text-[#FF5A24]">Our Process</Link></li>
              <li><Link to="/why-choose-us" className="hover:text-[#FF5A24]">Why Choose Us</Link></li>
              <li><Link to="/industries" className="hover:text-[#FF5A24]">Industries We Serve</Link></li>
              <li><Link to="/testimonials" className="hover:text-[#FF5A24]">Testimonials</Link></li>
              <li><Link to="/pricing" className="hover:text-[#FF5A24]">Pricing & Packages</Link></li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navServices.slice(0, 5).map((service) => (
                <li key={service._id || service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[#FF5A24] line-clamp-1"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1 font-semibold text-[#FF5A24] hover:underline"
                >
                  Explore All Services <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Action Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Start Growing
            </h3>
            <p className="mt-4 text-sm text-slate-300">
              Ready to take your business online or scale your current campaigns?
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <Link to="/book-consultation" className="btn-primary justify-center">
                Book a Consultation
              </Link>
              <a
                href={getWhatsAppUrl(
                  "Hello Sharvi Digital Solutions, I'd like to discuss a project.",
                  settings.whatsappNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4 text-[#FF5A24]" />
                WhatsApp Chat
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            © {year} {settings.businessName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/blog" className="hover:text-white">Insights</Link>
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-white">Terms & Conditions</Link>
            <Link to="/admin/login" className="hover:text-white">Admin CMS</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
