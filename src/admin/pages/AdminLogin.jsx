import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Lock, Mail, Eye, EyeOff, ArrowLeft, ShieldCheck, ArrowRight, Loader2 } from "lucide-react";
import { useAuth } from "../AuthContext";
import { useSiteData } from "../../context/SiteDataContext";
import { photo } from "../../utils/img";

export default function AdminLogin() {
  const { login } = useAuth();
  const { branding, companyInfo } = useSiteData();
  const navigate = useNavigate();

  const [email, setEmail] = useState("admin@fnmassociates.com");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      setError(err.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#0D1522] text-white">
      {/* Left Architectural Editorial Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#F5F4F0] text-[#111C2D] flex-col justify-between p-12 xl:p-16">
        {/* Subtle Architectural Blueprint Lines & Watermark */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(17,28,45,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,28,45,0.05) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="pointer-events-none absolute -right-28 -bottom-28 h-[420px] w-[420px] rounded-full border border-[#111C2D]/10" />
        <div className="pointer-events-none absolute -right-14 -bottom-14 h-[300px] w-[300px] rounded-full border border-[#F47721]/25" />

        {/* Top Brand Header */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            {branding?.adminLogo ? (
              <img
                src={photo(branding.adminLogo)}
                alt={branding.adminTitle || "Admin"}
                className="h-10 max-w-[160px] object-contain"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#111C2D] text-[#F5F4F0] font-['Manrope'] font-extrabold text-sm tracking-wider">
                F&amp;M
              </div>
            )}
            <div>
              <p className="font-['Manrope'] text-sm font-extrabold tracking-wide uppercase text-[#111C2D]">
                {branding?.adminTitle || "F&M Associates"}
              </p>
              <p className="text-[11px] font-medium tracking-widest uppercase text-[#6D7785]">
                Executive Portal
              </p>
            </div>
          </div>

          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#6D7785]">
            Est. {companyInfo?.establishedYear || 2013}
          </span>
        </div>

        {/* Center Editorial Statement */}
        <div className="relative z-10 max-w-lg my-auto space-y-7">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[1px] w-8 bg-[#F47721]" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#F47721]">
              Corporate Command Suite
            </span>
          </div>

          <h1 className="font-['Manrope'] text-4xl xl:text-[44px] font-extrabold tracking-tight leading-[1.12] text-[#111C2D]">
            Precision Governance for Industrial Excellence.
          </h1>

          <p className="text-[15px] leading-relaxed text-[#4B5563]">
            Curate product catalogs, infrastructure case studies, corporate news, and client inquiries with refined control and real-time synchronization.
          </p>

          {/* Minimalist Division Pillars */}
          <div className="pt-4 space-y-3 border-t border-[#111C2D]/10">
            {[
              { num: "01", label: "Construction Chemicals" },
              { num: "02", label: "Pigments & Coatings" },
              { num: "03", label: "Automobile Engineering" },
            ].map((item) => (
              <div key={item.num} className="flex items-center justify-between text-xs py-1">
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-[#F47721]">{item.num}</span>
                  <span className="font-semibold text-[#111C2D]">{item.label}</span>
                </div>
                <span className="h-1.5 w-1.5 rounded-full bg-[#111C2D]/25" />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Attribution */}
        <div className="relative z-10 flex items-center justify-between text-xs text-[#6D7785]">
          <span>Dhaka, Bangladesh</span>
          <span>Secured by JWT &amp; MongoDB Atlas</span>
        </div>
      </div>

      {/* Right Obsidian Sign-In Panel */}
      <div className="flex-1 relative flex flex-col justify-center items-center px-6 py-12 overflow-hidden">
        {/* Subtle Warm Amber Glow */}
        <div className="pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-full bg-[#F47721]/10 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#174F9D]/15 blur-[120px]" />

        <div className="relative z-10 w-full max-w-[420px]">
          <div className="mb-8 flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return to Site
            </Link>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400/90">
              <ShieldCheck className="h-3.5 w-3.5" />
              Encrypted Access
            </span>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#131D2E]/90 p-8 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4 lg:hidden">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F47721] text-white font-bold text-sm">
                  F&amp;M
                </span>
                <span className="font-['Manrope'] font-bold text-base">
                  {branding?.adminTitle || "F&M Associates"}
                </span>
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F47721] mb-1.5">
                Administrator Sign In
              </p>
              <h2 className="font-['Manrope'] text-2xl font-bold tracking-tight text-white">
                Access Control Center
              </h2>
            </div>

            {error && (
              <div className="mb-6 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@fnmassociates.com"
                    className="w-full rounded-xl border border-white/10 bg-[#0D1522]/80 pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full rounded-xl border border-white/10 bg-[#0D1522]/80 pl-10 pr-11 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/20 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((s) => !s)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F47721] hover:bg-[#e06512] py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(244,119,33,0.3)] disabled:opacity-60 transition-all"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    Sign in to Admin
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
              <span>Default: <code className="text-slate-200">admin@fnmassociates.com</code></span>
              <code className="text-[#F47721]">Admin@12345</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
