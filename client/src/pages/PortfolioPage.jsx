import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SEO from "../components/common/SEO";
import CTABanner from "../components/common/CTABanner";
import {
  CardGridSkeleton,
  ErrorBanner,
  EmptyState,
} from "../components/common/StateBlocks";
import { portfolioApi } from "../api/client";

export default function PortfolioPage() {
  const [projects, setProjects] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPortfolio = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await portfolioApi.list();
      setProjects(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPortfolio();
  }, [fetchPortfolio]);

  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const filtered =
    category === "All"
      ? projects
      : projects.filter((p) => p.category === category);

  return (
    <>
      <SEO
        title="Portfolio & Case Studies | Sharvi Digital Solutions"
        description="Explore real client case studies across web development, local SEO, branding, and performance marketing."
      />

      <section className="bg-[#F5F7FA] py-16 sm:py-20">
        <div className="container-agency">
          <span className="inline-block rounded-full bg-[#FF5A24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
            Our Work
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#061B35] sm:text-5xl">
            Client Case Studies & Digital Transformations
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            See how we help ambitious businesses turn clicks into qualified leads, appointments,
            and measurable revenue growth.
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
                      : "border border-slate-200 bg-white text-slate-600 hover:border-[#082B55]"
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
            <CardGridSkeleton count={4} />
          ) : error ? (
            <ErrorBanner message={error} onRetry={fetchPortfolio} />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No projects in this category yet"
              description="Switch filters to view all published client case studies."
            />
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              {filtered.map((project) => (
                <Link
                  key={project._id}
                  to={`/portfolio/${project.slug}`}
                  className="card-surface group flex flex-col overflow-hidden"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                        <span className="text-[#FF5A24]">{project.industry}</span>
                        <span className="text-slate-400">{project.category}</span>
                      </div>
                      <h2 className="mt-2 font-display text-2xl font-bold text-[#061B35] group-hover:text-[#082B55]">
                        {project.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                      <div className="flex gap-6">
                        {project.metrics?.slice(0, 2).map((m) => (
                          <div key={m.label}>
                            <div className="font-display text-lg font-extrabold text-[#082B55]">
                              {m.value}
                            </div>
                            <div className="text-xs text-slate-500">{m.label}</div>
                          </div>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
                        Case Study <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
