import { useEffect, useState } from "react";
import { Save, Loader2, Shield, Plus, Trash2 } from "lucide-react";
import { adminApi } from "../../api/client";
import { useSiteData } from "../../context/SiteDataContext";
import { useAuth } from "../AuthContext";
import RichTextEditor from "../components/RichTextEditor";
import ImageUploader from "../components/ImageUploader";

export default function SettingsPage() {
  const { refresh: refreshPublicSite, aboutPage: fallbackAboutPage } = useSiteData();
  const { admin, refreshMe } = useAuth();
  const [settings, setSettings] = useState(null);
  const [tab, setTab] = useState("company");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [profileForm, setProfileForm] = useState({ name: "", avatar: "" });
  const [profileMsg, setProfileMsg] = useState("");
  const [passForm, setPassForm] = useState({ currentPassword: "", newPassword: "" });
  const [passMsg, setPassMsg] = useState("");

  useEffect(() => {
    if (admin) {
      setProfileForm({ name: admin.name || "", avatar: admin.avatar || "" });
    }
  }, [admin]);

  useEffect(() => {
    adminApi
      .getSettings()
      .then(setSettings)
      .finally(() => setLoading(false));
  }, []);

  const updateCompany = (key, val) => {
    setSettings((prev) => ({
      ...prev,
      companyInfo: { ...(prev?.companyInfo || {}), [key]: val },
    }));
  };

  const updateContact = (key, val) => {
    setSettings((prev) => ({
      ...prev,
      contactDetails: { ...(prev?.contactDetails || {}), [key]: val },
    }));
  };

  const updateBranding = (key, val) => {
    setSettings((prev) => ({
      ...prev,
      branding: { ...(prev?.branding || {}), [key]: val },
    }));
  };

  const updateAboutPage = (key, val) => {
    setSettings((prev) => ({
      ...prev,
      aboutPage: {
        headline: fallbackAboutPage?.headline || "Founded on Sourcing Integrity & Supply Reliability.",
        vision: fallbackAboutPage?.vision || "",
        mission: fallbackAboutPage?.mission || "",
        highlights: fallbackAboutPage?.highlights || [],
        ...(prev?.aboutPage || {}),
        [key]: val,
      },
    }));
  };

  const updateSlide = (idx, key, val) => {
    setSettings((prev) => {
      const slides = [...(prev?.heroSlides || [])];
      slides[idx] = { ...slides[idx], [key]: val };
      return { ...prev, heroSlides: slides };
    });
  };

  const updateCommitment = (idx, key, val) => {
    setSettings((prev) => {
      const items = [...(prev?.commitments || [])];
      items[idx] = { ...items[idx], [key]: val };
      return { ...prev, commitments: items };
    });
  };

  const updateProcess = (idx, key, val) => {
    setSettings((prev) => {
      const items = [...(prev?.processStages || [])];
      items[idx] = { ...items[idx], [key]: val };
      return { ...prev, processStages: items };
    });
  };

  const updateDivision = (idx, key, val) => {
    setSettings((prev) => {
      const divisions = [...(prev?.companyInfo?.divisions || [])];
      divisions[idx] = { ...divisions[idx], [key]: val };
      return { ...prev, companyInfo: { ...(prev?.companyInfo || {}), divisions } };
    });
  };

  const updateAchievement = (idx, key, val) => {
    setSettings((prev) => {
      const items = [...(prev?.achievements || [])];
      items[idx] = { ...items[idx], [key]: val };
      return { ...prev, achievements: items };
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      await adminApi.updateSettings({
        branding: settings.branding,
        companyInfo: settings.companyInfo,
        aboutPage: settings.aboutPage,
        contactDetails: settings.contactDetails,
        heroSlides: settings.heroSlides,
        commitments: settings.commitments,
        processStages: settings.processStages,
        achievements: settings.achievements,
      });
      await refreshPublicSite();
      setMsg("All site settings saved and synced to the live website.");
    } catch (err) {
      setMsg(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPassMsg("");
    try {
      const res = await adminApi.changePassword(passForm);
      setPassMsg(res.message);
      setPassForm({ currentPassword: "", newPassword: "" });
    } catch (err) {
      setPassMsg(err.message);
    }
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setProfileMsg("");
    try {
      const res = await adminApi.updateProfile(profileForm);
      await refreshMe();
      setProfileMsg(res.message || "Admin profile updated.");
    } catch (err) {
      setProfileMsg(err.message);
    }
  };

  if (loading || !settings) {
    return <div className="p-8 text-sm text-gray-400">Loading settings...</div>;
  }

  const c = settings.companyInfo || {};
  const ab = {
    headline: fallbackAboutPage?.headline || "Founded on Sourcing Integrity & Supply Reliability.",
    vision: fallbackAboutPage?.vision || "",
    mission: fallbackAboutPage?.mission || "",
    highlights: fallbackAboutPage?.highlights || [],
    ...(settings.aboutPage || {}),
  };
  const ct = settings.contactDetails || {};
  const br = settings.branding || {};
  const slides = settings.heroSlides || [];
  const commitments = settings.commitments || [];
  const processStages = settings.processStages || [];
  const divisions = c.divisions || [];
  const achievements = settings.achievements || [];

  const tabs = [
    { id: "company", label: "Company & About" },
    { id: "branding", label: "Branding & Logos" },
    { id: "hero", label: "Home Hero Slider" },
    { id: "divisions", label: "Divisions & Timeline" },
    { id: "sections", label: "Why Choose Us & Process" },
    { id: "contact", label: "Contact & Security" },
  ];

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Site Settings &amp; Home Sections</h1>
          <p className="text-sm text-gray-500">
            Dynamically edit your Home page hero slider, About content, Why Choose Us, Process, and Contact details
          </p>
        </div>
      </div>

      <div className="inline-flex flex-wrap gap-1 rounded-xl border border-gray-200 bg-white p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              tab === t.id ? "bg-[#465FFF] text-white" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSave} className="rounded-2xl border border-gray-200 bg-white p-6 space-y-6">
        {tab === "company" && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Company Name</label>
                <input
                  type="text"
                  value={c.name || ""}
                  onChange={(e) => updateCompany("name", e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Established Year</label>
                <input
                  type="number"
                  value={c.establishedYear || ""}
                  onChange={(e) => updateCompany("establishedYear", Number(e.target.value))}
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Home About Headline / Tagline</label>
              <input
                type="text"
                value={c.tagline || ""}
                onChange={(e) => updateCompany("tagline", e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Short About Lead (Home &amp; Footer)</label>
              <textarea
                rows={2}
                value={c.aboutShort || ""}
                onChange={(e) => updateCompany("aboutShort", e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Full About Content (Rich Text Editor)
              </label>
              <RichTextEditor value={c.aboutFull || ""} onChange={(html) => updateCompany("aboutFull", html)} />
            </div>

            <hr className="border-gray-100" />
            <p className="text-xs font-bold uppercase tracking-wider text-[#465FFF]">
              About Us Page — Headline, Vision, Mission &amp; Highlights
            </p>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">About Page Headline</label>
              <input
                type="text"
                value={ab.headline ?? "Founded on Sourcing Integrity & Supply Reliability."}
                onChange={(e) => updateAboutPage("headline", e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
              />
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Our Vision (Rich Text Editor)
                </label>
                <RichTextEditor
                  value={ab.vision || ""}
                  onChange={(html) => updateAboutPage("vision", html)}
                  placeholder="Write your company vision..."
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Our Mission (Rich Text Editor)
                </label>
                <RichTextEditor
                  value={ab.mission || ""}
                  onChange={(html) => updateAboutPage("mission", html)}
                  placeholder="Write your company mission..."
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Key Highlights (comma-separated)
              </label>
              <input
                type="text"
                value={(ab.highlights || []).join(", ")}
                onChange={(e) =>
                  updateAboutPage(
                    "highlights",
                    e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean)
                  )
                }
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
              />
            </div>
          </div>
        )}

        {tab === "branding" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Browser Site Title
                </label>
                <input
                  type="text"
                  value={br.siteTitle || ""}
                  onChange={(e) => updateBranding("siteTitle", e.target.value)}
                  placeholder="F&M Associates | Industrial Solutions"
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Admin Panel Brand Title
                </label>
                <input
                  type="text"
                  value={br.adminTitle || ""}
                  onChange={(e) => updateBranding("adminTitle", e.target.value)}
                  placeholder="F&M ASSOCIATES"
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
                />
              </div>
            </div>

            <ImageUploader
              label="Frontend Website Logo (Navbar, Footer & About)"
              value={br.frontendLogo || ""}
              onChange={(url) => updateBranding("frontendLogo", url)}
            />

            <ImageUploader
              label="Admin Panel Logo (Sidebar & Admin Login)"
              value={br.adminLogo || ""}
              onChange={(url) => updateBranding("adminLogo", url)}
            />

            <ImageUploader
              label="Browser Favicon (Square PNG / ICO / SVG recommended)"
              value={br.favicon || ""}
              onChange={(url) => updateBranding("favicon", url)}
            />
          </div>
        )}

        {tab === "hero" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-800">Hero Slider Slides ({slides.length})</p>
              <button
                type="button"
                onClick={() =>
                  setSettings((prev) => ({
                    ...prev,
                    heroSlides: [
                      ...(prev?.heroSlides || []),
                      {
                        id: Date.now(),
                        number: String((prev?.heroSlides?.length || 0) + 1).padStart(2, "0"),
                        divisionTitle: "New Division",
                        divisionSubtitle: "Subtitle",
                        eyebrow: "NEW SLIDE",
                        headline: "Slide Headline",
                        description: "Slide description...",
                        primaryCtaText: "Explore",
                        primaryCtaLink: "/products",
                        secondaryCtaText: "Contact Our Team",
                        secondaryCtaLink: "/contact",
                        stats: "Industrial Quality",
                        image: "",
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#ECF3FF] px-3 py-1.5 text-xs font-semibold text-[#465FFF]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Slide
              </button>
            </div>

            {slides.map((slide, idx) => (
              <div key={slide.id || idx} className="rounded-2xl border border-gray-200 p-5 space-y-4 bg-gray-50/40">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#465FFF]">
                    Slide #{idx + 1}
                  </span>
                  {slides.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setSettings((prev) => ({
                          ...prev,
                          heroSlides: prev.heroSlides.filter((_, i) => i !== idx),
                        }))
                      }
                      className="text-red-500 hover:bg-red-50 p-1.5 rounded-lg"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Eyebrow"
                    value={slide.eyebrow || ""}
                    onChange={(e) => updateSlide(idx, "eyebrow", e.target.value)}
                    className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#465FFF]"
                  />
                  <input
                    type="text"
                    placeholder="Division Title"
                    value={slide.divisionTitle || ""}
                    onChange={(e) => updateSlide(idx, "divisionTitle", e.target.value)}
                    className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#465FFF]"
                  />
                  <input
                    type="text"
                    placeholder="Stats Badge"
                    value={slide.stats || ""}
                    onChange={(e) => updateSlide(idx, "stats", e.target.value)}
                    className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#465FFF]"
                  />
                </div>

                <input
                  type="text"
                  placeholder="Main Headline"
                  value={slide.headline || ""}
                  onChange={(e) => updateSlide(idx, "headline", e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm font-semibold outline-none focus:border-[#465FFF]"
                />

                <textarea
                  rows={2}
                  placeholder="Slide Description"
                  value={slide.description || ""}
                  onChange={(e) => updateSlide(idx, "description", e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#465FFF]"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Primary CTA Text"
                    value={slide.primaryCtaText || ""}
                    onChange={(e) => updateSlide(idx, "primaryCtaText", e.target.value)}
                    className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#465FFF]"
                  />
                  <input
                    type="text"
                    placeholder="Primary CTA Link"
                    value={slide.primaryCtaLink || ""}
                    onChange={(e) => updateSlide(idx, "primaryCtaLink", e.target.value)}
                    className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#465FFF]"
                  />
                </div>

                <ImageUploader
                  label="Slide Background Image"
                  value={slide.image || ""}
                  onChange={(url) => updateSlide(idx, "image", url)}
                />
              </div>
            ))}
          </div>
        )}

        {tab === "divisions" && (
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-900">Business Divisions ({divisions.length})</h3>
              {divisions.map((div, idx) => (
                <div key={div.id || idx} className="rounded-2xl border border-gray-200 p-5 space-y-3 bg-gray-50/40">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Division Title"
                      value={div.title || ""}
                      onChange={(e) => updateDivision(idx, "title", e.target.value)}
                      className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold outline-none focus:border-[#465FFF]"
                    />
                    <input
                      type="text"
                      placeholder="Tagline"
                      value={div.tagline || ""}
                      onChange={(e) => updateDivision(idx, "tagline", e.target.value)}
                      className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#465FFF]"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Division Description"
                    value={div.description || ""}
                    onChange={(e) => updateDivision(idx, "description", e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#465FFF]"
                  />
                  <ImageUploader
                    label="Division Cover Image"
                    value={div.image || ""}
                    onChange={(url) => updateDivision(idx, "image", url)}
                  />
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-900">Company Milestones / Achievements</h3>
                <button
                  type="button"
                  onClick={() =>
                    setSettings((prev) => ({
                      ...prev,
                      achievements: [...(prev?.achievements || []), { year: "2026", title: "New Milestone", detail: "" }],
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-xl bg-[#ECF3FF] px-3 py-1.5 text-xs font-semibold text-[#465FFF]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Milestone
                </button>
              </div>
              {achievements.map((ach, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3.5 rounded-xl border border-gray-200 bg-gray-50/50 items-center">
                  <input
                    type="text"
                    value={ach.year || ""}
                    onChange={(e) => updateAchievement(idx, "year", e.target.value)}
                    className="sm:col-span-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none"
                    placeholder="Year"
                  />
                  <input
                    type="text"
                    value={ach.title || ""}
                    onChange={(e) => updateAchievement(idx, "title", e.target.value)}
                    className="sm:col-span-4 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold outline-none"
                    placeholder="Title"
                  />
                  <input
                    type="text"
                    value={ach.detail || ""}
                    onChange={(e) => updateAchievement(idx, "detail", e.target.value)}
                    className="sm:col-span-5 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none"
                    placeholder="Details"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((prev) => ({
                        ...prev,
                        achievements: prev.achievements.filter((_, i) => i !== idx),
                      }))
                    }
                    className="sm:col-span-1 p-2 text-red-500 hover:bg-red-50 rounded-lg justify-self-end"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "sections" && (
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-900">
                  Why Choose F&amp;M (Commitments) ({commitments.length})
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setSettings((prev) => {
                      const nextNum = String((prev?.commitments?.length || 0) + 1).padStart(2, "0");
                      return {
                        ...prev,
                        commitments: [
                          ...(prev?.commitments || []),
                          { number: nextNum, title: "New Commitment", description: "" },
                        ],
                      };
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#ECF3FF] px-3 py-1.5 text-xs font-semibold text-[#465FFF]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Commitment
                </button>
              </div>
              {commitments.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3.5 rounded-xl border border-gray-200 bg-gray-50/50 items-center"
                >
                  <input
                    type="text"
                    value={item.number || ""}
                    onChange={(e) => updateCommitment(idx, "number", e.target.value)}
                    className="sm:col-span-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none"
                    placeholder="01"
                  />
                  <input
                    type="text"
                    value={item.title || ""}
                    onChange={(e) => updateCommitment(idx, "title", e.target.value)}
                    className="sm:col-span-4 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold outline-none"
                    placeholder="Title"
                  />
                  <input
                    type="text"
                    value={item.description || ""}
                    onChange={(e) => updateCommitment(idx, "description", e.target.value)}
                    className="sm:col-span-5 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none"
                    placeholder="Description"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((prev) => ({
                        ...prev,
                        commitments: prev.commitments.filter((_, i) => i !== idx),
                      }))
                    }
                    className="sm:col-span-1 p-2 text-red-500 hover:bg-red-50 rounded-lg justify-self-end"
                    title="Delete commitment"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-900">
                  Business Process Stages ({processStages.length})
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setSettings((prev) => {
                      const nextStep = String((prev?.processStages?.length || 0) + 1).padStart(2, "0");
                      return {
                        ...prev,
                        processStages: [
                          ...(prev?.processStages || []),
                          { step: nextStep, title: "New Stage", description: "" },
                        ],
                      };
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#ECF3FF] px-3 py-1.5 text-xs font-semibold text-[#465FFF]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Stage
                </button>
              </div>
              {processStages.map((stage, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3.5 rounded-xl border border-gray-200 bg-gray-50/50 items-center"
                >
                  <input
                    type="text"
                    value={stage.step || ""}
                    onChange={(e) => updateProcess(idx, "step", e.target.value)}
                    className="sm:col-span-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none"
                    placeholder="01"
                  />
                  <input
                    type="text"
                    value={stage.title || ""}
                    onChange={(e) => updateProcess(idx, "title", e.target.value)}
                    className="sm:col-span-4 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold outline-none"
                    placeholder="Step Title"
                  />
                  <input
                    type="text"
                    value={stage.description || ""}
                    onChange={(e) => updateProcess(idx, "description", e.target.value)}
                    className="sm:col-span-5 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none"
                    placeholder="Step Description"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((prev) => ({
                        ...prev,
                        processStages: prev.processStages.filter((_, i) => i !== idx),
                      }))
                    }
                    className="sm:col-span-1 p-2 text-red-500 hover:bg-red-50 rounded-lg justify-self-end"
                    title="Delete stage"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "contact" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Contact Email</label>
                <input
                  type="email"
                  value={ct.email || ""}
                  onChange={(e) => {
                    updateContact("email", e.target.value);
                    updateCompany("email", e.target.value);
                  }}
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Business Hours</label>
                <input
                  type="text"
                  value={c.businessHours || ""}
                  onChange={(e) => updateCompany("businessHours", e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Office Address</label>
              <input
                type="text"
                value={ct.address || ""}
                onChange={(e) => {
                  updateContact("address", e.target.value);
                  updateCompany("address", e.target.value);
                }}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Phone Numbers (comma-separated)</label>
              <input
                type="text"
                value={(ct.phones || []).join(", ")}
                onChange={(e) => {
                  const arr = e.target.value.split(",").map((s) => s.trim()).filter(Boolean);
                  updateContact("phones", arr);
                  updateCompany("phones", arr);
                }}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Google Map Embed URL</label>
              <input
                type="text"
                value={ct.mapEmbedUrl || ""}
                onChange={(e) => updateContact("mapEmbedUrl", e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
              />
            </div>

            <div className="rounded-2xl border border-gray-200 bg-gray-50/50 p-4 space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#465FFF]">
                Floating Live Chat (WhatsApp &amp; Messenger)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    WhatsApp Number (with country code, no +)
                  </label>
                  <input
                    type="text"
                    value={ct.whatsappNumber ?? "8801733448996"}
                    onChange={(e) => updateContact("whatsappNumber", e.target.value)}
                    placeholder="8801733448996"
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Messenger Page Username (m.me/username)
                  </label>
                  <input
                    type="text"
                    value={ct.messengerUsername ?? "fnmassociates"}
                    onChange={(e) => updateContact("messengerUsername", e.target.value)}
                    placeholder="fnmassociates"
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Default WhatsApp Greeting Message
                </label>
                <input
                  type="text"
                  value={ct.whatsappMessage ?? "Hello F&M Associates, I would like to inquire about your products."}
                  onChange={(e) => updateContact("whatsappMessage", e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
                />
              </div>
              <div className="flex flex-wrap gap-6">
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                  <input
                    type="checkbox"
                    checked={ct.enableWhatsapp !== false}
                    onChange={(e) => updateContact("enableWhatsapp", e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 text-[#465FFF]"
                  />
                  Show WhatsApp Chat Button
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                  <input
                    type="checkbox"
                    checked={ct.enableMessenger !== false}
                    onChange={(e) => updateContact("enableMessenger", e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 text-[#465FFF]"
                  />
                  Show Messenger Chat Button
                </label>
              </div>
            </div>
          </div>
        )}

        {msg && <p className="text-sm font-medium text-emerald-600">{msg}</p>}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-[#465FFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#374ee0] disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save All Changes
        </button>
      </form>

      {tab === "contact" && (
        <>
          <form onSubmit={handleProfileSave} className="rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
            <h2 className="text-base font-bold text-gray-900">Admin Profile (Name &amp; Avatar)</h2>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">Display Name</label>
              <input
                type="text"
                required
                value={profileForm.name}
                onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="F&M Admin"
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
              />
            </div>
            <ImageUploader
              label="Admin Profile Photo"
              value={profileForm.avatar}
              onChange={(url) => setProfileForm((p) => ({ ...p, avatar: url }))}
            />
            {profileMsg && <p className="text-sm text-emerald-600 font-medium">{profileMsg}</p>}
            <button
              type="submit"
              className="rounded-xl bg-[#465FFF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#374ee0]"
            >
              Update Admin Profile
            </button>
          </form>

          <form onSubmit={handlePasswordChange} className="rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[#465FFF]" />
            <h2 className="text-base font-bold text-gray-900">Change Admin Password</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="password"
              required
              placeholder="Current Password"
              value={passForm.currentPassword}
              onChange={(e) => setPassForm((p) => ({ ...p, currentPassword: e.target.value }))}
              className="rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
            />
            <input
              type="password"
              required
              minLength={6}
              placeholder="New Password (min 6 chars)"
              value={passForm.newPassword}
              onChange={(e) => setPassForm((p) => ({ ...p, newPassword: e.target.value }))}
              className="rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
            />
          </div>
          {passMsg && <p className="text-sm text-[#465FFF] font-medium">{passMsg}</p>}
          <button
            type="submit"
            className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-50"
          >
            Update Password
          </button>
        </form>
        </>
      )}
    </div>
  );
}
