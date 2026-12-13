import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackPageView } from "../../utils/analytics";

const upsertMeta = (attr, key, content) => {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

export default function SEO({
  title = "Sharvi Digital Solutions | Your Digital Growth Partner",
  description = "We help businesses build a powerful online presence through creative branding, digital marketing, smart technology and result-driven digital solutions.",
  gscVerification,
  jsonLd,
}) {
  const { pathname } = useLocation();
  const siteUrl = (
    import.meta.env.VITE_SITE_URL || "https://sharvidigitalsolutions.com"
  ).replace(/\/$/, "");
  const canonicalUrl = `${siteUrl}${pathname}`;

  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:url", canonicalUrl);

    const verification = gscVerification || import.meta.env.VITE_GSC_VERIFICATION;
    if (verification) {
      upsertMeta("name", "google-site-verification", verification);
    }

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    trackPageView(pathname, title);
  }, [title, description, canonicalUrl, pathname, gscVerification]);

  useEffect(() => {
    if (!jsonLd) return;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(jsonLd);
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, [jsonLd]);

  return null;
}
