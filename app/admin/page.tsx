import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAuth } from "@/lib/auth-guard";
import { getContent, backendMode } from "@/lib/store";
import { SECTION_LABELS, SECTION_KEYS, type SectionKey } from "@/lib/store/types";
import AdminShell from "@/components/admin/AdminShell";

function countOf(content: Awaited<ReturnType<typeof getContent>>, key: SectionKey): number {
  const v = content[key];
  if (Array.isArray(v)) return v.length;
  if (v && typeof v === "object" && Array.isArray((v as { items?: unknown }).items)) {
    return (v as { items: unknown[] }).items.length;
  }
  return 0;
}

export default async function AdminDashboardPage() {
  if (!(await requireAuth())) redirect("/admin/login");

  const mode = backendMode();
  const content = await getContent();

  return (
    <AdminShell active="home" mode={mode}>
      <div className="admin-topbar">
        <div>
          <h1 className="admin-title">Beranda Admin</h1>
          <p className="admin-sub">
            Kelola seluruh konten website Bromo Hillside dari sini.
          </p>
        </div>
      </div>

      <div className="admin-panel">
        <h3>Bagian Konten</h3>
        <div className="admin-grid">
          {SECTION_KEYS.map((key) => (
            <Link className="admin-grid-link" href={`/admin/${key}`} key={key}>
              <div className="t">{SECTION_LABELS[key]}</div>
              <div className="d">
                {key === "settings" || key === "footer"
                  ? "1 konfigurasi"
                  : `${countOf(content, key)} item`}
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="admin-panel">
        <h3>Catatan</h3>
        <p className="admin-sub">
          Perubahan disimpan langsung dan tampil di situs tanpa rebuild. Mode
          aktif: <strong>{mode === "supabase" ? "Supabase" : "Lokal (JSON)"}</strong>.
          Gambar diambil dari folder <code>/assets/img/&lt;folder&gt;/&lt;width&gt;.jpg</code>{" "}
          beserta varian AVIF/WebP bila tersedia.
        </p>
      </div>
    </AdminShell>
  );
}