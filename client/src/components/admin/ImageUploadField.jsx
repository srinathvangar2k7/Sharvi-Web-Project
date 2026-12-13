import { useState } from "react";
import { Upload, Loader2 } from "lucide-react";
import { uploadApi } from "../../api/client";

export default function ImageUploadField({
  label = "Image URL",
  value = "",
  onChange,
  folder = "sharvi-digital",
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadErr, setUploadErr] = useState("");

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadErr("");
    try {
      const res = await uploadApi.image(file, folder);
      onChange(res.url);
    } catch (err) {
      setUploadErr(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
        {label}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://... or upload via Cloudinary"
          className="input-field flex-1"
        />
        <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F5F7FA] px-4 py-2.5 text-xs font-bold text-[#082B55] hover:bg-slate-200/70">
          {uploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Uploading...
            </>
          ) : (
            <>
              <Upload className="h-4 w-4" /> Upload
            </>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      </div>
      {uploadErr && <p className="mt-1 text-xs text-red-600">{uploadErr}</p>}
      {value && (
        <img
          src={value}
          alt="Preview"
          className="mt-2 h-20 w-32 rounded-lg border border-slate-200 object-cover"
        />
      )}
    </div>
  );
}
