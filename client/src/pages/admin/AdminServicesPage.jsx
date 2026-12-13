import { useEffect, useState, useCallback } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { servicesApi } from "../../api/client";
import ImageUploadField from "../../components/admin/ImageUploadField";
import { ErrorBanner } from "../../components/common/StateBlocks";

const EMPTY_SERVICE = {
  title: "",
  slug: "",
  category: "Digital Marketing",
  shortDescription: "",
  fullDescription: "",
  icon: "Globe",
  coverImage: "",
  deliverablesText: "",
  benefitsText: "",
  techStackText: "",
  startingPrice: "₹19,999",
  timeline: "2–4 Weeks",
  featured: true,
  isActive: true,
  order: 0,
};

export default function AdminServicesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_SERVICE);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await servicesApi.listAdmin();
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

  const openCreate = () => {
    setEditing("new");
    setForm(EMPTY_SERVICE);
  };

  const openEdit = (item) => {
    setEditing(item._id);
    setForm({
      ...item,
      deliverablesText: (item.deliverables || []).join("\n"),
      benefitsText: (item.benefits || []).join("\n"),
      techStackText: (item.techStack || []).join(", "),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      deliverables: form.deliverablesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      benefits: form.benefitsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      techStack: form.techStackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      if (editing === "new") {
        await servicesApi.create(payload);
      } else {
        await servicesApi.update(editing, payload);
      }
      setEditing(null);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this service?")) return;
    await servicesApi.remove(id);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#061B35]">
            Services CMS
          </h1>
          <p className="text-sm text-slate-500">
            Create, edit, and organize services displayed across the website and navbar dropdown.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary">
          <Plus className="h-4 w-4" /> Add Service
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-display text-lg font-bold text-[#061B35]">
              {editing === "new" ? "New Service" : "Edit Service"}
            </h2>
            <button type="button" onClick={() => setEditing(null)}>
              <X className="h-5 w-5 text-slate-400" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Service Title *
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
                Starting Price
              </label>
              <input
                type="text"
                value={form.startingPrice}
                onChange={(e) => setForm({ ...form, startingPrice: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Timeline
              </label>
              <input
                type="text"
                value={form.timeline}
                onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Icon (Globe, TrendingUp, Search, Palette, Share2, Workflow)
              </label>
              <input
                type="text"
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Display Order
              </label>
              <input
                type="number"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                className="input-field"
              />
            </div>
          </div>

          <ImageUploadField
            label="Cover Image"
            value={form.coverImage}
            onChange={(url) => setForm({ ...form, coverImage: url })}
            folder="sharvi-digital/services"
          />

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Short Description *
            </label>
            <textarea
              rows={2}
              required
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
              className="input-field"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Full Description *
            </label>
            <textarea
              rows={3}
              required
              value={form.fullDescription}
              onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
              className="input-field"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Deliverables (one per line)
              </label>
              <textarea
                rows={4}
                value={form.deliverablesText}
                onChange={(e) => setForm({ ...form, deliverablesText: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Benefits (one per line)
              </label>
              <textarea
                rows={4}
                value={form.benefitsText}
                onChange={(e) => setForm({ ...form, benefitsText: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Tech Stack / Tools (comma separated)
            </label>
            <input
              type="text"
              value={form.techStackText}
              onChange={(e) => setForm({ ...form, techStackText: e.target.value })}
              className="input-field"
            />
          </div>

          <div className="flex items-center gap-6 text-sm font-semibold">
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              />
              Active (Public)
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              Featured
            </label>
          </div>

          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setEditing(null)} className="btn-outline">
              Cancel
            </button>
            <button type="submit" className="btn-navy">
              Save Service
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
                  {item.category}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-[#061B35]">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                  {item.shortDescription}
                </p>
                <div className="mt-3 text-xs font-semibold text-[#082B55]">
                  {item.startingPrice} • {item.timeline} •{" "}
                  {item.isActive ? "Active" : "Hidden"}
                </div>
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
