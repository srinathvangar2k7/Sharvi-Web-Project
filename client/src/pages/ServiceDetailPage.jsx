import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Tag } from "lucide-react";
import SEO from "../components/common/SEO";
import DynamicIcon from "../components/common/DynamicIcon";
import CTABanner from "../components/common/CTABanner";
import { ErrorBanner } from "../components/common/StateBlocks";
import { servicesApi } from "../api/client";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadService = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await servicesApi.getOne(slug);
      setService(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    loadService();
  }, [loadService]);

  if (loading) {
    return (
      <div className="container-agency py-24">
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-40 rounded bg-slate-200" />
          <div className="h-12 w-2/3 rounded bg-slate-200" />
          <div className="h-64 w-full rounded-2xl bg-slate-100" />
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="container-agency py-20">
        <ErrorBanner
          message={error || "Service not found."}
          onRetry={loadService}
        />
        <div className="mt-6 text-center">
          <Link to="/services" className="btn-outline">
            <ArrowLeft className="h-4 w-4" /> Back to All Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={service.seoTitle || `${service.title} | Sharvi Digital Solutions`}
        description={service.seoDescription || service.shortDescription}
      />

      <section className="bg-[#082B55] py-16 text-white sm:py-24">
        <div className="container-agency">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> All Services
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
                <DynamicIcon name={service.icon} className="h-3.5 w-3.5" />
                {service.category}
              </div>
              <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-300">
                {service.fullDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-[#FF5A24]" />
                  <span>
                    Starting from <strong>{service.startingPrice}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#FF5A24]" />
                  <span>
                    Timeline: <strong>{service.timeline}</strong>
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to={`/request-a-quote?service=${encodeURIComponent(service.title)}`}
                  className="btn-primary"
                >
                  Request a Quote for This Service <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/book-consultation"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Book Consultation
                </Link>
              </div>
            </div>

            {service.coverImage && (
              <div className="lg:col-span-5">
                <img
                  src={service.coverImage}
                  alt={service.title}
                  className="aspect-[4/3] w-full rounded-2xl object-cover shadow-elevated"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-agency grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-10">
            {service.deliverables?.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#061B35]">
                  Key Deliverables Included
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F5F7FA] p-4"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A24]" />
                      <span className="text-sm font-medium text-[#061B35]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {service.processSteps?.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#061B35]">
                  Execution Roadmap
                </h2>
                <div className="mt-5 space-y-4">
                  {service.processSteps.map((step, idx) => (
                    <div
                      key={step.title}
                      className="flex gap-4 rounded-2xl border border-slate-200 p-5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#082B55] font-display text-sm font-bold text-white">
                        0{idx + 1}
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#061B35]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-8">
            {service.benefits?.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-7">
                <h3 className="font-display text-xl font-bold text-[#061B35]">
                  Business Impact
                </h3>
                <ul className="mt-4 space-y-3">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF5A24]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.techStack?.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-7">
                <h3 className="font-display text-xl font-bold text-[#061B35]">
                  Tools & Stack
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-slate-200 bg-[#F5F7FA] px-3.5 py-1.5 text-xs font-semibold text-[#082B55]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {service.faqs?.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-7">
                <h3 className="font-display text-xl font-bold text-[#061B35]">
                  Frequently Asked Questions
                </h3>
                <div className="mt-4 space-y-4">
                  {service.faqs.map((faq) => (
                    <div key={faq.question} className="border-b border-slate-100 pb-4 last:border-none last:pb-0">
                      <h4 className="text-sm font-bold text-[#061B35]">
                        {faq.question}
                      </h4>
                      <p className="mt-1.5 text-sm text-slate-600">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <CTABanner
        title={`Ready to launch ${service.title}?`}
        primaryLink={`/request-a-quote?service=${encodeURIComponent(service.title)}`}
      />
    </>
  );
}
