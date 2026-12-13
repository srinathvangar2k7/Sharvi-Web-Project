import { useEffect, useState, useCallback } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { blogApi } from "../../api/client";
import ImageUploadField from "../../components/admin/ImageUploadField";
import { ErrorBanner } from "../../components/common/StateBlocks";

const EMPTY_POST = {
  title: "",
  category: "SEO & Growth",
  excerpt: "",
  content: "",
  coverImage: "",
  tagsText: "",
  authorName: "Sharvi Editorial Team",
  readTime: "5 min read",
  isPublished: true,
};

export default function AdminBlogPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_POST);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await blogApi.listAdmin();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openEdit = (item) => {
    setEditing(item._id);
    setForm({
      ...item,
      tagsText: (item.tags || []).join(", "),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      tags: form.tagsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    try {
      if (editing === "new") {
        await blogApi.create(payload);
      } else {
        await blogApi.update(editing, payload);
      }
      setEditing(null);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this article?")) return;
    await blogApi.remove(id);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#061B35]">
            Blog / Insights CMS
          </h1>
          <p className="text-sm text-slate-500">
            Write and publish SEO-friendly articles and digital growth guides.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing("new");
            setForm(EMPTY_POST);
          }}
          className="btn-primary"
        >
          <Plus className="h-4 w-4" /> New Article
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-display text-lg font-bold text-[#061B35]">
              {editing === "new" ? "New Article" : "Edit Article"}
            </h2>
            <button type="button" onClick={() => setEditing(null)}>
              <X className="h-5 w-5 text-slate-400" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Headline *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Category *
              </label>
              <input
                type="text"
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Read Time
              </label>
              <input
                type="text"
                value={form.readTime}
                onChange={(e) => setForm({ ...form, readTime: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <ImageUploadField
            label="Cover Image"
            value={form.coverImage}
            onChange={(url) => setForm({ ...form, coverImage: url })}
            folder="sharvi-digital/blog"
          />

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Excerpt *
            </label>
            <textarea
              rows={2}
              required
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className="input-field"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Article Content (Use ## Heading for subheadings) *
            </label>
            <textarea
              rows={8}
              required
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="input-field font-mono text-xs"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={form.tagsText}
                onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Author Name
              </label>
              <input
                type="text"
                value={form.authorName}
                onChange={(e) => setForm({ ...form, authorName: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
            />
            Publish Immediately
          </label>

          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setEditing(null)} className="btn-outline">
              Cancel
            </button>
            <button type="submit" className="btn-navy">
              Save Article
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl bg-white" />
      ) : error ? (
        <ErrorBanner message={error} onRetry={load} />
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="text-[#FF5A24]">{item.category}</span>
                  <span className="text-slate-400">• {item.views || 0} views</span>
                  <span className="text-slate-400">
                    • {item.isPublished ? "Published" : "Draft"}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-[#061B35]">
                  {item.title}
                </h3>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50"
                >
                  <Pencil className="h-4 w-4 text-[#082B55]" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  className="rounded-lg border border-red-200 p-2 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4 text-red-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
