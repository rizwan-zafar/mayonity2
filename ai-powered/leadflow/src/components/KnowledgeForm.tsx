"use client";

import { useState } from "react";

type Item = {
  id: string;
  type: string;
  title: string;
  content: string;
  active: boolean;
};

export function KnowledgeForm({ initial }: { initial: Item[] }) {
  const [items, setItems] = useState(initial);
  const [msg, setMsg] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/leadflow/knowledge", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });
    setMsg(res.ok ? "Knowledge base saved." : "Could not save the knowledge base.");
  }

  return (
    <form onSubmit={save} className="space-y-4">
      {items.map((item, index) => (
        <section key={item.id} className="lf-card space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="lf-chip">{item.type}</p>
            <span className="text-xs text-slate-500">{item.active ? "Used in drafts" : "Inactive"}</span>
          </div>
          <input
            className="lf-input"
            value={item.title}
            onChange={(e) =>
              setItems((rows) => rows.map((row, i) => (i === index ? { ...row, title: e.target.value } : row)))
            }
          />
          <textarea
            className="lf-input"
            rows={4}
            value={item.content}
            onChange={(e) =>
              setItems((rows) => rows.map((row, i) => (i === index ? { ...row, content: e.target.value } : row)))
            }
          />
        </section>
      ))}
      <button type="submit" className="lf-btn lf-accent">
        Save knowledge base
      </button>
      {msg ? <p className="text-sm text-slate-600">{msg}</p> : null}
    </form>
  );
}
