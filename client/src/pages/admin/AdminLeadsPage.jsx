import { useEffect, useState, useCallback } from "react";
import { Trash2, Mail, Phone, CheckCircle2, AlertCircle } from "lucide-react";
import { leadsApi } from "../../api/client";
import { ErrorBanner } from "../../components/common/StateBlocks";

const STATUSES = ["new", "contacted", "qualified", "proposal_sent", "won", "archived"];

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState([]);
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await leadsApi.list({ type: typeFilter, status: statusFilter });
      setLeads(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [typeFilter, statusFilter]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const handleStatusChange = async (id, status) => {
    try {
      const updated = await leadsApi.update(id, { status });
      setLeads((prev) => prev.map((l) => (l._id === id ? updated : l)));
    } catch (err) {
      alert(err.message);
    }
  };

  const handleNotesBlur = async (id, adminNotes) => {
    try {
      await leadsApi.update(id, { adminNotes });
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this lead permanently?")) return;
    try {
      await leadsApi.remove(id);
      setLeads((prev) => prev.filter((l) => l._id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#061B35]">
            Leads & Enquiries
          </h1>
          <p className="text-sm text-slate-500">
            Track contact forms, quote requests, consultation bookings, and Brevo/n8n sync status.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="input-field w-auto py-2 text-xs font-semibold"
          >
            <option value="all">All Types</option>
            <option value="contact">Contact</option>
            <option value="quote">Quote Request</option>
            <option value="consultation">Consultation</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-field w-auto py-2 text-xs font-semibold"
          >
            <option value="all">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.replace("_", " ").toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl bg-white" />
      ) : error ? (
        <ErrorBanner message={error} onRetry={fetchLeads} />
      ) : leads.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No leads found matching the selected filters.
        </div>
      ) : (
        <div className="space-y-4">
          {leads.map((lead) => (
            <div
              key={lead._id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-lg font-bold text-[#061B35]">
                      {lead.name}
                    </h2>
                    <span className="rounded-full bg-[#FF5A24]/10 px-2.5 py-0.5 text-[11px] font-bold uppercase text-[#FF5A24]">
                      {lead.type}
                    </span>
                    {lead.company && (
                      <span className="text-xs font-medium text-slate-500">
                        • {lead.company}
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-4 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5 text-[#FF5A24]" /> {lead.phone}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5 text-[#FF5A24]" /> {lead.email}
                    </span>
                    <span>
                      Submitted: {new Date(lead.createdAt).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={lead.status}
                    onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                    className="input-field w-auto py-1.5 text-xs font-bold"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s.replace("_", " ").toUpperCase()}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => handleDelete(lead._id)}
                    className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                    title="Delete Lead"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-12">
                <div className="space-y-2 text-sm md:col-span-7">
                  <p className="text-slate-700">{lead.message}</p>
                  <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                    {lead.serviceInterest && (
                      <span>
                        <strong>Service:</strong> {lead.serviceInterest}
                      </span>
                    )}
                    {lead.packageInterest && (
                      <span>
                        <strong>Package:</strong> {lead.packageInterest}
                      </span>
                    )}
                    {lead.budgetRange && (
                      <span>
                        <strong>Budget:</strong> {lead.budgetRange}
                      </span>
                    )}
                    {lead.preferredDate && (
                      <span>
                        <strong>Slot:</strong> {lead.preferredDate} ({lead.preferredTime})
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1 text-[11px]">
                    <span
                      className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-semibold ${
                        lead.automationStatus?.brevoAdminNotified
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {lead.automationStatus?.brevoAdminNotified ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <AlertCircle className="h-3 w-3" />
                      )}
                      Brevo Email
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-semibold ${
                        lead.automationStatus?.n8nTriggered
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {lead.automationStatus?.n8nTriggered ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <AlertCircle className="h-3 w-3" />
                      )}
                      n8n Webhook
                    </span>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <label className="mb-1 block text-[11px] font-bold uppercase text-slate-400">
                    Internal Follow-Up Notes
                  </label>
                  <textarea
                    rows={2}
                    defaultValue={lead.adminNotes || ""}
                    onBlur={(e) => handleNotesBlur(lead._id, e.target.value)}
                    placeholder="Add call summary or proposal status..."
                    className="input-field text-xs"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
