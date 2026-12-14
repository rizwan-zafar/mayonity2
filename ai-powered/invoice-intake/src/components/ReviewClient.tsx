"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LineItemsEditor, parseLineItems, type LineItemRow } from "./LineItemsEditor";
import { StatusBadge } from "./StatusBadge";
import { totalsFromLines } from "../line-totals";

type Invoice = {
  id: string;
  status: string;
  updatedAt: string;
  supplierName: string | null;
  supplierAbn: string | null;
  invoiceNumber: string | null;
  invoiceDate: string | null;
  dueDate: string | null;
  currency: string | null;
  lineItems: string;
  subtotal: number | null;
  gstAmount: number | null;
  total: number | null;
  notes: string | null;
  flags: string;
  file: { id: string; mimeType: string; isSample: boolean };
};

function fmtDate(d: string | null) {
  if (!d) return "";
  return d.slice(0, 10);
}

export function ReviewClient({
  invoice,
  nextId,
  gstRate = 0.1,
  canReExtract = false,
  extractionError = null,
}: {
  invoice: Invoice;
  nextId: string | null;
  gstRate?: number;
  canReExtract?: boolean;
  extractionError?: string | null;
}) {
  const router = useRouter();
  const [lineItems, setLineItems] = useState<LineItemRow[]>(() => parseLineItems(invoice.lineItems));
  const [form, setForm] = useState({
    supplierName: invoice.supplierName ?? "",
    supplierAbn: invoice.supplierAbn ?? "",
    invoiceNumber: invoice.invoiceNumber ?? "",
    invoiceDate: fmtDate(invoice.invoiceDate),
    dueDate: fmtDate(invoice.dueDate),
    currency: invoice.currency ?? "AUD",
    subtotal: invoice.subtotal ?? "",
    gstAmount: invoice.gstAmount ?? "",
    total: invoice.total ?? "",
    notes: invoice.notes ?? "",
  });
  const [flags, setFlags] = useState<{ message: string; severity: string; open: boolean }[]>([]);
  const [ack, setAck] = useState(false);
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState(false);
  const [reExtracting, setReExtracting] = useState(false);
  const [actionBusy, setActionBusy] = useState<"approve" | "hold" | "reject" | null>(null);
  const [status, setStatusLocal] = useState(invoice.status);

  useEffect(() => {
    setStatusLocal(invoice.status);
  }, [invoice.status, invoice.updatedAt]);

  useEffect(() => {
    try {
      setFlags(JSON.parse(invoice.flags || "[]"));
    } catch {
      setFlags([]);
    }
  }, [invoice.flags]);

  useEffect(() => {
    setLineItems(parseLineItems(invoice.lineItems));
    setForm({
      supplierName: invoice.supplierName ?? "",
      supplierAbn: invoice.supplierAbn ?? "",
      invoiceNumber: invoice.invoiceNumber ?? "",
      invoiceDate: fmtDate(invoice.invoiceDate),
      dueDate: fmtDate(invoice.dueDate),
      currency: invoice.currency ?? "AUD",
      subtotal: invoice.subtotal ?? "",
      gstAmount: invoice.gstAmount ?? "",
      total: invoice.total ?? "",
      notes: invoice.notes ?? "",
    });
  }, [
    invoice.updatedAt,
    invoice.lineItems,
    invoice.supplierName,
    invoice.supplierAbn,
    invoice.invoiceNumber,
    invoice.invoiceDate,
    invoice.dueDate,
    invoice.currency,
    invoice.subtotal,
    invoice.gstAmount,
    invoice.total,
    invoice.notes,
  ]);

  const onLineItemsChange = useCallback(
    (items: LineItemRow[]) => {
      setLineItems(items);
      const t = totalsFromLines(items, gstRate);
      setForm((f) => ({
        ...f,
        subtotal: t.subtotal,
        gstAmount: t.gstAmount,
        total: t.total,
      }));
    },
    [gstRate],
  );

  const reExtract = useCallback(async () => {
    setReExtracting(true);
    setMsg("");
    const res = await fetch(`/api/intake/invoices/${invoice.id}/reextract`, { method: "POST" });
    setReExtracting(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setMsg(data.error || "Re-read failed.");
      return;
    }
    router.refresh();
    setMsg("Re-read from PDF complete — check fields against the document.");
  }, [invoice.id, router]);

  const patchBody = useCallback(
    () => ({
      ...form,
      subtotal: form.subtotal === "" ? null : Number(form.subtotal),
      gstAmount: form.gstAmount === "" ? null : Number(form.gstAmount),
      total: form.total === "" ? null : Number(form.total),
      lineItems,
    }),
    [form, lineItems],
  );

  const persistFields = useCallback(async (): Promise<boolean> => {
    const res = await fetch(`/api/intake/invoices/${invoice.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patchBody()),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMsg(data.error || "Could not save your edits.");
      return false;
    }
    setFlags(JSON.parse(data.invoice.flags || "[]"));
    return true;
  }, [invoice.id, patchBody]);

  const save = useCallback(async () => {
    setSaving(true);
    setMsg("");
    const ok = await persistFields();
    setSaving(false);
    if (!ok) return;
    setMsg("Changes saved to this invoice.");
    router.refresh();
  }, [persistFields, router]);

  const runAction = useCallback(
    async (action: "approve" | "hold" | "reject") => {
      if (action === "reject" && !window.confirm("Reject this invoice? It will leave the review queue.")) {
        return;
      }
      const hasOpenFlags = flags.some((f) => f.open);
      if (hasOpenFlags && !ack && (action === "approve" || action === "hold")) {
        setMsg("Check the box to confirm you reviewed the flags, or fix the issues first.");
        return;
      }

      setActionBusy(action);
      setMsg("");
      const saved = await persistFields();
      if (!saved) {
        setActionBusy(null);
        return;
      }

      const res = await fetch(`/api/intake/invoices/${invoice.id}/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ acknowledgedFlags: ack }),
      });
      const data = await res.json().catch(() => ({}));
      setActionBusy(null);

      if (!res.ok) {
        setMsg(data.error || "Action failed.");
        return;
      }

      setStatusLocal(data.status ?? (action === "approve" ? "approved" : action === "hold" ? "on_hold" : "rejected"));

      if (action === "approve") {
        router.push(`/intake/approved?just=${invoice.id}`);
        return;
      }
      if (action === "hold") {
        router.push("/intake?on_hold=1");
        return;
      }
      router.push("/intake?rejected=1");
    },
    [ack, flags, invoice.id, nextId, persistFields, router],
  );

  const openFlags = flags.filter((f) => f.open);
  const isFinal = status === "approved" || status === "rejected";
  const busy = saving || reExtracting || actionBusy !== null;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (isFinal || actionBusy) return;
      if (e.key === "a" || e.key === "A") void runAction("approve");
      if (e.key === "h" || e.key === "H") void runAction("hold");
      if (e.key === "n" || e.key === "N") {
        if (nextId) router.push(`/intake/review/${nextId}`);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [actionBusy, isFinal, nextId, router, runAction]);
  const fileUrl = `/api/intake/files/${invoice.file.id}`;

  return (
    <div className="mx-auto grid max-w-6xl gap-4 px-4 py-6 lg:grid-cols-2">
      <div className="intake-card min-h-[480px] overflow-hidden p-0">
        {invoice.file.isSample ? (
          <div className="bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">Demo data</div>
        ) : null}
        {status === "extraction_failed" ? (
          <div className="border-b border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
            <p className="font-medium">We could not read this file automatically.</p>
            <p className="mt-1 text-xs">
              Enter details yourself, or click <strong>Re-read from PDF</strong> after fixing settings.
            </p>
            {extractionError ? (
              <p className="mt-2 rounded border border-amber-300 bg-white/60 p-2 text-xs text-amber-900">
                {extractionError}
                {/high demand|busy|try again/i.test(extractionError) ? (
                  <span className="mt-1 block font-medium">This is usually temporary on the free tier.</span>
                ) : null}
              </p>
            ) : null}
          </div>
        ) : null}
        {invoice.file.mimeType === "application/pdf" ? (
          <iframe title="Invoice document" src={fileUrl} className="h-[520px] w-full border-0" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={fileUrl} alt="Invoice" className="max-h-[520px] w-full object-contain" />
        )}
      </div>
      <div className="intake-card space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-lg font-semibold text-[#0f1f3d]">Review invoice</h1>
          <StatusBadge status={status} />
        </div>
        {status === "approved" ? (
          <div className="intake-callout border border-green-300 bg-green-50 text-green-950">
            <p className="font-medium">Approved</p>
            <p className="mt-1 text-sm">
              This invoice is in the export list. Download a CSV for Xero/MYOB from the{" "}
              <Link href="/intake/approved" className="font-medium underline">
                Approved
              </Link>{" "}
              page.
            </p>
          </div>
        ) : null}
        {status === "on_hold" ? (
          <div className="intake-callout border border-slate-300 bg-slate-50 text-slate-800">
            On hold — it stays in the review queue until you approve or reject.
          </div>
        ) : null}
        <Field
          label="Supplier"
          value={form.supplierName}
          onChange={(v) => setForm((f) => ({ ...f, supplierName: v }))}
        />
        <Field label="ABN" value={form.supplierAbn} onChange={(v) => setForm((f) => ({ ...f, supplierAbn: v }))} />
        <Field
          label="Invoice number"
          value={form.invoiceNumber}
          onChange={(v) => setForm((f) => ({ ...f, invoiceNumber: v }))}
        />
        <div className="grid grid-cols-2 gap-2">
          <Field
            label="Invoice date"
            value={form.invoiceDate}
            onChange={(v) => setForm((f) => ({ ...f, invoiceDate: v }))}
            placeholder="YYYY-MM-DD"
          />
          <Field
            label="Due date"
            value={form.dueDate}
            onChange={(v) => setForm((f) => ({ ...f, dueDate: v }))}
            placeholder="YYYY-MM-DD"
          />
        </div>
        <LineItemsEditor items={lineItems} onChange={onLineItemsChange} />
        <p className="text-xs text-slate-500">
          Subtotal, GST, and total follow line items (GST {(gstRate * 100).toFixed(0)}%). You can still override
          below.
        </p>
        <div className="grid grid-cols-3 gap-2">
          <Field
            label="Subtotal (ex GST)"
            value={String(form.subtotal)}
            onChange={(v) => setForm((f) => ({ ...f, subtotal: v }))}
          />
          <Field label="GST" value={String(form.gstAmount)} onChange={(v) => setForm((f) => ({ ...f, gstAmount: v }))} />
          <Field
            label="Total (inc GST)"
            value={String(form.total)}
            onChange={(v) => setForm((f) => ({ ...f, total: v }))}
          />
        </div>
        <Field label="Notes" value={form.notes} onChange={(v) => setForm((f) => ({ ...f, notes: v }))} />
        {flags.length ? (
          <ul className="space-y-1 rounded-md border border-slate-200 bg-slate-50 p-3 text-sm">
            {flags.map((f, i) => (
              <li key={i} className={f.severity === "error" ? "text-red-800" : "text-amber-900"}>
                {f.message}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-green-800">No open checks — still verify against the document.</p>
        )}
        {openFlags.length ? (
          <label className="flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} />
            I have checked this invoice against the original
          </label>
        ) : null}
        {msg ? (
          <p
            className={`text-sm ${msg.includes("saved") || msg.includes("complete") ? "font-medium text-green-800" : "text-slate-700"}`}
          >
            {msg}
          </p>
        ) : null}
        <div className="flex flex-wrap gap-2">
          {canReExtract && !isFinal ? (
            <button
              type="button"
              disabled={busy}
              className="intake-btn border border-blue-300 text-blue-900"
              onClick={reExtract}
            >
              {reExtracting ? "Reading PDF…" : "Re-read from PDF"}
            </button>
          ) : null}
          <button type="button" disabled={busy} className="intake-btn border border-slate-300" onClick={save}>
            {saving ? "Saving…" : "Save changes"}
          </button>
          <button
            type="button"
            disabled={busy || status === "approved"}
            className="intake-btn intake-accent"
            onClick={() => void runAction("approve")}
          >
            {actionBusy === "approve" ? "Approving…" : "Approve (A)"}
          </button>
          <button
            type="button"
            disabled={busy || isFinal}
            className="intake-btn border border-slate-300"
            onClick={() => void runAction("hold")}
          >
            {actionBusy === "hold" ? "Saving…" : "Hold (H)"}
          </button>
          <button
            type="button"
            disabled={busy || isFinal}
            className="intake-btn border border-red-300 text-red-700"
            onClick={() => void runAction("reject")}
          >
            {actionBusy === "reject" ? "Rejecting…" : "Reject"}
          </button>
        </div>
        <ul className="list-disc space-y-1 pl-4 text-xs text-slate-600">
          <li>
            <strong>Save changes</strong> — store edits only; status stays the same.
          </li>
          <li>
            <strong>Approve</strong> — saves, marks approved, then opens the{" "}
            <Link href="/intake/approved" className="underline">
              Approved
            </Link>{" "}
            list so you can export CSV (does not jump to another invoice).
          </li>
          <li>
            <strong>Hold</strong> — saves and parks it in the queue for later.
          </li>
          <li>
            <strong>Reject</strong> — saves and removes it from the active queue (duplicate/wrong file).
          </li>
        </ul>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="text-slate-700">{label}</span>
      <input
        className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}