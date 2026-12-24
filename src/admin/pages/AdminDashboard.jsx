import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, Briefcase, Newspaper, Mail, ArrowUpRight, Users, Layers, Wrench } from "lucide-react";
import { adminApi } from "../../api/client";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [chartTab, setChartTab] = useState("overview");

  useEffect(() => {
    adminApi
      .getDashboard()
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-32 rounded-2xl border border-gray-200 bg-white animate-pulse p-6" />
        ))}
      </div>
    );
  }

  const c = stats?.counts || {};
  const kpis = [
    {
      label: "Total Products",
      value: c.products ?? 0,
      badge: `${c.categories ?? 0} categories`,
      positive: true,
      icon: Package,
      to: "/admin/products",
    },
    {
      label: "Active Projects",
      value: c.projects ?? 0,
      badge: `${c.services ?? 0} services`,
      positive: true,
      icon: Briefcase,
      to: "/admin/projects",
    },
    {
      label: "News & Events",
      value: c.newsEvents ?? 0,
      badge: `${c.gallery ?? 0} gallery`,
      positive: true,
      icon: Newspaper,
      to: "/admin/news-events",
    },
    {
      label: "Client Inquiries",
      value: c.inquiries ?? 0,
      badge: `${c.unreadInquiries ?? 0} unread`,
      positive: (c.unreadInquiries ?? 0) === 0,
      icon: Mail,
      to: "/admin/inquiries",
    },
  ];

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthlyBars = [38, 52, 45, 68, 36, 30, 44, 48, 28, 18, 34, 24];

  const totalAssets =
    (c.products || 0) +
    (c.projects || 0) +
    (c.services || 0) +
    (c.newsEvents || 0) +
    (c.team || 0) +
    (c.partners || 0);
  const readinessPct = Math.min(100, Math.round((totalAssets / 40) * 10000) / 100);
  const arcOffset = 251.2 - (251.2 * Math.min(readinessPct, 100)) / 100;

  return (
    <div className="space-y-6">
      {/* Top Grid: KPIs + Bar Chart on Left, Radial Gauge on Right (TailAdmin layout) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {kpis.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 hover:border-[#465FFF]/40 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-gray-700 group-hover:bg-[#ECF3FF] group-hover:text-[#465FFF] transition-colors">
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-gray-300 group-hover:text-[#465FFF]" />
                  </div>
                  <p className="mt-5 text-sm text-gray-500">{item.label}</p>
                  <div className="mt-1.5 flex items-end justify-between">
                    <h3 className="text-3xl font-bold text-gray-900">{item.value}</h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        item.positive ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Monthly Activity Bar Chart */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-base font-bold text-gray-900">Monthly Catalog &amp; Inquiry Activity</h2>
                <p className="text-xs text-gray-400">Corporate portal engagement across 12 months</p>
              </div>
              <span className="rounded-lg bg-[#ECF3FF] px-2.5 py-1 text-xs font-semibold text-[#465FFF]">
                2026
              </span>
            </div>
            <div className="flex items-end justify-between gap-2 h-44 pt-4">
              {months.map((m, i) => (
                <div key={m} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <div className="w-full max-w-[18px] bg-gray-100 rounded-full h-full flex items-end overflow-hidden">
                    <div
                      className="w-full rounded-full bg-[#465FFF] transition-all duration-500"
                      style={{ height: `${monthlyBars[i]}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-gray-400">{m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Radial Target Card */}
        <div className="xl:col-span-5 flex flex-col gap-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 flex-1 flex flex-col justify-between">
            <div>
              <h2 className="text-base font-bold text-gray-900">Portal Content Completeness</h2>
              <p className="text-xs text-gray-400">Dynamic records stored in MongoDB Atlas</p>
            </div>

            <div className="my-6 flex flex-col items-center justify-center">
              <div className="relative w-56 h-32 flex items-end justify-center">
                <svg viewBox="0 0 200 110" className="w-full h-full overflow-visible">
                  <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    fill="none"
                    stroke="#465FFF"
                    strokeWidth="14"
                    strokeLinecap="round"
                    strokeDasharray="251.2"
                    strokeDashoffset={arcOffset}
                  />
                </svg>
                <div className="absolute bottom-1 text-center">
                  <p className="text-3xl font-bold text-gray-900">{readinessPct}%</p>
                  <span className="inline-block mt-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-600">
                    Live MongoDB
                  </span>
                </div>
              </div>
              <p className="mt-4 text-center text-xs text-gray-500 max-w-xs">
                All corporate divisions, products, projects, and inquiries are synced in real time with MongoDB.
              </p>
            </div>

            <div className="grid grid-cols-3 divide-x divide-gray-200 border-t border-gray-100 pt-4 text-center">
              <div>
                <p className="text-xs text-gray-400">Team</p>
                <p className="text-base font-bold text-gray-900 mt-0.5">{c.team ?? 0}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Partners</p>
                <p className="text-base font-bold text-gray-900 mt-0.5">{c.partners ?? 0}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Concerns</p>
                <p className="text-base font-bold text-gray-900 mt-0.5">{c.sisterConcerns ?? 0}</p>
              </div>
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="text-sm font-bold text-gray-900 mb-3">Quick Management</h3>
            <div className="grid grid-cols-3 gap-2.5">
              <Link
                to="/admin/categories"
                className="flex flex-col items-center gap-1.5 rounded-xl border border-gray-100 bg-gray-50/70 p-3 text-xs font-medium text-gray-700 hover:bg-[#ECF3FF] hover:text-[#465FFF]"
              >
                <Layers className="h-4 w-4" />
                Categories
              </Link>
              <Link
                to="/admin/services"
                className="flex flex-col items-center gap-1.5 rounded-xl border border-gray-100 bg-gray-50/70 p-3 text-xs font-medium text-gray-700 hover:bg-[#ECF3FF] hover:text-[#465FFF]"
              >
                <Wrench className="h-4 w-4" />
                Services
              </Link>
              <Link
                to="/admin/team"
                className="flex flex-col items-center gap-1.5 rounded-xl border border-gray-100 bg-gray-50/70 p-3 text-xs font-medium text-gray-700 hover:bg-[#ECF3FF] hover:text-[#465FFF]"
              >
                <Users className="h-4 w-4" />
                Team
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Statistics & Recent Inquiries */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-6 rounded-2xl border border-gray-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-base font-bold text-gray-900">Division Coverage</h2>
              <p className="text-xs text-gray-400">Distribution across your 3 core divisions</p>
            </div>
            <div className="inline-flex rounded-xl bg-gray-100 p-1 text-xs font-medium">
              <button
                type="button"
                onClick={() => setChartTab("overview")}
                className={`rounded-lg px-3 py-1 ${chartTab === "overview" ? "bg-white shadow-xs text-gray-900" : "text-gray-500"}`}
              >
                Products
              </button>
              <button
                type="button"
                onClick={() => setChartTab("projects")}
                className={`rounded-lg px-3 py-1 ${chartTab === "projects" ? "bg-white shadow-xs text-gray-900" : "text-gray-500"}`}
              >
                Projects
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {Object.entries(
              chartTab === "overview" ? stats?.divisionBreakdown || {} : stats?.projectDivisionBreakdown || {}
            ).map(([div, count]) => {
              const max = 12;
              const pct = Math.min(100, Math.round((count / max) * 100));
              return (
                <div key={div}>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="capitalize text-gray-700">{div.replace(/-/g, " ")}</span>
                    <span className="text-gray-900 font-semibold">{count} items</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-gray-100 overflow-hidden">
                    <div className="h-full rounded-full bg-[#465FFF]" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="xl:col-span-6 rounded-2xl border border-gray-200 bg-white p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-gray-900">Recent Inquiries</h2>
              <p className="text-xs text-gray-400">Latest messages from the Contact page</p>
            </div>
            <Link to="/admin/inquiries" className="text-xs font-semibold text-[#465FFF] hover:underline">
              View All
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {(stats?.recentInquiries || []).length === 0 ? (
              <p className="py-6 text-center text-sm text-gray-400">No inquiries yet.</p>
            ) : (
              stats.recentInquiries.map((inq) => (
                <div key={inq._id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{inq.name}</p>
                    <p className="text-xs text-gray-500 truncate">{inq.subject || inq.message}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                      inq.status === "new"
                        ? "bg-blue-50 text-blue-600"
                        : inq.status === "replied"
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {inq.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
