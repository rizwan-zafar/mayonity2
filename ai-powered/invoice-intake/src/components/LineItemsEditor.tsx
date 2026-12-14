"use client";

import { useEffect, useRef, useState } from "react";

export type LineItemRow = {
  description: string | null;
  quantity: number | null;
  unit_price: number | null;
  amount: number | null;
};

const emptyRow = (): LineItemRow => ({
  description: "",
  quantity: 1,
  unit_price: null,
  amount: null,
});

export function parseLineItems(json: string): LineItemRow[] {
  try {
    const parsed = JSON.parse(json || "[]");
    return Array.isArray(parsed) && parsed.length ? parsed : [emptyRow()];
  } catch {
    return [emptyRow()];
  }
}

export function LineItemsEditor({
  items,
  onChange,
}: {
  items: LineItemRow[];
  onChange: (items: LineItemRow[]) => void;
}) {
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (highlightIndex == null) return;
    const row = tableRef.current?.querySelector(`[data-line-index="${highlightIndex}"]`);
    row?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    const input = row?.querySelector<HTMLInputElement>("input[data-line-desc]");
    input?.focus();
    const t = window.setTimeout(() => setHighlightIndex(null), 2000);
    return () => window.clearTimeout(t);
  }, [highlightIndex, items.length]);

  function update(i: number, patch: Partial<LineItemRow>) {
    const next = items.map((row, idx) => {
      if (idx !== i) return row;
      const merged = { ...row, ...patch };
      if (("quantity" in patch || "unit_price" in patch) && merged.quantity != null && merged.unit_price != null) {
        merged.amount = Math.round(merged.quantity * merged.unit_price * 100) / 100;
      }
      return merged;
    });
    onChange(next);
  }

  function remove(i: number) {
    if (items.length <= 1) return;
    onChange(items.filter((_, idx) => idx !== i));
  }

  function add() {
    const next = [...items, emptyRow()];
    onChange(next);
    setHighlightIndex(next.length - 1);
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-slate-700">
          Line items <span className="font-normal text-slate-500">({items.length})</span>
        </span>
        <button type="button" className="intake-btn border border-slate-300 px-3 py-1 text-xs" onClick={add}>
          + Add row
        </button>
      </div>
      <div ref={tableRef} className="overflow-x-auto rounded-md border border-slate-300 shadow-sm">
        <table className="w-full min-w-[480px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-300 bg-slate-100 text-xs uppercase tracking-wide text-slate-600">
              <th className="w-10 px-2 py-2 font-semibold">#</th>
              <th className="px-2 py-2 font-semibold">Description</th>
              <th className="w-16 px-2 py-2 font-semibold">Qty</th>
              <th className="w-24 px-2 py-2 font-semibold">Unit $</th>
              <th className="w-24 px-2 py-2 font-semibold">Amount</th>
              <th className="w-10 px-1 py-2" />
            </tr>
          </thead>
          <tbody>
            {items.map((row, i) => (
              <tr
                key={i}
                data-line-index={i}
                className={`border-b border-slate-200 last:border-b-0 ${highlightIndex === i ? "intake-line-row-new" : i % 2 === 1 ? "bg-slate-50/80" : "bg-white"}`}
              >
                <td className="px-2 py-1.5 text-center text-xs font-medium text-slate-500">{i + 1}</td>
                <td className="px-1 py-1">
                  <input
                    data-line-desc=""
                    className="w-full rounded border border-slate-200 px-2 py-1.5 text-sm"
                    placeholder="Line description"
                    value={row.description ?? ""}
                    onChange={(e) => update(i, { description: e.target.value })}
                  />
                </td>
                <td className="px-1 py-1">
                  <input
                    type="number"
                    step="any"
                    className="w-full rounded border border-slate-200 px-2 py-1.5 text-sm"
                    value={row.quantity ?? ""}
                    onChange={(e) =>
                      update(i, { quantity: e.target.value === "" ? null : Number(e.target.value) })
                    }
                  />
                </td>
                <td className="px-1 py-1">
                  <input
                    type="number"
                    step="0.01"
                    className="w-full rounded border border-slate-200 px-2 py-1.5 text-sm"
                    value={row.unit_price ?? ""}
                    onChange={(e) =>
                      update(i, { unit_price: e.target.value === "" ? null : Number(e.target.value) })
                    }
                  />
                </td>
                <td className="px-1 py-1">
                  <input
                    type="number"
                    step="0.01"
                    className="w-full rounded border border-slate-200 px-2 py-1.5 text-sm tabular-nums"
                    value={row.amount ?? ""}
                    onChange={(e) =>
                      update(i, { amount: e.target.value === "" ? null : Number(e.target.value) })
                    }
                  />
                </td>
                <td className="px-1 py-1 text-center">
                  <button
                    type="button"
                    className="rounded px-1.5 text-lg leading-none text-slate-400 hover:bg-red-50 hover:text-red-600"
                    onClick={() => remove(i)}
                    aria-label={`Remove row ${i + 1}`}
                    title="Remove row"
                  >
                    ×
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}