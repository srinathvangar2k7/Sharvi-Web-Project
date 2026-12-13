import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, CheckCircle2 } from "lucide-react";
import SEO from "../components/common/SEO";
import CTABanner from "../components/common/CTABanner";
import { ErrorBanner } from "../components/common/StateBlocks";
import { portfolioApi } from "../api/client";

export default function CaseStudyPage() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProject = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await portfolioApi.getOne(slug);
      setProject(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    loadProject();
  }, [loadProject]);

  if (loading) {
    return (
      <div className="container-agency py-24">
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-44 rounded bg-slate-200" />
          <div className="h-12 w-3/4 rounded bg-slate-200" />
          <div className="h-80 w-full rounded-2xl bg-slate-100" />
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="container-agency py-20">
        <ErrorBanner
          message={error || "Case study not found."}
          onRetry={loadProject}
        />
        <div className="mt-6 text-center">
          <Link to="/portfolio" className="btn-outline">
            <ArrowLeft className="h-4 w-4" /> Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={project.seoTitle || `${project.title} | Case Study`}
        description={project.seoDescription || project.summary}
      />

      <section className="bg-[#061B35] py-16 text-white sm:py-24">
        <div className="container-agency">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> All Case Studies
          </Link>

          <div className="mt-6 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
              <span className="rounded-full bg-[#FF5A24]/20 px-3 py-1 text-[#FF5A24]">
                {project.industry}
              </span>
              <span className="text-slate-300">{project.category}</span>
              <span className="text-slate-400">• {project.duration}</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              {project.summary}
            </p>
          </div>

          {project.metrics?.length > 0 && (
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-white/10 bg-[#082B55]/80 p-6"
                >
                  <div className="font-display text-3xl font-extrabold text-[#FF5A24]">
                    {m.value}
                  </div>
                  <div className="mt-1 text-sm font-medium text-slate-200">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-agency space-y-12">
          {project.thumbnailUrl && (
            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-card">
              <img
                src={project.thumbnailUrl}
                alt={project.title}
                className="max-h-[520px] w-full object-cover"
              />
            </div>
          )}

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#061B35]">
                  The Challenge
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {project.challenge}
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#061B35]">
                  Our Solution
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {project.solution}
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#061B35]">
                  Measurable Results
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {project.results}
                </p>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6">
                <h3 className="font-display text-lg font-bold text-[#061B35]">
                  Project Overview
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs font-bold uppercase text-slate-400">Client</dt>
                    <dd className="font-semibold text-[#061B35]">{project.clientName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase text-slate-400">Industry</dt>
                    <dd className="font-semibold text-[#061B35]">{project.industry}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase text-slate-400">Duration</dt>
                    <dd className="font-semibold text-[#061B35]">{project.duration}</dd>
                  </div>
                </dl>

                {project.deliverables?.length > 0 && (
                  <div className="mt-6 border-t border-slate-200 pt-5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Deliverables
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {project.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2 text-sm text-[#061B35]">
                          <CheckCircle2 className="h-4 w-4 text-[#FF5A24]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-navy mt-6 w-full justify-center"
                  >
                    Visit Live Project <ExternalLink className="h-4 w-4" />
                  </a>
                )}

                <Link
                  to="/request-a-quote"
                  className="btn-primary mt-3 w-full justify-center"
                >
                  Build Something Similar <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
