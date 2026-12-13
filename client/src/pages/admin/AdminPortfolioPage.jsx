import { useEffect, useState, useCallback } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { portfolioApi } from "../../api/client";
import ImageUploadField from "../../components/admin/ImageUploadField";
import { ErrorBanner } from "../../components/common/StateBlocks";

const EMPTY_PROJECT = {
  title: "",
  clientName: "",
  industry: "",
  category: "Web & Technology",
  summary: "",
  challenge: "",
  solution: "",
  results: "",
  metricsText: "Lead Lift | +150%\nPageSpeed | 96/100",
  deliverablesText: "",
  thumbnailUrl: "",
  liveUrl: "",
  duration: "4 Weeks",
  featured: true,
  isPublished: true,
};

export default function AdminPortfolioPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_PROJECT);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await portfolioApi.listAdmin();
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
      metricsText: (item.metrics || []).map((m) => `${m.label} | ${m.value}`).join("\n"),
      deliverablesText: (item.deliverables || []).join("\n"),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const metrics = form.metricsText
      .split("\n")
      .map((line) => line.split("|").map((s) => s.trim()))
      .filter(([label, value]) => label && value)
      .map(([label, value]) => ({ label, value }));

    const deliverables = form.deliverablesText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = { ...form, metrics, deliverables };
    try {
      if (editing === "new") {
        await portfolioApi.create(payload);
      } else {
        await portfolioApi.update(editing, payload);
      }
      setEditing(null);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this case study?")) return;
    await portfolioApi.remove(id);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#061B35]">
            Portfolio & Case Studies
          </h1>
          <p className="text-sm text-slate-500">
            Publish client case studies, metrics, and project photography.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing("new");
            setForm(EMPTY_PROJECT);
          }}
          className="btn-primary"
        >
          <Plus className="h-4 w-4" /> Add Case Study
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-display text-lg font-bold text-[#061B35]">
              {editing === "new" ? "New Case Study" : "Edit Case Study"}
            </h2>
            <button type="button" onClick={() => setEditing(null)}>
              <X className="h-5 w-5 text-slate-400" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Project Title *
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
                Client Name *
              </label>
              <input
                type="text"
                required
                value={form.clientName}
                onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Industry *
              </label>
              <input
                type="text"
                required
                value={form.industry}
                onChange={(e) => setForm({ ...form, industry: e.target.value })}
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
          </div>

          <ImageUploadField
            label="Thumbnail Image"
            value={form.thumbnailUrl}
            onChange={(url) => setForm({ ...form, thumbnailUrl: url })}
            folder="sharvi-digital/portfolio"
          />

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Summary *
            </label>
            <textarea
              rows={2}
              required
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="input-field"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Challenge *
              </label>
              <textarea
                rows={3}
                required
                value={form.challenge}
                onChange={(e) => setForm({ ...form, challenge: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Solution *
              </label>
              <textarea
                rows={3}
                required
                value={form.solution}
                onChange={(e) => setForm({ ...form, solution: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Results *
              </label>
              <textarea
                rows={3}
                required
                value={form.results}
                onChange={(e) => setForm({ ...form, results: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Metrics (Label | Value per line)
              </label>
              <textarea
                rows={3}
                value={form.metricsText}
                onChange={(e) => setForm({ ...form, metricsText: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Deliverables (one per line)
              </label>
              <textarea
                rows={3}
                value={form.deliverablesText}
                onChange={(e) => setForm({ ...form, deliverablesText: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm font-semibold">
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
              />
              Published
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              Featured on Homepage
            </label>
          </div>

          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setEditing(null)} className="btn-outline">
              Cancel
            </button>
            <button type="submit" className="btn-navy">
              Save Case Study
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl bg-white" />
      ) : error ? (
        <ErrorBanner message={error} onRetry={load} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"
            >
              <div>
                <span className="text-[11px] font-bold uppercase text-[#FF5A24]">
                  {item.industry} • {item.category}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-[#061B35]">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                  {item.summary}
                </p>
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
