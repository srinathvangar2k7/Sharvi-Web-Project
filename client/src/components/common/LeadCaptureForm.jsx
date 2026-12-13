import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { CheckCircle2, Send, AlertCircle, Loader2 } from "lucide-react";
import { leadsApi, servicesApi, pricingApi } from "../../api/client";
import { trackEvent } from "../../utils/analytics";

const BUDGET_OPTIONS = [
  "Under ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000+",
  "Monthly Retainer",
];

const TIMELINE_OPTIONS = [
  "Immediately (Within 1 Week)",
  "2–4 Weeks",
  "1–3 Months",
  "Exploring Options",
];

export default function LeadCaptureForm({
  type = "contact",
  preselectedService = "",
  preselectedPackage = "",
  submitLabel = "Submit Request",
  title,
  subtitle,
}) {
  const { pathname } = useLocation();
  const [services, setServices] = useState([]);
  const [packages, setPackages] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    location: "",
    serviceInterest: preselectedService,
    packageInterest: preselectedPackage,
    budgetRange: "",
    timeline: "",
    preferredDate: "",
    preferredTime: "",
    websiteUrl: "",
    message: "",
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      ...(preselectedService && { serviceInterest: preselectedService }),
      ...(preselectedPackage && { packageInterest: preselectedPackage }),
    }));
  }, [preselectedService, preselectedPackage]);

  useEffect(() => {
    servicesApi.list().then(setServices).catch(() => {});
    if (type === "quote") {
      pricingApi.list().then(setPackages).catch(() => {});
    }
  }, [type]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await leadsApi.submit({
        ...form,
        type,
        sourcePage: pathname,
      });

      trackEvent("generate_lead", {
        lead_type: type,
        service: form.serviceInterest || "general",
        source_page: pathname,
      });

      setSubmitted(true);
      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        location: "",
        serviceInterest: "",
        packageInterest: "",
        budgetRange: "",
        timeline: "",
        preferredDate: "",
        preferredTime: "",
        websiteUrl: "",
        message: "",
      });
    } catch (err) {
      setError(err.message || "Could not submit your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold text-[#061B35]">
          Thank You! Request Received
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          Our strategy team at Sharvi Digital Solutions has received your details and will
          connect with you shortly via phone, WhatsApp, or email.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="btn-navy mt-6"
        >
          Send Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-8"
    >
      {(title || subtitle) && (
        <div className="mb-6">
          {title && (
            <h3 className="font-display text-2xl font-extrabold text-[#061B35]">
              {title}
            </h3>
          )}
          {subtitle && <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>}
        </div>
      )}

      {error && (
        <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="input-field"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
            Phone / WhatsApp *
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98XXX XXXXX"
            className="input-field"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className="input-field"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
            Business / Company Name
          </label>
          <input
            type="text"
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="Your business name"
            className="input-field"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
            Service Interested In
          </label>
          <select
            name="serviceInterest"
            value={form.serviceInterest}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s._id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Full Digital Growth Package">Full Digital Growth Package</option>
          </select>
        </div>

        {type === "quote" && (
          <>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Package (Optional)
              </label>
              <select
                name="packageInterest"
                value={form.packageInterest}
                onChange={handleChange}
                className="input-field"
              >
                <option value="">Custom Scope</option>
                {packages.map((p) => (
                  <option key={p._id} value={p.name}>
                    {p.name} ({p.priceINR})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Estimated Budget
              </label>
              <select
                name="budgetRange"
                value={form.budgetRange}
                onChange={handleChange}
                className="input-field"
              >
                <option value="">Select budget range</option>
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Target Timeline
              </label>
              <select
                name="timeline"
                value={form.timeline}
                onChange={handleChange}
                className="input-field"
              >
                <option value="">Select timeline</option>
                {TIMELINE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        {type === "consultation" && (
          <>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Preferred Date *
              </label>
              <input
                type="date"
                name="preferredDate"
                required
                min={new Date().toISOString().split("T")[0]}
                value={form.preferredDate}
                onChange={handleChange}
                className="input-field"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Preferred Time Slot *
              </label>
              <select
                name="preferredTime"
                required
                value={form.preferredTime}
                onChange={handleChange}
                className="input-field"
              >
                <option value="">Choose a slot</option>
                <option value="10:30 AM - 11:30 AM IST">10:30 AM – 11:30 AM IST</option>
                <option value="12:00 PM - 01:00 PM IST">12:00 PM – 01:00 PM IST</option>
                <option value="03:00 PM - 04:00 PM IST">03:00 PM – 04:00 PM IST</option>
                <option value="05:00 PM - 06:00 PM IST">05:00 PM – 06:00 PM IST</option>
              </select>
            </div>
          </>
        )}

        {type !== "quote" && (
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
              City / Location
            </label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g., Narayangaon, Pune"
              className="input-field"
            />
          </div>
        )}
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
          Current Website or Social Link (Optional)
        </label>
        <input
          type="text"
          name="websiteUrl"
          value={form.websiteUrl}
          onChange={handleChange}
          placeholder="https://yourbusiness.com or @instagram"
          className="input-field"
        />
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
          Project Goals & Requirements *
        </label>
        <textarea
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your business goals, target audience, and what you want to achieve..."
          className="input-field resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary mt-6 w-full justify-center py-4 text-base"
      >
        {submitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Sending Request...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {submitLabel}
          </>
        )}
      </button>
    </form>
  );
}
