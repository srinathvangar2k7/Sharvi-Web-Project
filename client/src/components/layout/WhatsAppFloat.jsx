import { MessageCircle } from "lucide-react";
import { useSite } from "../../context/SiteContext";
import { getWhatsAppUrl } from "../../utils/whatsapp";
import { trackEvent } from "../../utils/analytics";

export default function WhatsAppFloat() {
  const { settings } = useSite();

  return (
    <a
      href={getWhatsAppUrl(
        "Hello Sharvi Digital Solutions, I visited your website and want to discuss growing my business online.",
        settings.whatsappNumber
      )}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { location: "floating_button" })}
      aria-label="Chat on WhatsApp with Sharvi Digital Solutions"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-elevated transition-transform duration-200 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#25D366]/30"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
