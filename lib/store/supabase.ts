import seedContent from "./seed";
import { normalizeNavbar } from "./navbar";
import type { SiteContent, SectionKey } from "./types";
import { adminClient, isSupabaseAdminConfigured } from "../supabase";

/* Backend Supabase: tiap section disimpan sebagai satu baris (key + jsonb). */

const TABLE = "content_sections";

export function isSupabaseConfigured(): boolean {
  return isSupabaseAdminConfigured();
}

export async function readSupabase(): Promise<SiteContent> {
  const sb = adminClient();
  const { data, error } = await sb.from(TABLE).select("key, data");
  if (error) throw error;

  const out: SiteContent = { ...seedContent };
  for (const row of data ?? []) {
    if (row && row.key && row.data) {
      if (row.key === "settings") {
        // gabungkan dengan default agar field settings baru tetap punya nilai
        out.settings = { ...seedContent.settings, ...row.data };
      } else if (row.key === "tickets" && Array.isArray(row.data)) {
        // Migrasi data lama: tickets dulu berupa array.
        out.tickets = {
          ...seedContent.tickets,
          items: row.data as SiteContent["tickets"]["items"],
        };
      } else if (row.key === "paket" && Array.isArray(row.data)) {
        // Migrasi data lama: paket dulu berupa array.
        out.paket = {
          ...seedContent.paket,
          items: row.data as SiteContent["paket"]["items"],
        };
      } else if (row.key === "gallery" && Array.isArray(row.data)) {
        // Migrasi data lama: gallery dulu berupa array.
        out.gallery = {
          ...seedContent.gallery,
          items: row.data as SiteContent["gallery"]["items"],
        };
      } else if (row.key === "contact" && Array.isArray(row.data)) {
        // Migrasi data lama: contact dulu berupa array.
        out.contact = {
          ...seedContent.contact,
          items: row.data as SiteContent["contact"]["items"],
        };
      } else {
        (out as unknown as Record<string, unknown>)[row.key] = row.data;
      }
    }
  }

  // Migrasi data lama: ikon kontak "clock" (jam) kini memakai ikon cangkir "cup".
  if (Array.isArray(out.contact.items)) {
    out.contact = {
      ...out.contact,
      items: out.contact.items.map((item) =>
        item.icon === "clock" ? { ...item, icon: "cup" } : item
      ),
    };
  }

  // Normalisasi navbar (data lama mungkin belum punya section ini).
  out.navbar = normalizeNavbar(out.navbar);

  return out;
}

export async function writeSupabase(
  key: SectionKey,
  data: unknown
): Promise<void> {
  const sb = adminClient();
  const { error } = await sb.from(TABLE).upsert({
    key,
    data,
    updated_at: new Date().toISOString(),
  });
  if (error) throw error;
}