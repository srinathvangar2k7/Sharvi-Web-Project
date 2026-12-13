import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Inbox, Briefcase, FolderKanban, FileText, ArrowUpRight } from "lucide-react";
import { leadsApi } from "../../api/client";
import { ErrorBanner } from "../../components/common/StateBlocks";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStats = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await leadsApi.stats();
      setStats(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-white p-6" />
        ))}
      </div>
    );
  }

  if (error) {
    return <ErrorBanner message={error} onRetry={loadStats} />;
  }

  const c = stats?.counts || {};

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-[#061B35]">
          Agency CMS Overview
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Monitor live enquiries, manage navbar navigation, and publish dynamic agency content.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total Leads",
            value: c.totalLeads ?? 0,
            sub: `${c.newLeads ?? 0} new awaiting follow-up`,
            icon: Inbox,
            to: "/admin/leads",
          },
          {
            label: "Active Services",
            value: c.servicesCount ?? 0,
            sub: "Service pages live",
            icon: Briefcase,
            to: "/admin/services",
          },
          {
            label: "Case Studies",
            value: c.portfolioCount ?? 0,
            sub: "Portfolio items",
            icon: FolderKanban,
            to: "/admin/portfolio",
          },
          {
            label: "Blog Articles",
            value: c.blogCount ?? 0,
            sub: "Published & drafts",
            icon: FileText,
            to: "/admin/blog",
          },
        ].map((card) => (
          <Link
            key={card.label}
            to={card.to}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition hover:border-[#082B55]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {card.label}
              </span>
              <card.icon className="h-5 w-5 text-[#FF5A24]" />
            </div>
            <div className="mt-3 font-display text-3xl font-extrabold text-[#061B35]">
              {card.value}
            </div>
            <div className="mt-1 text-xs text-slate-500">{card.sub}</div>
          </Link>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
        <div className="flex items-center justify-between pb-4">
          <h2 className="font-display text-lg font-bold text-[#061B35]">
            Recent Website Enquiries
          </h2>
          <Link
            to="/admin/leads"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#FF5A24] hover:underline"
          >
            Manage All Leads <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {!stats?.recentLeads?.length ? (
          <p className="py-6 text-center text-sm text-slate-500">
            No leads submitted yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-y border-slate-100 bg-[#F5F7FA] text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Client</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Service</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {stats.recentLeads.map((lead) => (
                  <tr key={lead._id}>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#061B35]">{lead.name}</div>
                      <div className="text-xs text-slate-500">{lead.phone}</div>
                    </td>
                    <td className="px-4 py-3 capitalize">{lead.type}</td>
                    <td className="px-4 py-3 text-slate-600">
                      {lead.serviceInterest || "General"}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-[#082B55]/10 px-2.5 py-1 text-xs font-bold capitalize text-[#082B55]">
                        {lead.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {new Date(lead.createdAt).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
