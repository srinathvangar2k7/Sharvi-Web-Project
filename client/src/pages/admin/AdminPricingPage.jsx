import { useEffect, useState, useCallback } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { pricingApi } from "../../api/client";
import { ErrorBanner } from "../../components/common/StateBlocks";

const EMPTY_PKG = {
  name: "",
  tagline: "",
  category: "Growth Retainer",
  priceINR: "₹24,999",
  billingCycle: "per month",
  description: "",
  featuresText: "",
  ctaText: "Choose Plan",
  isPopular: false,
  isActive: true,
  order: 0,
};

export default function AdminPricingPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_PKG);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await pricingApi.listAdmin();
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
      featuresText: (item.features || []).join("\n"),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      features: form.featuresText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    try {
      if (editing === "new") {
        await pricingApi.create(payload);
      } else {
        await pricingApi.update(editing, payload);
      }
      setEditing(null);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this pricing package?")) return;
    await pricingApi.remove(id);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#061B35]">
            Pricing & Packages CMS
          </h1>
          <p className="text-sm text-slate-500">
            Update agency tiers, pricing in INR, deliverables, and popular highlights.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing("new");
            setForm(EMPTY_PKG);
          }}
          className="btn-primary"
        >
          <Plus className="h-4 w-4" /> Add Package
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-display text-lg font-bold text-[#061B35]">
              {editing === "new" ? "New Package" : "Edit Package"}
            </h2>
            <button type="button" onClick={() => setEditing(null)}>
              <X className="h-5 w-5 text-slate-400" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Package Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                Price (INR) *
              </label>
              <input
                type="text"
                required
                value={form.priceINR}
                onChange={(e) => setForm({ ...form, priceINR: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                Billing Cycle
              </label>
              <input
                type="text"
                value={form.billingCycle}
                onChange={(e) => setForm({ ...form, billingCycle: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Tagline *
            </label>
            <input
              type="text"
              required
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="input-field"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Description *
            </label>
            <textarea
              rows={2}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-field"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Features (one per line)
            </label>
            <textarea
              rows={5}
              value={form.featuresText}
              onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
              className="input-field"
            />
          </div>

          <div className="flex items-center gap-6 text-sm font-semibold">
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isPopular}
                onChange={(e) => setForm({ ...form, isPopular: e.target.checked })}
              />
              Highlight as Popular
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              />
              Active
            </label>
          </div>

          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setEditing(null)} className="btn-outline">
              Cancel
            </button>
            <button type="submit" className="btn-navy">
              Save Package
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="h-40 animate-pulse rounded-2xl bg-white" />
      ) : error ? (
        <ErrorBanner message={error} onRetry={load} />
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#FF5A24]">{item.category}</span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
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
                <h3 className="mt-2 font-display text-lg font-bold text-[#061B35]">
                  {item.name}
                </h3>
                <div className="mt-1 font-display text-2xl font-extrabold text-[#082B55]">
                  {item.priceINR}{" "}
                  <span className="text-xs font-normal text-slate-500">
                    / {item.billingCycle}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-500">{item.tagline}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
