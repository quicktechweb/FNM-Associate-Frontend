import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2, X, Loader2 } from "lucide-react";
import { adminApi } from "../../api/client";
import { useSiteData } from "../../context/SiteDataContext";
import { photo } from "../../utils/img";
import { resourceConfigs } from "../resourceConfigs";
import RichTextEditor from "../components/RichTextEditor";
import ImageUploader from "../components/ImageUploader";

function slugify(str = "") {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function ResourceManager({ resourceKey }) {
  const config = resourceConfigs[resourceKey];
  const { refresh: refreshPublicSite, categories: allCategories } = useSiteData();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminApi.list(config.endpoint);
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [config.endpoint]);

  useEffect(() => {
    setQuery("");
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      config.searchKeys.some((k) => String(item[k] || "").toLowerCase().includes(q))
    );
  }, [items, query, config.searchKeys]);

  const openCreate = () => {
    const initial = {};
    config.fields.forEach((f) => {
      if (f.type === "checkbox") initial[f.name] = true;
      else if (f.type === "stringList" || f.type === "imageList" || f.type === "kvList") initial[f.name] = [];
      else if (f.type === "select" && f.options?.length) initial[f.name] = f.options[0].value;
      else initial[f.name] = "";
    });
    setEditing(null);
    setForm(initial);
    setError("");
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({ ...item });
    setError("");
    setModalOpen(true);
  };

  const handleFieldChange = (field, val) => {
    setForm((prev) => {
      const next = { ...prev, [field.name]: val };
      if (!editing) {
        const slugField = config.fields.find((f) => f.type === "slug" && f.from === field.name);
        if (slugField && !prev._slugTouched) {
          next[slugField.name] = slugify(val);
        }
      }
      return next;
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = { ...form };
      delete payload._id;
      delete payload._slugTouched;
      delete payload.createdAt;
      delete payload.updatedAt;
      delete payload.__v;

      if (editing) {
        await adminApi.update(config.endpoint, editing._id, payload);
      } else {
        await adminApi.create(config.endpoint, payload);
      }
      setModalOpen(false);
      await load();
      refreshPublicSite();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.name || item.title}"?`)) return;
    try {
      await adminApi.remove(config.endpoint, item._id);
      await load();
      refreshPublicSite();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{config.title}</h1>
          <p className="text-sm text-gray-500">{config.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-[#465FFF] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#374ee0] transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add New
        </button>
      </div>

      {/* Table Card */}
      <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200 px-6 py-4">
          <div className="relative max-w-xs w-full">
            <Search className="h-4 w-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${config.title.toLowerCase()}...`}
              className="w-full rounded-xl border border-gray-200 bg-gray-50/70 pl-10 pr-4 py-2 text-sm text-gray-800 outline-none focus:bg-white focus:border-[#465FFF]"
            />
          </div>
          <span className="text-xs font-medium text-gray-500">{filtered.length} records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50/80 text-xs font-semibold uppercase tracking-wider text-gray-500 border-b border-gray-200">
              <tr>
                {config.columns.map((col) => (
                  <th key={col.key} className="px-6 py-3.5">
                    {col.label}
                  </th>
                ))}
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={config.columns.length + 1} className="px-6 py-12 text-center text-gray-400">
                    Loading...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={config.columns.length + 1} className="px-6 py-12 text-center text-gray-400">
                    No records found.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50/70 transition-colors">
                    {config.columns.map((col) => {
                      const val = item[col.key];
                      if (col.type === "image" || col.type === "imageFirst") {
                        const src = col.type === "imageFirst" ? val?.[0] : val;
                        return (
                          <td key={col.key} className="px-6 py-3">
                            <img
                              src={src ? photo(src, 120, 120) : "https://placehold.co/80x60?text=No+Img"}
                              alt=""
                              className="h-11 w-14 rounded-lg object-cover border border-gray-200 bg-gray-50"
                            />
                          </td>
                        );
                      }
                      if (col.type === "badge") {
                        return (
                          <td key={col.key} className="px-6 py-3">
                            <span className="inline-block rounded-full bg-[#ECF3FF] px-2.5 py-0.5 text-xs font-semibold text-[#465FFF]">
                              {val || "—"}
                            </span>
                          </td>
                        );
                      }
                      return (
                        <td key={col.key} className="px-6 py-3 font-medium text-gray-800 max-w-[260px] truncate">
                          {val || "—"}
                        </td>
                      );
                    })}
                    <td className="px-6 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100 mr-2"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Slide-over Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]">
          <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col">
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editing ? `Edit ${config.title.slice(0, -1)}` : `Add ${config.title.slice(0, -1)}`}
                </h2>
                <p className="text-xs text-gray-400">Changes sync immediately to the live corporate site</p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-5">
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              {config.fields.map((field) => {
                const value = form[field.name];

                if (field.type === "richtext") {
                  return (
                    <div key={field.name} className="space-y-1.5">
                      <label className="block text-xs font-semibold text-gray-700">{field.label}</label>
                      <RichTextEditor
                        value={value || ""}
                        onChange={(html) => handleFieldChange(field, html)}
                      />
                    </div>
                  );
                }

                if (field.type === "image") {
                  return (
                    <ImageUploader
                      key={field.name}
                      label={field.label}
                      value={value || ""}
                      onChange={(url) => handleFieldChange(field, url)}
                    />
                  );
                }

                if (field.type === "imageList") {
                  const arr = Array.isArray(value) ? value : [];
                  return (
                    <div key={field.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold text-gray-700">{field.label}</label>
                        <button
                          type="button"
                          onClick={() => handleFieldChange(field, [...arr, ""])}
                          className="text-xs font-semibold text-[#465FFF] hover:underline"
                        >
                          + Add Image
                        </button>
                      </div>
                      {arr.map((imgUrl, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="flex-1">
                            <ImageUploader
                              label=""
                              value={imgUrl}
                              onChange={(url) => {
                                const next = [...arr];
                                next[idx] = url;
                                handleFieldChange(field, next);
                              }}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              handleFieldChange(
                                field,
                                arr.filter((_, i) => i !== idx)
                              )
                            }
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  );
                }

                if (field.type === "stringList") {
                  const arr = Array.isArray(value) ? value : [];
                  return (
                    <div key={field.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold text-gray-700">{field.label}</label>
                        <button
                          type="button"
                          onClick={() => handleFieldChange(field, [...arr, ""])}
                          className="text-xs font-semibold text-[#465FFF] hover:underline"
                        >
                          + Add Item
                        </button>
                      </div>
                      {arr.map((itemVal, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={itemVal}
                            onChange={(e) => {
                              const next = [...arr];
                              next[idx] = e.target.value;
                              handleFieldChange(field, next);
                            }}
                            className="flex-1 rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#465FFF]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              handleFieldChange(
                                field,
                                arr.filter((_, i) => i !== idx)
                              )
                            }
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  );
                }

                if (field.type === "kvList") {
                  const arr = Array.isArray(value) ? value : [];
                  return (
                    <div key={field.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold text-gray-700">{field.label}</label>
                        <button
                          type="button"
                          onClick={() => handleFieldChange(field, [...arr, { label: "", value: "" }])}
                          className="text-xs font-semibold text-[#465FFF] hover:underline"
                        >
                          + Add Spec
                        </button>
                      </div>
                      {arr.map((row, idx) => (
                        <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                          <input
                            type="text"
                            placeholder="Label"
                            value={row.label || ""}
                            onChange={(e) => {
                              const next = [...arr];
                              next[idx] = { ...next[idx], label: e.target.value };
                              handleFieldChange(field, next);
                            }}
                            className="col-span-5 rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#465FFF]"
                          />
                          <input
                            type="text"
                            placeholder="Value"
                            value={row.value || ""}
                            onChange={(e) => {
                              const next = [...arr];
                              next[idx] = { ...next[idx], value: e.target.value };
                              handleFieldChange(field, next);
                            }}
                            className="col-span-6 rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#465FFF]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              handleFieldChange(
                                field,
                                arr.filter((_, i) => i !== idx)
                              )
                            }
                            className="col-span-1 p-2 text-red-500 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  );
                }

                if (field.type === "categorySelect") {
                  return (
                    <div key={field.name} className="space-y-1.5">
                      <label className="block text-xs font-semibold text-gray-700">{field.label}</label>
                      <select
                        required={field.required}
                        value={value || ""}
                        onChange={(e) => handleFieldChange(field, e.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
                      >
                        <option value="">Select a category...</option>
                        {allCategories.map((cat) => (
                          <option key={cat.slug} value={cat.slug}>
                            {cat.name} ({cat.divisionName || cat.division})
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                }

                if (field.type === "select") {
                  return (
                    <div key={field.name} className="space-y-1.5">
                      <label className="block text-xs font-semibold text-gray-700">{field.label}</label>
                      <select
                        value={value || ""}
                        onChange={(e) => handleFieldChange(field, e.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
                      >
                        {field.options.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                }

                if (field.type === "textarea") {
                  return (
                    <div key={field.name} className="space-y-1.5">
                      <label className="block text-xs font-semibold text-gray-700">{field.label}</label>
                      <textarea
                        rows={3}
                        value={value || ""}
                        onChange={(e) => handleFieldChange(field, e.target.value)}
                        className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
                      />
                    </div>
                  );
                }

                if (field.type === "checkbox") {
                  return (
                    <label key={field.name} className="flex items-center gap-2.5 text-sm font-medium text-gray-700">
                      <input
                        type="checkbox"
                        checked={Boolean(value)}
                        onChange={(e) => handleFieldChange(field, e.target.checked)}
                        className="h-4 w-4 rounded border-gray-300 text-[#465FFF]"
                      />
                      {field.label}
                    </label>
                  );
                }

                return (
                  <div key={field.name} className="space-y-1.5">
                    <label className="block text-xs font-semibold text-gray-700">{field.label}</label>
                    <input
                      type={field.type === "number" ? "number" : "text"}
                      required={field.required}
                      value={value ?? ""}
                      onChange={(e) => {
                        if (field.type === "slug") {
                          setForm((p) => ({ ...p, _slugTouched: true, [field.name]: e.target.value }));
                        } else {
                          handleFieldChange(field, field.type === "number" ? Number(e.target.value) : e.target.value);
                        }
                      }}
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#465FFF]"
                    />
                  </div>
                );
              })}

              <div className="sticky bottom-0 bg-white border-t border-gray-200 pt-4 pb-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#465FFF] px-5 py-2 text-sm font-semibold text-white hover:bg-[#374ee0] disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editing ? "Save Changes" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
