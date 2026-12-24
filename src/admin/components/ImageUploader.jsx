import { useState } from "react";
import { Upload, Loader2, Image as ImageIcon, X } from "lucide-react";
import { adminApi } from "../../api/client";
import { photo } from "../../utils/img";

async function compressToWebp(file, maxDimension = 1600, targetMaxBytes = 150 * 1024) {
  if (file.type === "image/svg+xml") return file;

  const bitmap = await createImageBitmap(file);
  let { width, height } = bitmap;

  if (width > maxDimension || height > maxDimension) {
    const ratio = Math.min(maxDimension / width, maxDimension / height);
    width = Math.round(width * ratio);
    height = Math.round(height * ratio);
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close?.();

  let quality = 0.82;
  let blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", quality));

  while (blob && blob.size > targetMaxBytes && quality > 0.4) {
    quality -= 0.1;
    blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", quality));
  }

  if (!blob) return file;
  const baseName = file.name.replace(/\.[^.]+$/, "");
  return new File([blob], `${baseName}.webp`, { type: "image/webp" });
}

export default function ImageUploader({ label = "Image", value = "", onChange }) {
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [sizeInfo, setSizeInfo] = useState("");
  const [error, setError] = useState("");

  const uploadFile = async (file) => {
    if (!file) return;
    setError("");
    setSizeInfo("");
    setUploading(true);
    try {
      const processed = await compressToWebp(file);
      const kb = Math.max(1, Math.round(processed.size / 1024));
      const res = await adminApi.uploadImage(processed);
      onChange?.(res.url);
      setSizeInfo(`${processed.type === "image/webp" ? "WebP" : "SVG"} • ${kb} KB`);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  };

  return (
    <div className="space-y-2">
      {label && <label className="block text-xs font-semibold text-gray-700">{label}</label>}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`flex flex-col sm:flex-row items-start sm:items-center gap-3 rounded-2xl border-2 border-dashed p-3 transition-colors ${
          dragging ? "border-[#465FFF] bg-[#ECF3FF]/40" : "border-gray-200 bg-gray-50/50"
        }`}
      >
        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-white flex items-center justify-center">
          {value ? (
            <>
              <img src={photo(value)} alt="Preview" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => {
                  onChange?.("");
                  setSizeInfo("");
                }}
                className="absolute right-1 top-1 rounded-full bg-black/65 p-0.5 text-white hover:bg-black"
                title="Remove image"
              >
                <X className="h-3 w-3" />
              </button>
            </>
          ) : (
            <ImageIcon className="h-6 w-6 text-gray-300" />
          )}
        </div>

        <div className="flex-1 w-full space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#465FFF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#374ee0] transition-colors">
              {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
              {uploading ? "Converting to WebP..." : "Choose or Drop Image"}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => uploadFile(e.target.files?.[0])}
                className="hidden"
              />
            </label>
            <span className="text-[11px] text-gray-400">Auto-compressed to WebP (KB)</span>
            {sizeInfo && (
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600">
                {sizeInfo}
              </span>
            )}
          </div>

          <input
            type="text"
            value={value || ""}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder="Or paste an image URL..."
            className="w-full rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-700 outline-none focus:border-[#465FFF]"
          />
          {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}
