import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Star,
  Sparkles,
  BarChart3,
  ShieldCheck,
  Clock,
} from "lucide-react";
import SEO from "../components/common/SEO";
import DynamicIcon from "../components/common/DynamicIcon";
import CTABanner from "../components/common/CTABanner";
import {
  SectionHeader,
  CardGridSkeleton,
  ErrorBanner,
} from "../components/common/StateBlocks";
import { useSite } from "../context/SiteContext";
import {
  servicesApi,
  portfolioApi,
  testimonialsApi,
  blogApi,
} from "../api/client";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Audit",
    desc: "We study your business model, competitors, and current digital footprint to uncover high-leverage growth gaps.",
  },
  {
    step: "02",
    title: "Strategy & Architecture",
    desc: "We map out brand positioning, conversion funnels, technical stack, and channel budgets built around ROI.",
  },
  {
    step: "03",
    title: "Design & Engineering",
    desc: "Our creative and MERN engineering team builds fast digital assets, ad creatives, and automated lead pipelines.",
  },
  {
    step: "04",
    title: "Launch, Measure & Scale",
    desc: "With GA4, Search Console, and Brevo/n8n tracking live, we optimize weekly to compound enquiries and revenue.",
  },
];

export default function HomePage() {
  const { settings } = useSite();
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadHomepageData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [sRes, pRes, tRes, bRes] = await Promise.all([
        servicesApi.list({ limit: 6 }),
        portfolioApi.list({ featured: true, limit: 3 }),
        testimonialsApi.list({ limit: 3 }),
        blogApi.list({ limit: 3 }),
      ]);
      setServices(sRes);
      setProjects(pRes);
      setTestimonials(tRes);
      setPosts(bRes);
    } catch (err) {
      setError(err.message || "Could not load agency data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHomepageData();
  }, [loadHomepageData]);

  const heroLines = (
    settings.hero?.headline || "Grow Your Business.\nBuild Your Digital Future."
  ).split("\n");

  return (
    <>
      <SEO
        title={settings.seo?.defaultTitle}
        description={settings.seo?.defaultDescription}
        gscVerification={settings.seo?.gscVerificationCode}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: settings.businessName,
          description: settings.seo?.defaultDescription,
          telephone: settings.phone,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Narayangaon",
            addressRegion: "Maharashtra",
            addressCountry: "IN",
          },
        }}
      />

      {/* SECTION 2: HERO */}
      <section className="relative overflow-hidden bg-[#F5F7FA] pb-20 pt-14 sm:pt-20 lg:pb-28 lg:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[520px] w-[520px] -translate-y-1/4 translate-x-1/4 rounded-full bg-[#082B55]/[0.04] blur-3xl"
        />

        <div className="container-agency relative z-10 grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#082B55]/10 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#082B55] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#FF5A24]" />
              {settings.hero?.badge || settings.tagline}
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-[#061B35] sm:text-5xl lg:text-[3.6rem] lg:leading-[1.08]">
              {heroLines.map((line, i) => (
                <span key={i} className="block">
                  {i === 1 ? (
                    <span className="text-[#082B55]">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {settings.hero?.supportingText}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={settings.hero?.primaryCtaLink || "/request-a-quote"}
                className="btn-primary px-7 py-4 text-base"
              >
                {settings.hero?.primaryCtaText || "Let's Grow Together"}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={settings.hero?.secondaryCtaLink || "/portfolio"}
                className="btn-outline px-7 py-4 text-base"
              >
                {settings.hero?.secondaryCtaText || "View Our Work"}
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-slate-200/80 pt-6 text-sm font-medium text-slate-600">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#FF5A24]" />
                {settings.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#FF5A24]" />
                {settings.slogan}
              </span>
            </div>
          </motion.div>

          {/* Agency Impact Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl bg-[#082B55] p-8 text-white shadow-elevated sm:p-9">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#FF5A24]">
                    Digital Growth Engine
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-white">
                    Built for Measurable ROI
                  </h2>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#FF5A24]">
                  <BarChart3 className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  { value: "3.2x", label: "Avg. Lead Lift" },
                  { value: "95+", label: "Core Web Vitals" },
                  { value: "< 2m", label: "Automated Response" },
                  { value: "100%", label: "Custom Architecture" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-[#061B35]/70 p-4"
                  >
                    <div className="font-display text-2xl font-extrabold text-white">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-slate-300">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3 rounded-2xl bg-white/5 p-4 text-sm text-slate-200">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#FF5A24]" />
                  <span>Creative Branding & Conversion Web Apps</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#FF5A24]" />
                  <span>Local SEO, Google & Meta Performance Ads</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#FF5A24]" />
                  <span>n8n, Brevo & WhatsApp Lead Automation</span>
                </div>
              </div>

              <Link
                to="/book-consultation"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-[#082B55] transition hover:bg-[#F5F7FA]"
              >
                Book a Free Strategy Call
                <ArrowUpRight className="h-4 w-4 text-[#FF5A24]" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="section-padding bg-white">
        <div className="container-agency">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="What We Do"
              title="End-to-End Digital Solutions Under One Roof"
              subtitle="From brand identity and custom MERN websites to high-ROI paid ads and workflow automation."
            />
            <Link to="/services" className="btn-outline shrink-0">
              All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12">
            {loading ? (
              <CardGridSkeleton count={6} />
            ) : error ? (
              <ErrorBanner message={error} onRetry={loadHomepageData} />
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <Link
                    key={service._id}
                    to={`/services/${service.slug}`}
                    className="card-surface group flex flex-col justify-between p-7"
                  >
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#082B55]/5 text-[#082B55] transition-colors group-hover:bg-[#FF5A24] group-hover:text-white">
                        <DynamicIcon name={service.icon} className="h-6 w-6" />
                      </div>
                      <span className="mt-5 inline-block text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
                        {service.category}
                      </span>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[#061B35] group-hover:text-[#082B55]">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-[#082B55]">
                      <span>Explore Service</span>
                      <ArrowUpRight className="h-4 w-4 text-[#FF5A24] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* DARK STRATEGIC SECTION: WHY SHARVI */}
      <section className="section-padding bg-[#061B35] text-white">
        <div className="container-agency">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeader
                dark
                eyebrow="Why Choose Us"
                title="Strategy, Craft & Technology Built for Real Business Growth"
                subtitle="We don't sell generic templates or vanity metrics. Every website, ad campaign, and automation we ship is engineered to win trust and convert buyers."
              />
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/why-choose-us" className="btn-primary">
                  Our Advantage <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  View Packages
                </Link>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  title: "Full-Stack MERN Engineering",
                  desc: "Fast, secure, scalable applications instead of bloated page-builder websites.",
                },
                {
                  title: "Conversion-First Creative",
                  desc: "Disciplined brand design and persuasive copywriting focused on enquiries.",
                },
                {
                  title: "Automated Lead Pipelines",
                  desc: "Instant Brevo emails, n8n workflows, and WhatsApp routing for zero missed leads.",
                },
                {
                  title: "Transparent Analytics",
                  desc: "Clear GA4, Search Console, and CPL reporting so you always know your ROI.",
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-white/10 bg-[#082B55]/60 p-6"
                >
                  <div className="h-2 w-8 rounded-full bg-[#FF5A24]" />
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CASE STUDIES */}
      {!loading && !error && projects.length > 0 && (
        <section className="section-padding bg-[#F5F7FA]">
          <div className="container-agency">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeader
                eyebrow="Selected Work"
                title="Proven Results Across Industries"
                subtitle="Explore how we help regional leaders and growth-focused companies transform their online presence."
              />
              <Link to="/portfolio" className="btn-outline shrink-0">
                View All Case Studies <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {projects.map((project) => (
                <Link
                  key={project._id}
                  to={`/portfolio/${project.slug}`}
                  className="card-surface group overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-200">
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
                        <span>{project.industry}</span>
                        <span className="text-slate-400">{project.category}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-[#061B35] group-hover:text-[#082B55]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 line-clamp-2 text-sm text-slate-600">
                        {project.summary}
                      </p>
                    </div>

                    {project.metrics?.length > 0 && (
                      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                        {project.metrics.slice(0, 2).map((m) => (
                          <div key={m.label}>
                            <div className="font-display text-lg font-extrabold text-[#082B55]">
                              {m.value}
                            </div>
                            <div className="text-xs text-slate-500">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* OUR PROCESS */}
      <section className="section-padding bg-white">
        <div className="container-agency">
          <SectionHeader
            align="center"
            eyebrow="How We Work"
            title="A Disciplined 4-Step Execution Framework"
            subtitle="Clear milestones, weekly transparency, and zero guesswork from kickoff to scale."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-7"
              >
                <span className="font-display text-3xl font-extrabold text-[#FF5A24]">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#061B35]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/process" className="btn-navy">
              Explore Our Full Process <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      {!loading && !error && testimonials.length > 0 && (
        <section className="section-padding bg-[#F5F7FA]">
          <div className="container-agency">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeader
                eyebrow="Client Trust"
                title="Trusted by Growing Businesses"
                subtitle="What founders, doctors, directors, and educators say about working with us."
              />
              <Link to="/testimonials" className="btn-outline shrink-0">
                All Testimonials <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <div
                  key={t._id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-soft"
                >
                  <div>
                    <div className="flex gap-1 text-[#FF5A24]">
                      {Array.from({ length: t.rating || 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-700">
                      "{t.quote}"
                    </p>
                  </div>
                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <div className="font-display text-sm font-bold text-[#061B35]">
                      {t.clientName}
                    </div>
                    <div className="text-xs text-slate-500">
                      {t.clientRole}, {t.companyName}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* BLOG INSIGHTS */}
      {!loading && !error && posts.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-agency">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeader
                eyebrow="Insights"
                title="Digital Growth Playbooks & Guides"
                subtitle="Practical strategies on SEO, web performance, branding, and marketing automation."
              />
              <Link to="/blog" className="btn-outline shrink-0">
                Read All Insights <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post._id}
                  to={`/blog/${post.slug}`}
                  className="card-surface group overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between text-xs font-bold text-[#FF5A24]">
                        <span>{post.category}</span>
                        <span className="text-slate-400">{post.readTime}</span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold text-[#061B35] group-hover:text-[#082B55]">
                        {post.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#082B55]">
                      Read Article <ArrowRight className="h-3.5 w-3.5 text-[#FF5A24]" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner />
    </>
  );
}
