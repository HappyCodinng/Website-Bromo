"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { SECTION_LABELS, SECTION_KEYS, type SectionKey } from "@/lib/store/types";

type Props = {
  active: SectionKey | "home";
  mode: "supabase" | "local";
  children: ReactNode;
};

export default function AdminShell({ active, mode, children }: Props) {
  const [loggingOut, setLoggingOut] = useState(false);

  const logout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      window.location.href = "/admin/login";
    }
  };

  return (
    <div className="admin">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-head">
          <div className="admin-sidebar-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/img/logo.webp" alt="" width="38" height="27" />
            Bromo Hillside
          </div>
          <div className="admin-sidebar-sub">Panel Admin CMS</div>
        </div>

        <nav className="admin-nav">
          <Link
            className={`admin-nav-link${active === "home" ? " is-active" : ""}`}
            href="/admin"
          >
            Beranda Admin
          </Link>
          {SECTION_KEYS.map((key) => (
            <Link
              key={key}
              className={`admin-nav-link${active === key ? " is-active" : ""}`}
              href={`/admin/${key}`}
            >
              {SECTION_LABELS[key]}
            </Link>
          ))}
        </nav>

        <div className="admin-sidebar-foot">
          <span className="admin-badge">
            Mode: {mode === "supabase" ? "Supabase" : "Lokal (JSON)"}
          </span>
          <a
            className="admin-btn admin-btn-sm"
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#cbd5cc", borderColor: "rgba(255,255,255,0.2)" }}
          >
            ↗ Lihat Situs
          </a>
          <button
            type="button"
            className="admin-btn admin-btn-sm"
            onClick={logout}
            disabled={loggingOut}
            style={{ color: "#f0b5ad", borderColor: "rgba(255,255,255,0.2)" }}
          >
            {loggingOut ? "Keluar…" : "Keluar"}
          </button>
        </div>
      </aside>

      <main className="admin-main">{children}</main>
    </div>
  );
}