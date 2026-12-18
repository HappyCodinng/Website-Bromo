"use client";

import { useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (res.ok) {
        window.location.href = "/admin";
        return;
      }
      setError(json?.error || "Gagal masuk.");
    } catch {
      setError("Terjadi kesalahan jaringan.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-login">
      <form className="admin-login-card" onSubmit={submit}>
        <h1>Masuk Admin</h1>
        <p className="sub">Bromo Hillside CMS</p>

        <div className="admin-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            className="admin-input"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="admin-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            className="admin-input"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error ? (
          <div className="admin-status err" style={{ marginBottom: 10 }}>
            {error}
          </div>
        ) : null}

        <button type="submit" className="admin-btn admin-btn-primary" disabled={busy}>
          {busy ? "Memeriksa…" : "Masuk"}
        </button>

        <div className="admin-login-hint">
          Mode lokal aktif (tanpa Supabase). Gunakan kredensial dari <code>.env</code>{" "}
          (<code>ADMIN_EMAIL</code> / <code>ADMIN_PASSWORD</code>).
          <br />
          Default: <code>admin@bromohillside.com</code> / <code>bromo1234</code>
        </div>
      </form>
    </div>
  );
}