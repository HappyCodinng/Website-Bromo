import seedContent from "./seed";
import type { NavItemConfig, NavbarConfig, ViewKey } from "./types";

/* ============================================================
   Normalisasi konfigurasi navbar.
   - Hanya view yang dikenal (beranda/paket/produk/galeri/kontak).
   - Item yang hilang dari data lama ditambahkan kembali.
   - Label kosong memakai default.
   ============================================================ */

export const NAV_VIEW_IDS: ViewKey[] = [
  "beranda",
  "paket",
  "produk",
  "galeri",
  "kontak",
];

export function normalizeNavbar(value: unknown): NavbarConfig {
  const defaults = seedContent.navbar;
  if (!value || typeof value !== "object") return defaults;

  const input = value as Partial<NavbarConfig>;
  const rawItems = Array.isArray(input.items) ? input.items : [];
  const seen = new Set<ViewKey>();
  const items: NavItemConfig[] = [];

  for (const raw of rawItems) {
    if (!raw || typeof raw !== "object") continue;
    const id = (raw as NavItemConfig).id;
    if (!NAV_VIEW_IDS.includes(id) || seen.has(id)) continue;
    seen.add(id);
    const fallback = defaults.items.find((item) => item.id === id);
    const label = String((raw as NavItemConfig).label ?? "").trim();
    items.push({
      id,
      label: label || fallback?.label || id,
      visible: (raw as NavItemConfig).visible !== false,
    });
  }

  // Pastikan semua view tetap ada agar tidak ada halaman yang tak bisa diakses.
  for (const fallback of defaults.items) {
    if (!seen.has(fallback.id)) {
      items.push({ ...fallback, visible: fallback.visible !== false });
    }
  }

  const ctaLabel = String(input.ctaLabel ?? "").trim();
  return {
    ctaLabel: ctaLabel || defaults.ctaLabel,
    items,
  };
}
