import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import SEO from "../components/common/SEO";
import CTABanner from "../components/common/CTABanner";
import { ErrorBanner } from "../components/common/StateBlocks";
import { blogApi } from "../api/client";

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPost = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await blogApi.getOne(slug);
      setPost(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    loadPost();
  }, [loadPost]);

  if (loading) {
    return (
      <div className="container-agency max-w-4xl py-24">
        <div className="animate-pulse space-y-6">
          <div className="h-6 w-32 rounded bg-slate-200" />
          <div className="h-12 w-full rounded bg-slate-200" />
          <div className="h-72 w-full rounded-2xl bg-slate-100" />
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container-agency py-20">
        <ErrorBanner
          message={error || "Article not found."}
          onRetry={loadPost}
        />
        <div className="mt-6 text-center">
          <Link to="/blog" className="btn-outline">
            <ArrowLeft className="h-4 w-4" /> Back to Insights
          </Link>
        </div>
      </div>
    );
  }

  const blocks = (post.content || "").split("\n\n");

  return (
    <>
      <SEO
        title={post.seoTitle || `${post.title} | Sharvi Digital Solutions`}
        description={post.seoDescription || post.excerpt}
      />

      <article className="bg-white py-14 sm:py-20">
        <div className="container-agency max-w-4xl">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#082B55]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>

          <div className="mt-6">
            <span className="rounded-full bg-[#FF5A24]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF5A24]">
              {post.category}
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#061B35] sm:text-5xl sm:leading-[1.12]">
              {post.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-6 border-y border-slate-100 py-4 text-xs font-semibold text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4 text-[#FF5A24]" />
                {post.authorName}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#FF5A24]" />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#FF5A24]" />
                {new Date(post.publishedAt || post.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>

          {post.coverImage && (
            <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200">
              <img
                src={post.coverImage}
                alt={post.title}
                className="max-h-[460px] w-full object-cover"
              />
            </div>
          )}

          <div className="mt-10 space-y-5 text-base leading-relaxed text-slate-700">
            {blocks.map((block, index) => {
              if (block.startsWith("## ")) {
                return (
                  <h2
                    key={index}
                    className="pt-4 font-display text-2xl font-extrabold text-[#061B35]"
                  >
                    {block.replace(/^##\s+/, "")}
                  </h2>
                );
              }
              return (
                <p key={index} className="whitespace-pre-line">
                  {block}
                </p>
              );
            })}
          </div>

          {post.tags?.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2 border-t border-slate-100 pt-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#F5F7FA] px-3.5 py-1 text-xs font-semibold text-[#082B55]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>

      <CTABanner />
    </>
  );
}
