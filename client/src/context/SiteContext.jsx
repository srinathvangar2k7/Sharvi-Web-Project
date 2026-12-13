import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { settingsApi, servicesApi } from "../api/client";
import { initGA4 } from "../utils/analytics";

const DEFAULT_SETTINGS = {
  businessName: "Sharvi Digital Solutions",
  tagline: "Your Digital Growth Partner.",
  slogan: "Take Your Business Online.",
  location: "Narayangaon, Maharashtra, India.",
  phone: "+91 89994 13686",
  whatsappNumber: "918999413686",
  email: "hello@sharvidigitalsolutions.com",
  logoUrl: "",
  navbarItems: [
    { label: "Home", path: "/", order: 1, isVisible: true, isButton: false, hasDropdown: false, dropdownSource: "none", children: [] },
    { label: "About", path: "/about", order: 2, isVisible: true, isButton: false, hasDropdown: false, dropdownSource: "none", children: [] },
    { label: "Services", path: "/services", order: 3, isVisible: true, isButton: false, hasDropdown: true, dropdownSource: "services", children: [] },
    { label: "Portfolio", path: "/portfolio", order: 4, isVisible: true, isButton: false, hasDropdown: false, dropdownSource: "none", children: [] },
    { label: "Process", path: "/process", order: 5, isVisible: true, isButton: false, hasDropdown: false, dropdownSource: "none", children: [] },
    { label: "Blog", path: "/blog", order: 6, isVisible: true, isButton: false, hasDropdown: false, dropdownSource: "none", children: [] },
    { label: "Contact", path: "/contact", order: 7, isVisible: true, isButton: false, hasDropdown: false, dropdownSource: "none", children: [] },
    { label: "Get a Quote", path: "/request-a-quote", order: 8, isVisible: true, isButton: true, hasDropdown: false, dropdownSource: "none", children: [] },
  ],
  hero: {
    badge: "Your Digital Growth Partner",
    headline: "Grow Your Business.\nBuild Your Digital Future.",
    supportingText:
      "We help businesses build a powerful online presence through creative branding, digital marketing, smart technology and result-driven digital solutions.",
    primaryCtaText: "Let's Grow Together",
    primaryCtaLink: "/request-a-quote",
    secondaryCtaText: "View Our Work",
    secondaryCtaLink: "/portfolio",
  },
  socialLinks: {
    instagram: "",
    linkedin: "",
    facebook: "",
    youtube: "",
  },
  seo: {
    defaultTitle: "Sharvi Digital Solutions | Your Digital Growth Partner",
    defaultDescription:
      "We help businesses build a powerful online presence through creative branding, digital marketing, smart technology and result-driven digital solutions.",
    ga4MeasurementId: "",
    gscVerificationCode: "",
  },
};

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [navServices, setNavServices] = useState([]);
  const [loadingSite, setLoadingSite] = useState(true);

  const refreshSiteData = useCallback(async () => {
    try {
      const [settingsRes, servicesRes] = await Promise.allSettled([
        settingsApi.get(),
        servicesApi.list(),
      ]);

      if (settingsRes.status === "fulfilled" && settingsRes.value) {
        setSettings((prev) => ({ ...prev, ...settingsRes.value }));
        if (settingsRes.value?.seo?.ga4MeasurementId) {
          initGA4(settingsRes.value.seo.ga4MeasurementId);
        } else {
          initGA4();
        }
      } else {
        initGA4();
      }

      if (servicesRes.status === "fulfilled" && Array.isArray(servicesRes.value)) {
        setNavServices(servicesRes.value);
      }
    } finally {
      setLoadingSite(false);
    }
  }, []);

  useEffect(() => {
    refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteContext.Provider value={{ settings, navServices, loadingSite, refreshSiteData }}>
      {children}
    </SiteContext.Provider>
  );
}

export const useSite = () => useContext(SiteContext);
