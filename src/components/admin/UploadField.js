"use client";

import { useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { SiteImage } from "@/components/ui/SiteImage";

async function uploadFile(file) {
  const data = new FormData();
  data.append("file", file);
  const response = await fetch("/api/upload", { method: "POST", body: data });
  const json = await response.json();
  if (!response.ok) {
    throw new Error(json.error || "Upload failed");
  }
  return json.url;
}

export function UploadField({
  label,
  name,
  defaultValue = "",
  required = false,
  hint = "",
  previewAspect = "default",
}) {
  const inputRef = useRef(null);
  const [url, setUrl] = useState(defaultValue || "");
  const [status, setStatus] = useState("");
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function handleFiles(files) {
    const file = files?.[0];
    if (!file || uploading) return;
    setUploading(true);
    setStatus("Uploading...");
    try {
      const next = await uploadFile(file);
      setUrl(next);
      setStatus("Uploaded");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setUploading(false);
    }
  }

  const previewFrameClass =
    previewAspect === "16/9" ? "relative mx-auto aspect-video w-full" : "relative mx-auto h-56 w-full";

  return (
    <div className="grid gap-2 text-sm">
      <p>{label}</p>
      {hint ? <p className="text-xs leading-snug text-muted">{hint}</p> : null}
      <input type="hidden" name={name} value={url} required={required && !url} />
      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => {
          if (uploading) return;
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          handleFiles(event.dataTransfer.files);
        }}
        className={`relative overflow-hidden rounded-2xl border border-dashed px-4 py-8 text-left transition disabled:cursor-not-allowed disabled:opacity-60 ${
          dragging ? "border-accent bg-accent/10" : "border-white/15 bg-white/5"
        }`}
      >
        {url ? (
          <div className={previewFrameClass}>
            <SiteImage src={url} alt="" fill className="rounded-xl object-cover" sizes="(max-width: 768px) 100vw, 400px" />
          </div>
        ) : (
          <span className="block text-center text-muted">
            Click or drop an image to upload
            <span className="mt-1 block text-xs">JPG, PNG, WEBP, GIF or SVG · up to 6MB</span>
          </span>
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
        className="hidden"
        onChange={(event) => {
          handleFiles(event.target.files);
          event.target.value = "";
        }}
      />
      <div className="flex items-center justify-between gap-3">
        {status ? (
          <span className="inline-flex items-center gap-1.5 text-xs text-cyan">
            {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : null}
            {status}
          </span>
        ) : (
          <span />
        )}
        {url ? (
          <div className="flex gap-3 text-xs">
            <button
              type="button"
              disabled={uploading}
              className="text-accent disabled:opacity-50"
              onClick={() => inputRef.current?.click()}
            >
              Replace
            </button>
            <button
              type="button"
              disabled={uploading}
              className="text-red-300 disabled:opacity-50"
              onClick={() => {
                setUrl("");
                setStatus("");
              }}
            >
              Remove
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function GalleryUpload({ name = "gallery", defaultItems = [] }) {
  const inputRef = useRef(null);
  const [items, setItems] = useState(defaultItems);
  const [status, setStatus] = useState("");
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function handleFiles(files) {
    const list = [...files].filter((file) => file.type.startsWith("image/"));
    if (!list.length || uploading) return;
    setUploading(true);
    setStatus(`Uploading ${list.length} image${list.length > 1 ? "s" : ""}...`);
    try {
      const uploaded = [];
      for (const file of list) {
        uploaded.push(await uploadFile(file));
      }
      setItems((current) => [...current, ...uploaded]);
      setStatus("Uploaded");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="grid gap-2 text-sm">
      <p>Gallery images</p>
      {items.map((url) => (
        <input key={url} type="hidden" name={name} value={url} />
      ))}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {items.map((url) => (
          <div key={url} className="relative aspect-video overflow-hidden rounded-xl border border-white/10">
            <SiteImage src={url} alt="" fill className="object-cover" sizes="200px" />
            <button
              type="button"
              className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-1 text-xs"
              onClick={() => setItems((current) => current.filter((item) => item !== url))}
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            if (uploading) return;
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            handleFiles(event.dataTransfer.files);
          }}
          className={`aspect-video rounded-xl border border-dashed text-xs text-muted disabled:cursor-not-allowed disabled:opacity-60 ${
            dragging ? "border-accent bg-accent/10" : "border-white/15 bg-white/5"
          }`}
        >
          {uploading ? "Uploading…" : "Add images"}
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
        multiple
        className="hidden"
        onChange={(event) => {
          handleFiles(event.target.files);
          event.target.value = "";
        }}
      />
      {status ? (
        <span className="inline-flex items-center gap-1.5 text-xs text-cyan">
          {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : null}
          {status}
        </span>
      ) : null}
    </div>
  );
}
