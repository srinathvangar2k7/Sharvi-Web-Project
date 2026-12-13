import { useEffect, useState, useCallback } from "react";
import { Plus, Pencil, Trash2, X, Star } from "lucide-react";
import { testimonialsApi } from "../../api/client";
import { ErrorBanner } from "../../components/common/StateBlocks";

const EMPTY_TESTIMONIAL = {
  clientName: "",
  clientRole: "",
  companyName: "",
  industry: "",
  quote: "",
  rating: 5,
  projectType: "",
  isPublished: true,
};

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_TESTIMONIAL);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await testimonialsApi.listAdmin();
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing === "new") {
        await testimonialsApi.create(form);
      } else {
        await testimonialsApi.update(editing, form);
      }
      setEditing(null);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this testimonial?")) return;
    await testimonialsApi.remove(id);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#061B35]">
            Testimonials CMS
          </h1>
          <p className="text-sm text-slate-500">
            Manage verified client reviews shown on the homepage and Testimonials page.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing("new");
            setForm(EMPTY_TESTIMONIAL);
          }}
          className="btn-primary"
        >
          <Plus className="h-4 w-4" /> Add Testimonial
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-display text-lg font-bold text-[#061B35]">
              {editing === "new" ? "New Testimonial" : "Edit Testimonial"}
            </h2>
            <button type="button" onClick={() => setEditing(null)}>
              <X className="h-5 w-5 text-slate-400" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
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
                Role / Designation *
              </label>
              <input
                type="text"
                required
                value={form.clientRole}
                onChange={(e) => setForm({ ...form, clientRole: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Company Name *
              </label>
              <input
                type="text"
                required
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Project Type
              </label>
              <input
                type="text"
                value={form.projectType}
                onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Quote *
            </label>
            <textarea
              rows={3}
              required
              value={form.quote}
              onChange={(e) => setForm({ ...form, quote: e.target.value })}
              className="input-field"
            />
          </div>

          <div className="flex items-center gap-6">
            <label className="text-xs font-bold uppercase text-slate-600">
              Rating (1-5):
              <input
                type="number"
                min={1}
                max={5}
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                className="input-field ml-2 w-20 inline-block py-1.5"
              />
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
              />
              Published
            </label>
          </div>

          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setEditing(null)} className="btn-outline">
              Cancel
            </button>
            <button type="submit" className="btn-navy">
              Save Testimonial
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="h-40 animate-pulse rounded-2xl bg-white" />
      ) : error ? (
        <ErrorBanner message={error} onRetry={load} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-[#FF5A24]">
                    {Array.from({ length: item.rating || 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(item._id);
                        setForm(item);
                      }}
                      className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-50"
                    >
                      <Pencil className="h-3.5 w-3.5 text-[#082B55]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      className="rounded-lg border border-red-200 p-1.5 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5 text-red-600" />
                    </button>
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-700">"{item.quote}"</p>
              </div>
              <div className="mt-4 text-xs font-bold text-[#061B35]">
                {item.clientName} — {item.clientRole}, {item.companyName}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
