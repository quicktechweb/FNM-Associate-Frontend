import { useState } from "react";
import { NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Layers,
  Briefcase,
  Wrench,
  Newspaper,
  Users,
  Building2,
  Handshake,
  Image as ImageIcon,
  Mail,
  Settings,
  Search,
  Bell,
  Moon,
  Sun,
  Menu,
  X,
  LogOut,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "../AuthContext";
import { useSiteData } from "../../context/SiteDataContext";
import { photo } from "../../utils/img";
import defaultLogo from "../../assets/logo.png";

const navSections = [
  {
    title: "MENU",
    items: [
      { label: "Dashboard", to: "/admin", icon: LayoutDashboard, end: true },
      { label: "Inquiries", to: "/admin/inquiries", icon: Mail },
    ],
  },
  {
    title: "CATALOG & WORK",
    items: [
      { label: "Products", to: "/admin/products", icon: Package },
      { label: "Categories", to: "/admin/categories", icon: Layers },
      { label: "Projects", to: "/admin/projects", icon: Briefcase },
      { label: "Services", to: "/admin/services", icon: Wrench },
    ],
  },
  {
    title: "CORPORATE",
    items: [
      { label: "News & Events", to: "/admin/news-events", icon: Newspaper },
      { label: "Team Members", to: "/admin/team", icon: Users },
      { label: "Partners", to: "/admin/partners", icon: Handshake },
      { label: "Sister Concerns", to: "/admin/sister-concerns", icon: Building2 },
      { label: "Gallery", to: "/admin/gallery", icon: ImageIcon },
    ],
  },
  {
    title: "SYSTEM",
    items: [{ label: "Site Settings", to: "/admin/settings", icon: Settings }],
  },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const { branding, companyInfo } = useSiteData();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("fnm_admin_theme") === "dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState("");

  const toggleTheme = () => {
    setDark((prev) => {
      const next = !prev;
      localStorage.setItem("fnm_admin_theme", next ? "dark" : "light");
      return next;
    });
  };

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  const handleQuickJump = (e) => {
    e.preventDefault();
    const q = quickQuery.trim().toLowerCase();
    if (!q) return;
    const all = navSections.flatMap((s) => s.items);
    const match = all.find((i) => i.label.toLowerCase().includes(q));
    if (match) {
      navigate(match.to);
      setQuickQuery("");
    }
  };

  return (
    <div
      className={`admin-shell min-h-screen flex transition-colors duration-200 ${
        dark ? "admin-dark bg-[#0B1120] text-slate-100" : "bg-[#F9FAFB] text-gray-900"
      }`}
    >
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Fixed Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[260px] flex flex-col border-r transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } ${dark ? "bg-[#111827] border-slate-800" : "bg-white border-gray-200"}`}
      >
        <div className="flex h-16 items-center justify-between px-5 border-b border-inherit">
          <Link to="/admin" className="flex items-center gap-2.5">
            <img
              src={branding?.adminLogo ? photo(branding.adminLogo) : defaultLogo}
              alt={branding?.adminTitle || companyInfo?.name || "F&M ASSOCIATES"}
              className="h-9 max-w-[140px] object-contain rounded-lg"
            />
            <div className="min-w-0">
              <span className="block text-sm font-bold tracking-tight leading-none truncate">
                {branding?.adminTitle || companyInfo?.name || "F&M ASSOCIATES"}
              </span>
              <span className="block text-[11px] text-gray-400 mt-0.5">Corporate CMS</span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-gray-500 hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
          {navSections.map((section) => (
            <div key={section.title}>
              <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                {section.title}
              </p>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.end}
                        onClick={() => setSidebarOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                            isActive
                              ? dark
                                ? "bg-[#465FFF]/20 text-[#818CF8]"
                                : "bg-[#ECF3FF] text-[#465FFF]"
                              : dark
                              ? "text-slate-300 hover:bg-slate-800/70"
                              : "text-gray-600 hover:bg-gray-100/80 hover:text-gray-900"
                          }`
                        }
                      >
                        <Icon className="h-[18px] w-[18px] shrink-0" />
                        <span>{item.label}</span>
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-inherit">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
              dark
                ? "border-slate-700 text-slate-200 hover:bg-slate-800"
                : "border-gray-200 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Live Website
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-[260px]">
        {/* Topbar */}
        <header
          className={`sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b px-4 sm:px-6 ${
            dark ? "bg-[#111827] border-slate-800" : "bg-white border-gray-200"
          }`}
        >
          <div className="flex items-center gap-3 flex-1">
            <button
              type="button"
              onClick={() => setSidebarOpen((o) => !o)}
              className={`p-2 rounded-xl border ${
                dark ? "border-slate-700 text-slate-300 hover:bg-slate-800" : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
              aria-label="Toggle sidebar"
            >
              <Menu className="h-4 w-4" />
            </button>

            <form onSubmit={handleQuickJump} className="hidden sm:flex items-center relative max-w-sm w-full">
              <Search className="h-4 w-4 text-gray-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="Search or type section (e.g. products)..."
                className={`w-full rounded-xl border pl-10 pr-12 py-2 text-sm outline-none transition-colors ${
                  dark
                    ? "bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-[#465FFF]"
                    : "bg-gray-50/60 border-gray-200 text-gray-800 placeholder:text-gray-400 focus:bg-white focus:border-[#465FFF]"
                }`}
              />
              <span className="absolute right-2.5 rounded-md border border-gray-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-gray-400">
                ⌘K
              </span>
            </form>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                dark
                  ? "border-slate-700 text-slate-200 hover:bg-slate-800"
                  : "border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
              title="Open public website in a new tab"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#465FFF]" />
              <span className="hidden sm:inline">Visit Site</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              className={`p-2.5 rounded-full border transition-colors ${
                dark ? "border-slate-700 text-amber-400 hover:bg-slate-800" : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
              title={dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              to="/admin/inquiries"
              className={`relative p-2.5 rounded-full border transition-colors ${
                dark ? "border-slate-700 text-slate-300 hover:bg-slate-800" : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
              title="Inquiries"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-orange-500" />
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((m) => !m)}
                className="flex items-center gap-2.5 rounded-full pl-1.5 pr-2.5 py-1 hover:bg-gray-100/70 transition-colors"
              >
                <img
                  src={
                    admin?.avatar
                      ? photo(admin.avatar, 120, 120)
                      : branding?.adminLogo
                      ? photo(branding.adminLogo, 120, 120)
                      : defaultLogo
                  }
                  alt={admin?.name || "Admin"}
                  className="h-9 w-9 rounded-full object-contain bg-white p-0.5 border border-gray-200"
                />
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold leading-none">{admin?.name || "Admin"}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{admin?.role || "superadmin"}</p>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400 hidden md:block" />
              </button>

              {menuOpen && (
                <div
                  className={`absolute right-0 mt-2 w-52 rounded-2xl border shadow-lg p-1.5 z-50 ${
                    dark ? "bg-[#111827] border-slate-700" : "bg-white border-gray-200"
                  }`}
                >
                  <div className="px-3 py-2 border-b border-gray-100">
                    <p className="text-xs font-semibold">{admin?.name}</p>
                    <p className="text-[11px] text-gray-400 truncate">{admin?.email}</p>
                  </div>
                  <Link
                    to="/admin/settings"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-gray-100/80"
                  >
                    <Settings className="h-4 w-4 text-gray-400" />
                    Account &amp; Settings
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
