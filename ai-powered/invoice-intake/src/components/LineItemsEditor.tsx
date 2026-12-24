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
        <span className="text-sm font-medium" style={{ color: "var(--intake-ink)" }}>
          Line items <span className="font-normal" style={{ color: "var(--intake-muted)" }}>({items.length})</span>
        </span>
        <button type="button" className="intake-btn intake-btn-ghost px-3 py-1 text-xs" onClick={add}>
          + Add row
        </button>
      </div>
      <div ref={tableRef} className="intake-table-wrap">
        <table className="intake-table min-w-[480px]">
          <thead>
            <tr>
              <th className="w-10">#</th>
              <th>Description</th>
              <th className="w-16">Qty</th>
              <th className="w-24">Unit $</th>
              <th className="w-24">Amount</th>
              <th className="w-10" />
            </tr>
          </thead>
          <tbody>
            {items.map((row, i) => (
              <tr
                key={i}
                data-line-index={i}
                className={highlightIndex === i ? "intake-line-row-new" : i % 2 === 1 ? "bg-[#f8f4ed]" : "bg-white"}
              >
                <td className="text-center text-xs font-medium" style={{ color: "var(--intake-muted)" }}>{i + 1}</td>
                <td>
                  <input
                    data-line-desc=""
                    className="intake-input text-sm"
                    placeholder="Line description"
                    value={row.description ?? ""}
                    onChange={(e) => update(i, { description: e.target.value })}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    step="any"
                    className="intake-input text-sm"
                    value={row.quantity ?? ""}
                    onChange={(e) =>
                      update(i, { quantity: e.target.value === "" ? null : Number(e.target.value) })
                    }
                  />
                </td>
                <td>
                  <input
                    type="number"
                    step="0.01"
                    className="intake-input text-sm"
                    value={row.unit_price ?? ""}
                    onChange={(e) =>
                      update(i, { unit_price: e.target.value === "" ? null : Number(e.target.value) })
                    }
                  />
                </td>
                <td>
                  <input
                    type="number"
                    step="0.01"
                    className="intake-input text-sm tabular-nums"
                    value={row.amount ?? ""}
                    onChange={(e) =>
                      update(i, { amount: e.target.value === "" ? null : Number(e.target.value) })
                    }
                  />
                </td>
                <td className="text-center">
                  <button
                    type="button"
                    className="rounded px-1.5 text-lg leading-none hover:bg-[var(--intake-danger-soft)]"
                    style={{ color: "var(--intake-muted)" }}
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