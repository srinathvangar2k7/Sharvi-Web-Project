import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import SEO from "../components/common/SEO";
import CTABanner from "../components/common/CTABanner";
import {
  CardGridSkeleton,
  ErrorBanner,
  EmptyState,
} from "../components/common/StateBlocks";
import { blogApi } from "../api/client";

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await blogApi.list();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const categories = ["All", ...new Set(posts.map((p) => p.category))];
  const filtered = posts.filter((p) => {
    const matchesCat = category === "All" || p.category === category;
    const matchesSearch =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <SEO
        title="Blog & Insights | Sharvi Digital Solutions"
        description="Guides, insights, and strategies on SEO, web performance, digital marketing, and n8n automation."
      />

      <section className="bg-[#F5F7FA] py-16 sm:py-20">
        <div className="container-agency">
          <span className="inline-block rounded-full bg-[#FF5A24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
            Insights & Playbooks
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#061B35] sm:text-5xl">
            Digital Growth Insights
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Actionable strategies from our engineering, branding, and performance marketing teams.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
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

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search insights..."
                className="input-field pl-10 py-2.5"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-agency">
          {loading ? (
            <CardGridSkeleton count={3} />
          ) : error ? (
            <ErrorBanner message={error} onRetry={fetchPosts} />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No matching articles"
              description="Try clearing your search or selecting another category."
            />
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post) => (
                <Link
                  key={post._id}
                  to={`/blog/${post.slug}`}
                  className="card-surface group flex flex-col overflow-hidden"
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
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-[#FF5A24]">{post.category}</span>
                        <span className="text-slate-400">{post.readTime}</span>
                      </div>
                      <h2 className="mt-2 font-display text-xl font-bold text-[#061B35] group-hover:text-[#082B55]">
                        {post.title}
                      </h2>
                      <p className="mt-2.5 line-clamp-3 text-sm text-slate-600">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500">
                      <span>{post.authorName}</span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#082B55]">
                        Read <ArrowRight className="h-3.5 w-3.5 text-[#FF5A24]" />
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
