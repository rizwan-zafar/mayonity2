"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function EnquireForm({ firmName }: { firmName: string }) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("saving");
    setError("");
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const res = await fetch("/api/leadflow/enquire", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        phone: form.get("phone"),
        message: form.get("message"),
        website: form.get("website"),
      }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      setStatus("error");
      setError(json.error || "Could not send the enquiry.");
      return;
    }
    if (json.leadId) {
      router.push(`/leadflow/messages/${json.leadId}`);
      router.refresh();
      return;
    }
    setStatus("idle");
    setError("Your enquiry was received.");
  }

  return (
    <form onSubmit={onSubmit} className="lf-card space-y-4">
      <p className="lf-kicker">Send a message</p>
      <h2 className="text-2xl">Contact {firmName}</h2>
      <label className="lf-label">
        Name
        <input name="name" required className="lf-input mt-1" placeholder="Jordan Lee" />
      </label>
      <label className="lf-label">
        Email
        <input name="email" type="email" required className="lf-input mt-1" placeholder="jordan.lee@example.com" />
      </label>
      <label className="lf-label">
        Phone
        <input name="phone" className="lf-input mt-1" placeholder="0412 000 222" />
      </label>
      <label className="lf-label">
        How can we help?
        <textarea
          name="message"
          required
          rows={5}
          className="lf-input mt-1"
          placeholder="I need help with my business tax return. Can someone contact me?"
        />
      </label>
      <div className="hidden" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {error ? <p className="text-sm text-rose-700">{error}</p> : null}
      <button type="submit" disabled={status === "saving"} className="lf-btn lf-accent">
        {status === "saving" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
