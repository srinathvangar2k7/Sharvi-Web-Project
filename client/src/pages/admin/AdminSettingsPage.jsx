import { useEffect, useState } from "react";
import { Plus, Trash2, ArrowUp, ArrowDown, Save, CheckCircle2, Loader2 } from "lucide-react";
import { settingsApi } from "../../api/client";
import { useSite } from "../../context/SiteContext";
import ImageUploadField from "../../components/admin/ImageUploadField";

export default function AdminSettingsPage() {
  const { refreshSiteData } = useSite();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    settingsApi
      .get()
      .then((data) => setForm(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !form) {
    return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  }

  const updateNavItem = (index, key, value) => {
    setForm((prev) => {
      const next = [...(prev.navbarItems || [])];
      next[index] = { ...next[index], [key]: value };
      return { ...prev, navbarItems: next };
    });
  };

  const moveNavItem = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= form.navbarItems.length) return;
    setForm((prev) => {
      const next = [...prev.navbarItems];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return {
        ...prev,
        navbarItems: next.map((el, i) => ({ ...el, order: i + 1 })),
      };
    });
  };

  const addNavItem = () => {
    setForm((prev) => ({
      ...prev,
      navbarItems: [
        ...(prev.navbarItems || []),
        {
          label: "New Link",
          path: "/services",
          order: (prev.navbarItems?.length || 0) + 1,
          isVisible: true,
          isButton: false,
          hasDropdown: false,
          dropdownSource: "none",
          children: [],
        },
      ],
    }));
  };

  const removeNavItem = (index) => {
    setForm((prev) => ({
      ...prev,
      navbarItems: prev.navbarItems.filter((_, i) => i !== index),
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg("");
    try {
      const updated = await settingsApi.update(form);
      setForm(updated);
      await refreshSiteData();
      setSavedMsg("Site settings & navbar saved successfully.");
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#061B35]">
            Navbar, Brand & Site Settings
          </h1>
          <p className="text-sm text-slate-500">
            Configure navigation items, hero copy, contact details, logo, GA4, and Google Search Console.
          </p>
        </div>
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save All Settings
        </button>
      </div>

      {savedMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">
          <CheckCircle2 className="h-4 w-4" />
          {savedMsg}
        </div>
      )}

      {/* Navbar Manager */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
        <div className="flex items-center justify-between pb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#061B35]">
              Navbar Menu Manager
            </h2>
            <p className="text-xs text-slate-500">
              Reorder, rename, hide/show links, toggle CTA button style, or enable the live Services dropdown.
            </p>
          </div>
          <button
            type="button"
            onClick={addNavItem}
            className="btn-outline px-4 py-2 text-xs"
          >
            <Plus className="h-4 w-4" /> Add Menu Item
          </button>
        </div>

        <div className="space-y-3">
          {(form.navbarItems || []).map((item, idx) => (
            <div
              key={idx}
              className="grid items-center gap-3 rounded-xl border border-slate-200 bg-[#F5F7FA] p-3.5 lg:grid-cols-12"
            >
              <div className="lg:col-span-3">
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => updateNavItem(idx, "label", e.target.value)}
                  placeholder="Label"
                  className="input-field py-2 text-xs font-semibold"
                />
              </div>
              <div className="lg:col-span-3">
                <input
                  type="text"
                  value={item.path}
                  onChange={(e) => updateNavItem(idx, "path", e.target.value)}
                  placeholder="/path"
                  className="input-field py-2 text-xs"
                />
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold lg:col-span-4">
                <label className="inline-flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={item.isVisible !== false}
                    onChange={(e) => updateNavItem(idx, "isVisible", e.target.checked)}
                  />
                  Visible
                </label>
                <label className="inline-flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={Boolean(item.isButton)}
                    onChange={(e) => updateNavItem(idx, "isButton", e.target.checked)}
                  />
                  CTA Button
                </label>
                <label className="inline-flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={Boolean(item.hasDropdown)}
                    onChange={(e) => {
                      updateNavItem(idx, "hasDropdown", e.target.checked);
                      updateNavItem(
                        idx,
                        "dropdownSource",
                        e.target.checked ? "services" : "none"
                      );
                    }}
                  />
                  Services Dropdown
                </label>
              </div>
              <div className="flex items-center justify-end gap-1.5 lg:col-span-2">
                <button
                  type="button"
                  onClick={() => moveNavItem(idx, -1)}
                  className="rounded-lg border border-slate-200 bg-white p-1.5 hover:bg-slate-100"
                  title="Move Up"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveNavItem(idx, 1)}
                  className="rounded-lg border border-slate-200 bg-white p-1.5 hover:bg-slate-100"
                  title="Move Down"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeNavItem(idx)}
                  className="rounded-lg border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50"
                  title="Remove"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Brand & Contact */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft space-y-5">
        <h2 className="font-display text-lg font-bold text-[#061B35]">
          Brand Identity & Contact Details
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Business Name
            </label>
            <input
              type="text"
              value={form.businessName || ""}
              onChange={(e) => setForm({ ...form, businessName: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Tagline
            </label>
            <input
              type="text"
              value={form.tagline || ""}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Phone Display
            </label>
            <input
              type="text"
              value={form.phone || ""}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              WhatsApp Number (digits only)
            </label>
            <input
              type="text"
              value={form.whatsappNumber || ""}
              onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Contact Email
            </label>
            <input
              type="email"
              value={form.email || ""}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Location
            </label>
            <input
              type="text"
              value={form.location || ""}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        <ImageUploadField
          label="Custom Brand Logo URL (Optional — leave blank to use built-in vector mark)"
          value={form.logoUrl || ""}
          onChange={(url) => setForm({ ...form, logoUrl: url })}
          folder="sharvi-digital/brand"
        />
      </div>

      {/* Hero & SEO */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft space-y-5">
        <h2 className="font-display text-lg font-bold text-[#061B35]">
          Homepage Hero & Analytics Integrations
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Hero Headline (Use newline for 2-line split)
            </label>
            <textarea
              rows={2}
              value={form.hero?.headline || ""}
              onChange={(e) =>
                setForm({ ...form, hero: { ...form.hero, headline: e.target.value } })
              }
              className="input-field"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Hero Supporting Text
            </label>
            <textarea
              rows={2}
              value={form.hero?.supportingText || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  hero: { ...form.hero, supportingText: e.target.value },
                })
              }
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              GA4 Measurement ID
            </label>
            <input
              type="text"
              value={form.seo?.ga4MeasurementId || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  seo: { ...form.seo, ga4MeasurementId: e.target.value },
                })
              }
              placeholder="G-XXXXXXXXXX"
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
              Google Search Console Verification Code
            </label>
            <input
              type="text"
              value={form.seo?.gscVerificationCode || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  seo: { ...form.seo, gscVerificationCode: e.target.value },
                })
              }
              placeholder="Paste verification meta content value"
              className="input-field"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
