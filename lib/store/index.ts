import type { SectionKey, SiteContent } from "./types";
import { readLocal, writeLocal } from "./local";
import { isSupabaseConfigured, readSupabase, writeSupabase } from "./supabase";

/* ============================================================
   Repo konten terpadu.
   - Supabase aktif (env ada)  -> baca/tulis Supabase.
   - Tanpa Supabase            -> baca/tulis JSON lokal (data/db.json).
   ============================================================ */

export function backendMode(): "supabase" | "local" {
  return isSupabaseConfigured() ? "supabase" : "local";
}

export async function getContent(): Promise<SiteContent> {
  return backendMode() === "supabase" ? readSupabase() : readLocal();
}

export async function getSection<K extends SectionKey>(
  key: K
): Promise<SiteContent[K]> {
  const content = await getContent();
  return content[key];
}

export async function saveSection<K extends SectionKey>(
  key: K,
  data: SiteContent[K]
): Promise<void> {
  if (backendMode() === "supabase") {
    await writeSupabase(key, data);
    return;
  }
  const content = await readLocal();
  (content as unknown as Record<SectionKey, unknown>)[key] = data;
  await writeLocal(content);
}