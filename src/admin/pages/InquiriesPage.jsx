import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Mail,
  Trash2,
  CheckCircle2,
  Clock,
  Search,
  Phone,
  Building2,
  Send,
  Copy,
  Check,
  Inbox,
  Save,
  Layers,
} from "lucide-react";
import { adminApi } from "../../api/client";

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("") || "?";
}

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [notes, setNotes] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);
  const [notesSaved, setNotesSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminApi.list("inquiries");
      setInquiries(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const counts = useMemo(() => {
    return {
      all: inquiries.length,
      new: inquiries.filter((i) => i.status === "new").length,
      read: inquiries.filter((i) => i.status === "read").length,
      replied: inquiries.filter((i) => i.status === "replied").length,
    };
  }, [inquiries]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return inquiries.filter((i) => {
      if (filter !== "all" && i.status !== filter) return false;
      if (!q) return true;
      return [i.name, i.email, i.company, i.subject, i.division, i.message].some((v) =>
        String(v || "").toLowerCase().includes(q)
      );
    });
  }, [inquiries, filter, query]);

  const selectInquiry = async (inq) => {
    setSelected(inq);
    setNotes(inq.adminNotes || "");
    setNotesSaved(false);
    if (inq.status === "new") {
      await updateStatus(inq, "read");
    }
  };

  const updateStatus = async (item, status) => {
    const updated = await adminApi.update("inquiries", item._id, { status });
    setInquiries((prev) => prev.map((x) => (x._id === item._id ? updated : x)));
    setSelected((prev) => (prev?._id === item._id ? updated : prev));
  };

  const saveNotes = async () => {
    if (!selected) return;
    setSavingNotes(true);
    setNotesSaved(false);
    try {
      const updated = await adminApi.update("inquiries", selected._id, { adminNotes: notes });
      setInquiries((prev) => prev.map((x) => (x._id === selected._id ? updated : x)));
      setSelected(updated);
      setNotesSaved(true);
    } finally {
      setSavingNotes(false);
    }
  };

  const remove = async (item) => {
    if (!window.confirm(`Delete inquiry from ${item.name}?`)) return;
    await adminApi.remove("inquiries", item._id);
    setInquiries((prev) => prev.filter((x) => x._id !== item._id));
    if (selected?._id === item._id) setSelected(null);
  };

  const copyEmail = (email) => {
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Header + Stats Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Client Inquiries</h1>
          <p className="text-sm text-gray-500">
            Manage B2B quotation requests and contact messages from your corporate website
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-xl border border-gray-200 bg-white p-1 text-xs font-semibold shadow-2xs">
          {[
            { id: "all", label: "All", count: counts.all },
            { id: "new", label: "Unread", count: counts.new },
            { id: "read", label: "Read", count: counts.read },
            { id: "replied", label: "Replied", count: counts.replied },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors ${
                filter === tab.id ? "bg-[#465FFF] text-white" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                  filter === tab.id ? "bg-white/20 text-white" : "bg-gray-100 text-gray-600"
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Inbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List */}
        <div className="lg:col-span-5 rounded-2xl border border-gray-200 bg-white overflow-hidden">
          <div className="border-b border-gray-200 p-3.5">
            <div className="relative">
              <Search className="h-4 w-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, company, email, or subject..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50/70 pl-10 pr-4 py-2 text-sm text-gray-800 outline-none focus:bg-white focus:border-[#465FFF]"
              />
            </div>
          </div>

          <div className="divide-y divide-gray-100 max-h-[620px] overflow-y-auto">
            {loading ? (
              <div className="p-12 text-center text-sm text-gray-400">Loading inquiries...</div>
            ) : visible.length === 0 ? (
              <div className="p-12 text-center text-gray-400 flex flex-col items-center gap-2">
                <Inbox className="h-8 w-8 text-gray-300" />
                <p className="text-sm font-medium">No matching inquiries</p>
              </div>
            ) : (
              visible.map((inq) => {
                const isSelected = selected?._id === inq._id;
                const isNew = inq.status === "new";
                return (
                  <div
                    key={inq._id}
                    onClick={() => selectInquiry(inq)}
                    className={`p-4 cursor-pointer transition-colors flex items-start gap-3.5 ${
                      isSelected ? "bg-[#ECF3FF]/70" : "hover:bg-gray-50/80"
                    }`}
                  >
                    <div
                      className={`relative h-10 w-10 shrink-0 rounded-full flex items-center justify-center text-xs font-bold ${
                        isNew ? "bg-[#465FFF] text-white" : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {getInitials(inq.name)}
                      {isNew && (
                        <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-orange-500 ring-2 ring-white" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className={`text-sm truncate ${isNew ? "font-bold text-gray-900" : "font-semibold text-gray-800"}`}>
                          {inq.name}
                        </p>
                        <span className="shrink-0 text-[11px] text-gray-400">{formatDate(inq.createdAt)}</span>
                      </div>
                      <p className="text-xs font-medium text-gray-700 truncate mt-0.5">{inq.subject}</p>
                      <p className="text-xs text-gray-400 mt-1 line-clamp-1">{inq.message}</p>

                      <div className="mt-2 flex items-center gap-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${
                            inq.status === "new"
                              ? "bg-blue-50 text-blue-600"
                              : inq.status === "replied"
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {inq.status}
                        </span>
                        {inq.company && (
                          <span className="text-[11px] text-gray-400 truncate">• {inq.company}</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Detail Workspace */}
        <div className="lg:col-span-7 rounded-2xl border border-gray-200 bg-white p-6">
          {!selected ? (
            <div className="min-h-[420px] flex flex-col items-center justify-center text-center text-gray-400">
              <div className="h-14 w-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-3">
                <Mail className="h-6 w-6 text-gray-300" />
              </div>
              <p className="text-sm font-semibold text-gray-600">Select an inquiry to inspect</p>
              <p className="text-xs text-gray-400 mt-1">
                Click any message on the left to read details, reply via email, or add internal notes
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Client Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-100 pb-5">
                <div className="flex items-start gap-3.5">
                  <div className="h-12 w-12 rounded-2xl bg-[#465FFF] text-white flex items-center justify-center font-bold text-sm shrink-0">
                    {getInitials(selected.name)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h2 className="text-lg font-bold text-gray-900">{selected.name}</h2>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                          selected.status === "new"
                            ? "bg-blue-50 text-blue-600"
                            : selected.status === "replied"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {selected.status}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5 text-gray-400" />
                        <a href={`mailto:${selected.email}`} className="hover:text-[#465FFF]">
                          {selected.email}
                        </a>
                        <button
                          type="button"
                          onClick={() => copyEmail(selected.email)}
                          className="p-0.5 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-700"
                          title="Copy email"
                        >
                          {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                        </button>
                      </span>
                      {selected.phone && (
                        <a href={`tel:${selected.phone}`} className="inline-flex items-center gap-1.5 hover:text-[#465FFF]">
                          <Phone className="h-3.5 w-3.5 text-gray-400" />
                          {selected.phone}
                        </a>
                      )}
                      {selected.company && (
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 className="h-3.5 w-3.5 text-gray-400" />
                          {selected.company}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">{formatDate(selected.createdAt)}</span>
                  <button
                    type="button"
                    onClick={() => remove(selected)}
                    className="p-2 rounded-xl border border-red-200 text-red-500 hover:bg-red-50 transition-colors"
                    title="Delete inquiry"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Metadata Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl border border-gray-200 bg-gray-50/60 p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Subject</p>
                  <p className="text-sm font-semibold text-gray-900 mt-1">{selected.subject || "Website Inquiry"}</p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50/60 p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-1">
                    <Layers className="h-3 w-3" /> Division
                  </p>
                  <p className="text-sm font-semibold text-gray-900 mt-1">{selected.division || "General"}</p>
                </div>
              </div>

              {/* Message Body */}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2">
                  Client Message
                </p>
                <div className="rounded-2xl border border-gray-200 bg-gray-50/50 p-4 text-sm leading-relaxed text-gray-800 whitespace-pre-wrap">
                  {selected.message}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject || "Your Inquiry"}`)}`}
                  onClick={() => updateStatus(selected, "replied")}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#465FFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#374ee0] transition-colors"
                >
                  <Send className="h-3.5 w-3.5" />
                  Reply via Email
                </a>
                <button
                  type="button"
                  onClick={() => updateStatus(selected, "replied")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Mark Replied
                </button>
                <button
                  type="button"
                  onClick={() => updateStatus(selected, "read")}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 px-3.5 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <Clock className="h-3.5 w-3.5" />
                  Mark Read
                </button>
              </div>

              {/* Internal Admin Notes */}
              <div className="border-t border-gray-100 pt-5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-gray-700">Internal Team Notes</label>
                  {notesSaved && <span className="text-xs font-medium text-emerald-600">Notes saved</span>}
                </div>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add internal follow-up notes, quotation status, or assigned sales engineer..."
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
                />
                <button
                  type="button"
                  disabled={savingNotes}
                  onClick={saveNotes}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 px-3.5 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-60"
                >
                  <Save className="h-3.5 w-3.5" />
                  {savingNotes ? "Saving..." : "Save Notes"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
