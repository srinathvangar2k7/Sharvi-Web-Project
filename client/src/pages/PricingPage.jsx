import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import SEO from "../components/common/SEO";
import CTABanner from "../components/common/CTABanner";
import { CardGridSkeleton, ErrorBanner } from "../components/common/StateBlocks";
import { pricingApi } from "../api/client";

export default function PricingPage() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPricing = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await pricingApi.list();
      setPackages(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPricing();
  }, [fetchPricing]);

  return (
    <>
      <SEO
        title="Pricing & Packages | Sharvi Digital Solutions"
        description="Transparent digital marketing, website development, and custom technology packages tailored for growing Indian businesses."
      />

      <section className="bg-[#F5F7FA] py-16 sm:py-20">
        <div className="container-agency text-center max-w-3xl">
          <span className="inline-block rounded-full bg-[#FF5A24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
            Pricing & Packages
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#061B35] sm:text-5xl">
            Clear Investment Tiers Built for Every Stage of Growth
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Start with a strong digital foundation or partner monthly for full-funnel growth.
            Custom scopes are always available.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-agency">
          {loading ? (
            <CardGridSkeleton count={3} />
          ) : error ? (
            <ErrorBanner message={error} onRetry={fetchPricing} />
          ) : (
            <div className="grid gap-8 lg:grid-cols-3">
              {packages.map((pkg) => (
                <div
                  key={pkg._id}
                  className={`relative flex flex-col justify-between rounded-3xl p-8 transition-all ${
                    pkg.isPopular
                      ? "border-2 border-[#FF5A24] bg-[#082B55] text-white shadow-elevated"
                      : "border border-slate-200 bg-white text-[#061B35] shadow-soft"
                  }`}
                >
                  {pkg.isPopular && (
                    <span className="absolute -top-3.5 right-6 rounded-full bg-[#FF5A24] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      Most Popular
                    </span>
                  )}

                  <div>
                    <span
                      className={`text-xs font-bold uppercase tracking-wider ${
                        pkg.isPopular ? "text-[#FF5A24]" : "text-[#082B55]"
                      }`}
                    >
                      {pkg.category}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-extrabold">
                      {pkg.name}
                    </h2>
                    <p
                      className={`mt-2 text-sm ${
                        pkg.isPopular ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {pkg.tagline}
                    </p>

                    <div className="mt-6 flex items-baseline gap-2 border-y border-current/10 py-5">
                      <span className="font-display text-4xl font-extrabold">
                        {pkg.priceINR}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          pkg.isPopular ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        / {pkg.billingCycle}
                      </span>
                    </div>

                    <p
                      className={`mt-5 text-sm leading-relaxed ${
                        pkg.isPopular ? "text-slate-200" : "text-slate-600"
                      }`}
                    >
                      {pkg.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {pkg.features?.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A24]" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/request-a-quote?package=${encodeURIComponent(pkg.name)}`}
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition ${
                      pkg.isPopular
                        ? "bg-[#FF5A24] text-white hover:bg-[#E64A17]"
                        : "bg-[#082B55] text-white hover:bg-[#061B35]"
                    }`}
                  >
                    {pkg.ctaText || "Get Started"}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
