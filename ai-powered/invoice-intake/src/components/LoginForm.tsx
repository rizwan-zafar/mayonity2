"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function LoginForm() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/intake";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/intake/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoading(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Login failed.");
      return;
    }
    router.push(next);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="intake-card mx-auto mt-16 max-w-md space-y-4">
      <p className="intake-kicker">Invoice Intake</p>
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <p className="text-sm" style={{ color: "var(--intake-muted)" }}>Shared access for your bookkeeping team.</p>
      <label className="intake-label">
        Password
        <input
          type="password"
          className="intake-input mt-1"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />
      </label>
      {error ? <p className="text-sm" style={{ color: "var(--intake-danger)" }}>{error}</p> : null}
      <button type="submit" disabled={loading} className="intake-btn intake-accent w-full">
        {loading ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}