import { NavLink, Outlet, Navigate, Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Inbox,
  Settings,
  Briefcase,
  FolderKanban,
  FileText,
  MessageSquareQuote,
  CreditCard,
  LogOut,
  ExternalLink,
  Loader2,
} from "lucide-react";
import BrandLogo from "../common/BrandLogo";
import { useAuth } from "../../context/AuthContext";

const NAV_LINKS = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/leads", label: "Leads & Enquiries", icon: Inbox },
  { to: "/admin/settings", label: "Navbar & Settings", icon: Settings },
  { to: "/admin/services", label: "Services", icon: Briefcase },
  { to: "/admin/portfolio", label: "Portfolio", icon: FolderKanban },
  { to: "/admin/blog", label: "Blog / Insights", icon: FileText },
  { to: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { to: "/admin/pricing", label: "Pricing Packages", icon: CreditCard },
];

export default function AdminLayout() {
  const { user, checking, logout } = useAuth();
  const navigate = useNavigate();

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F7FA]">
        <Loader2 className="h-8 w-8 animate-spin text-[#082B55]" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="flex min-h-screen bg-[#F5F7FA] text-[#061B35]">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between bg-[#061B35] text-white lg:flex">
        <div>
          <div className="border-b border-white/10 p-6">
            <BrandLogo dark />
            <span className="mt-2 inline-block rounded bg-[#FF5A24]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FF5A24]">
              Admin CMS
            </span>
          </div>

          <nav className="space-y-1 p-4">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#FF5A24] text-white"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="border-t border-white/10 p-4 space-y-2">
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <span>View Live Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-red-300 hover:bg-red-500/10"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out ({user.name})</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Topbar for mobile/tablet */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5 lg:hidden">
          <BrandLogo />
          <div className="flex items-center gap-3">
            <Link to="/" className="text-xs font-semibold text-[#082B55]">
              Live Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-red-600"
            >
              Logout
            </button>
          </div>
          <nav className="flex w-full gap-1.5 overflow-x-auto pt-2">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    isActive
                      ? "bg-[#082B55] text-white"
                      : "bg-[#F5F7FA] text-slate-600"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main className="flex-1 p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
