import { useEffect, useState, useCallback } from "react";
import { Star, Quote } from "lucide-react";
import SEO from "../components/common/SEO";
import CTABanner from "../components/common/CTABanner";
import { CardGridSkeleton, ErrorBanner, EmptyState } from "../components/common/StateBlocks";
import { testimonialsApi } from "../api/client";

export default function TestimonialsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTestimonials = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await testimonialsApi.list();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTestimonials();
  }, [fetchTestimonials]);

  return (
    <>
      <SEO
        title="Client Testimonials | Sharvi Digital Solutions"
        description="Read verified reviews and success stories from clients partnered with Sharvi Digital Solutions."
      />

      <section className="bg-[#F5F7FA] py-16 sm:py-20">
        <div className="container-agency max-w-3xl">
          <span className="inline-block rounded-full bg-[#FF5A24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
            Testimonials
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#061B35] sm:text-5xl">
            Client Stories & Verified Outcomes
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Long-term trust is our strongest metric. Here is what our clients experience when
            partnering with Sharvi Digital Solutions.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-agency">
          {loading ? (
            <CardGridSkeleton count={4} />
          ) : error ? (
            <ErrorBanner message={error} onRetry={fetchTestimonials} />
          ) : items.length === 0 ? (
            <EmptyState
              title="No testimonials published yet"
              description="Check back soon for client stories."
            />
          ) : (
            <div className="grid gap-7 md:grid-cols-2">
              {items.map((t) => (
                <div
                  key={t._id}
                  className="card-surface flex flex-col justify-between p-8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1 text-[#FF5A24]">
                        {Array.from({ length: t.rating || 5 }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <Quote className="h-6 w-6 text-slate-200" />
                    </div>
                    <p className="mt-5 text-base leading-relaxed text-slate-700">
                      "{t.quote}"
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                    <div>
                      <div className="font-display text-base font-bold text-[#061B35]">
                        {t.clientName}
                      </div>
                      <div className="text-xs text-slate-500">
                        {t.clientRole}, {t.companyName}
                      </div>
                    </div>
                    {t.projectType && (
                      <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-xs font-semibold text-[#082B55]">
                        {t.projectType}
                      </span>
                    )}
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
