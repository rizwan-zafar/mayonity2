"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

export function UploadPanel() {
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const upload = useCallback(
    async (fileList: FileList | null) => {
      if (!fileList?.length) return;
      setBusy(true);
      setError("");
      const fd = new FormData();
      for (const f of fileList) fd.append("files", f);
      const res = await fetch("/api/intake/upload", { method: "POST", body: fd });
      setBusy(false);
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Upload failed.");
        return;
      }
      const data = await res.json();
      const first = data.ids?.[0];
      router.push(first ? `/intake/review/${first}` : "/intake");
      router.refresh();
    },
    [router],
  );

  return (
    <div className="intake-card space-y-3">
      <p className="text-sm" style={{ color: "var(--intake-muted)" }}>
        Documents are processed by an AI service to read them. PDF, JPG, or PNG up to 10 MB each.
      </p>
      <div
        className="intake-dropzone"
        data-active={dragging ? "true" : "false"}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          upload(e.dataTransfer.files);
        }}
      >
        <p className="text-sm font-medium" style={{ color: "var(--intake-ink)" }}>
          Drag and drop invoices here
        </p>
        <p className="mt-1 text-xs" style={{ color: "var(--intake-muted)" }}>
          or choose files from your computer
        </p>
        <label className="intake-btn intake-accent mt-4 cursor-pointer">
          Choose files
          <input
            type="file"
            className="hidden"
            accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
            multiple
            disabled={busy}
            onChange={(e) => upload(e.target.files)}
          />
        </label>
      </div>
      {busy ? (
        <div className="intake-callout intake-callout-info">
          <p className="font-medium">Reading your invoice…</p>
          <p className="mt-1 text-xs">Uploading the file, then extracting fields with AI. This usually takes under 15 seconds.</p>
        </div>
      ) : null}
      {error ? <p className="text-sm" style={{ color: "var(--intake-danger)" }}>{error}</p> : null}
      <p className="text-xs" style={{ color: "var(--intake-muted)" }}>
        Not legal, tax, or compliance advice. You approve every export.
      </p>
    </div>
  );
}
