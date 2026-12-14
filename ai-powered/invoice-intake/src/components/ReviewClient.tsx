"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Invoice = {
  id: string;
  status: string;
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
}: {
  invoice: Invoice;
  nextId: string | null;
}) {
  const router = useRouter();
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
    lineItems: invoice.lineItems,
  });
  const [flags, setFlags] = useState<{ message: string; severity: string; open: boolean }[]>([]);
  const [ack, setAck] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    try {
      setFlags(JSON.parse(invoice.flags || "[]"));
    } catch {
      setFlags([]);
    }
  }, [invoice.flags]);

  const save = useCallback(async () => {
    let lineItems;
    try {
      lineItems = JSON.parse(form.lineItems);
    } catch {
      setMsg("Line items must be valid JSON.");
      return;
    }
    const res = await fetch(`/api/intake/invoices/${invoice.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        subtotal: form.subtotal === "" ? null : Number(form.subtotal),
        gstAmount: form.gstAmount === "" ? null : Number(form.gstAmount),
        total: form.total === "" ? null : Number(form.total),
        lineItems,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg(data.error || "Save failed.");
      return;
    }
    setFlags(JSON.parse(data.invoice.flags || "[]"));
    setMsg("Saved.");
    router.refresh();
  }, [form, invoice.id, router]);

  const setStatus = useCallback(
    async (action: "approve" | "hold" | "reject") => {
      const res = await fetch(`/api/intake/invoices/${invoice.id}/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ acknowledgedFlags: ack }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMsg(data.error || "Action failed.");
        return;
      }
      if (nextId && action !== "reject") router.push(`/intake/review/${nextId}`);
      else router.push(action === "approve" ? "/intake/approved" : "/intake");
      router.refresh();
    },
    [ack, invoice.id, nextId, router],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "a" || e.key === "A") setStatus("approve");
      if (e.key === "h" || e.key === "H") setStatus("hold");
      if (e.key === "n" || e.key === "N") {
        if (nextId) router.push(`/intake/review/${nextId}`);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nextId, router, setStatus]);

  const openFlags = flags.filter((f) => f.open);
  const fileUrl = `/api/intake/files/${invoice.file.id}`;

  return (
    <div className="mx-auto grid max-w-6xl gap-4 px-4 py-6 lg:grid-cols-2">
      <div className="intake-card min-h-[480px] overflow-hidden p-0">
        {invoice.file.isSample ? (
          <div className="bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">Demo data</div>
        ) : null}
        {invoice.status === "extraction_failed" ? (
          <p className="p-4 text-sm text-slate-700">
            We could not read this file. You can type the details in yourself.
          </p>
        ) : null}
        {invoice.file.mimeType === "application/pdf" ? (
          <iframe title="Invoice document" src={fileUrl} className="h-[520px] w-full border-0" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={fileUrl} alt="Invoice" className="max-h-[520px] w-full object-contain" />
        )}
      </div>
      <WorkflowPanel
        form={form}
        setForm={setForm}
        setMsg={setMsg}
        flags={flags}
        openFlags={openFlags}
        ack={ack}
        setAck={setAck}
        msg={msg}
        save={save}
        onHold={() => setStatus("hold")}
        onReject={() => setStatus("reject")}
        onApprove={() => setStatus("approve")}
      />
    </div>
  );
}

function WorkflowPanel({
  form,
  setForm,
  flags,
  openFlags,
  ack,
  setAck,
  msg,
  save,
  onHold,
  onReject,
  onApprove,
  setMsg,
}: {
  form: Record<string, string | number>;
  setForm: React.Dispatch<React.SetStateAction<typeof form>>;
  flags: { message: string; severity: string }[];
  openFlags: { message: string; severity: string }[];
  ack: boolean;
  setAck: (v: boolean) => void;
  msg: string;
  save: () => void;
  onHold: () => void;
  onReject: () => void;
  onApprove: () => void;
  setMsg: (m: string) => void;
}) {
  return (
    <div className="intake-card space-y-3">
      <h1 className="text-lg font-semibold">Review</h1>
      <Field label="Supplier" value={String(form.supplierName)} onChange={(v) => setForm((f) => ({ ...f, supplierName: v }))} />
      <Field label="ABN" value={String(form.supplierAbn)} onChange={(v) => setForm((f) => ({ ...f, supplierAbn: v }))} />
      <Field label="Invoice #" value={String(form.invoiceNumber)} onChange={(v) => setForm((f) => ({ ...f, invoiceNumber: v }))} />
      <div className="grid grid-cols-2 gap-2">
        <Field label="Invoice date" value={String(form.invoiceDate)} onChange={(v) => setForm((f) => ({ ...f, invoiceDate: v }))} />
        <Field label="Due date" value={String(form.dueDate)} onChange={(v) => setForm((f) => ({ ...f, dueDate: v }))} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Field label="Subtotal" value={String(form.subtotal)} onChange={(v) => setForm((f) => ({ ...f, subtotal: v }))} />
        <Field label="GST" value={String(form.gstAmount)} onChange={(v) => setForm((f) => ({ ...f, gstAmount: v }))} />
        <Field label="Total" value={String(form.total)} onChange={(v) => setForm((f) => ({ ...f, total: v }))} />
      </div>
      <label className="block text-sm">
        Line items (JSON)
        <textarea
          className="mt-1 w-full rounded border border-slate-300 font-mono text-xs"
          rows={4}
          value={String(form.lineItems)}
          onChange={(e) => setForm((f) => ({ ...f, lineItems: e.target.value }))}
        />
      </label>
      {flags.length ? (
        <ul className="space-y-1 text-sm">
          {flags.map((f, i) => (
            <li key={i} className={f.severity === "error" ? "text-red-700" : "text-amber-800"}>
              {f.message}
            </li>
          ))}
        </ul>
      ) : null}
      {openFlags.length ? (
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} />
          I have checked this
        </label>
      ) : null}
      {msg ? <p className="text-sm text-slate-600">{msg}</p> : null}
      <div className="flex flex-wrap gap-2">
        <button type="button" className="intake-btn border border-slate-300" onClick={save}>
          Save
        </button>
        <button type="button" className="intake-btn intake-accent" onClick={onApprove}>
          Approve (A)
        </button>
        <button type="button" className="intake-btn border border-slate-300" onClick={onHold}>
          Hold (H)
        </button>
        <button type="button" className="intake-btn border border-red-300 text-red-700" onClick={onReject}>
          Reject
        </button>
      </div>
      <p className="text-xs text-slate-500">Shortcuts: A approve, H hold, N next</p>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block text-sm">
      {label}
      <input
        className="mt-1 w-full rounded border border-slate-300 px-2 py-1"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
