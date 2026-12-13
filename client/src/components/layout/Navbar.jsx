import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowUpRight, Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import BrandLogo from "../common/BrandLogo";
import DynamicIcon from "../common/DynamicIcon";
import { useSite } from "../../context/SiteContext";

export default function Navbar() {
  const { settings, navServices } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visibleItems = [...(settings.navbarItems || [])]
    .filter((item) => item.isVisible !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const linkItems = visibleItems.filter((i) => !i.isButton);
  const buttonItems = visibleItems.filter((i) => i.isButton);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/95 shadow-soft backdrop-blur-md"
          : "border-b border-slate-100 bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="container-agency flex h-20 items-center justify-between gap-6">
        <Link to="/" aria-label="Sharvi Digital Solutions Home" className="shrink-0">
          <BrandLogo logoUrl={settings.logoUrl} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
          {linkItems.map((item) => {
            const hasServicesDropdown =
              item.hasDropdown && (item.dropdownSource === "services" || item.children?.length > 0);

            if (hasServicesDropdown) {
              const dropdownEntries =
                item.dropdownSource === "services" && navServices.length > 0
                  ? navServices.map((s) => ({
                      label: s.title,
                      path: `/services/${s.slug}`,
                      description: s.shortDescription,
                      icon: s.icon,
                    }))
                  : (item.children || []).map((c) => ({
                      label: c.label,
                      path: c.path,
                      description: c.description,
                      icon: "Sparkles",
                    }));

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                        isActive
                          ? "text-[#FF5A24]"
                          : "text-[#082B55] hover:bg-[#F5F7FA] hover:text-[#FF5A24]"
                      }`
                    }
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </NavLink>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 top-full w-[540px] pt-2"
                      >
                        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-elevated">
                          <div className="mb-2 flex items-center justify-between px-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                              Core Capabilities
                            </span>
                            <Link
                              to="/services"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF5A24] hover:underline"
                            >
                              All Services <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {dropdownEntries.slice(0, 6).map((entry) => (
                              <Link
                                key={entry.path}
                                to={entry.path}
                                className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F5F7FA]"
                              >
                                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#082B55]/5 text-[#082B55] transition-colors group-hover:bg-[#FF5A24] group-hover:text-white">
                                  <DynamicIcon name={entry.icon} className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                  <div className="truncate text-sm font-semibold text-[#061B35] group-hover:text-[#FF5A24]">
                                    {entry.label}
                                  </div>
                                  {entry.description && (
                                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                                      {entry.description}
                                    </p>
                                  )}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-[#FF5A24]"
                      : "text-[#082B55] hover:bg-[#F5F7FA] hover:text-[#FF5A24]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${(settings.phone || "+918999413686").replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#082B55] hover:text-[#FF5A24]"
          >
            <Phone className="h-3.5 w-3.5 text-[#FF5A24]" />
            <span>{settings.phone}</span>
          </a>
          {buttonItems.map((btn) => (
            <Link key={btn.label} to={btn.path} className="btn-primary px-5 py-2.5">
              {btn.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#082B55] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="container-agency space-y-1 py-4">
              {linkItems.map((item) => {
                if (item.hasDropdown && navServices.length > 0) {
                  return (
                    <div key={item.label}>
                      <div className="flex items-center justify-between">
                        <NavLink
                          to={item.path}
                          className="flex-1 rounded-lg px-3 py-2.5 text-sm font-semibold text-[#082B55]"
                        >
                          {item.label}
                        </NavLink>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((s) => !s)}
                          className="rounded-lg p-2 text-slate-500"
                          aria-label="Toggle Services Submenu"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              mobileServicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                      {mobileServicesOpen && (
                        <div className="ml-4 space-y-1 border-l border-slate-200 pl-3 pb-2">
                          {navServices.map((s) => (
                            <Link
                              key={s._id || s.slug}
                              to={`/services/${s.slug}`}
                              className="block rounded-lg px-2 py-1.5 text-xs font-medium text-slate-600 hover:text-[#FF5A24]"
                            >
                              {s.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.label}
                    to={item.path}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2.5 text-sm font-semibold ${
                        isActive ? "bg-[#F5F7FA] text-[#FF5A24]" : "text-[#082B55]"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              })}

              <div className="pt-3 space-y-2 border-t border-slate-100">
                {buttonItems.map((btn) => (
                  <Link
                    key={btn.label}
                    to={btn.path}
                    className="btn-primary w-full justify-center"
                  >
                    {btn.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
