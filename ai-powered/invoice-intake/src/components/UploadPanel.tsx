"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

export function UploadPanel() {
  const [busy, setBusy] = useState(false);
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
      <p className="text-sm text-slate-600">
        Documents are processed by an AI service to read them. PDF, JPG, or PNG up to 10 MB each.
      </p>
      <div
        className="flex min-h-[140px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          upload(e.dataTransfer.files);
        }}
      >
        <p className="text-sm text-slate-700">Drag and drop invoices here</p>
        <label className="intake-btn intake-accent mt-3 cursor-pointer">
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
        <div className="rounded-md border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-950">
          <p className="font-medium">Reading your invoice…</p>
          <p className="text-xs text-blue-800">Uploading the file, then extracting fields with AI. This usually takes under 15 seconds.</p>
        </div>
      ) : null}
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <p className="text-xs text-slate-500">
        Not legal, tax, or compliance advice. You approve every export.
      </p>
    </div>
  );
}