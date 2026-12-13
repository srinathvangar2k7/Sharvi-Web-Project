import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import SEO from "../components/common/SEO";
import DynamicIcon from "../components/common/DynamicIcon";
import CTABanner from "../components/common/CTABanner";
import {
  CardGridSkeleton,
  ErrorBanner,
  EmptyState,
} from "../components/common/StateBlocks";
import { servicesApi } from "../api/client";

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchServices = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await servicesApi.list();
      setServices(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const categories = ["All", ...new Set(services.map((s) => s.category))];
  const filtered =
    category === "All"
      ? services
      : services.filter((s) => s.category === category);

  return (
    <>
      <SEO
        title="Services | Sharvi Digital Solutions"
        description="Explore our full-stack digital marketing, MERN web development, SEO, creative branding, social media, and automation services."
      />

      <section className="bg-[#F5F7FA] py-16 sm:py-20">
        <div className="container-agency">
          <span className="inline-block rounded-full bg-[#FF5A24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
            Capabilities
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#061B35] sm:text-5xl">
            Digital Services Engineered for Growth
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Every capability is designed to elevate your brand perception, attract high-intent
            prospects, and automate lead conversion.
          </p>

          {!loading && categories.length > 1 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    category === cat
                      ? "bg-[#082B55] text-white"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-[#082B55]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-agency">
          {loading ? (
            <CardGridSkeleton count={6} />
          ) : error ? (
            <ErrorBanner message={error} onRetry={fetchServices} />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No services found"
              description="Try selecting another category or contact us for a custom digital solution."
            />
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((service) => (
                <div
                  key={service._id}
                  className="card-surface flex flex-col justify-between p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#082B55]/5 text-[#082B55]">
                        <DynamicIcon name={service.icon} className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-xs font-semibold text-slate-600">
                        {service.timeline}
                      </span>
                    </div>

                    <span className="mt-5 inline-block text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
                      {service.category}
                    </span>
                    <h2 className="mt-1 font-display text-xl font-bold text-[#061B35]">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {service.shortDescription}
                    </p>

                    {service.deliverables?.length > 0 && (
                      <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                        {service.deliverables.slice(0, 3).map((d) => (
                          <li
                            key={d}
                            className="flex items-start gap-2 text-xs font-medium text-slate-600"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5A24]" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                        Starting at
                      </span>
                      <span className="font-display text-base font-extrabold text-[#082B55]">
                        {service.startingPrice}
                      </span>
                    </div>
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#082B55] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#FF5A24]"
                    >
                      View Details <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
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
