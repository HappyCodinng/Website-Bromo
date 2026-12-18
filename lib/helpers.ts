/* Helper kecil untuk format & tautan. */

export const RESERVATIONS_URL = "https://app.arthfael.id/tourism/reservations";

export function formatRupiah(angka: number): string {
  return "Rp " + angka.toLocaleString("id-ID");
}

/** Ubah nomor WhatsApp ke format internasional untuk wa.me:
 *  "08113038084"  -> "628113038084"
 *  "+628113038084"-> "628113038084"
 *  "628113038084" -> "628113038084" (dibiarkan)
 */
export function normalizeWa(waNumber: string): string {
  const digits = (waNumber || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) return "62" + digits.slice(1);
  if (digits.startsWith("62")) return digits;
  return digits;
}

export function waLink(waNumber: string): string {
  return "https://wa.me/" + normalizeWa(waNumber);
}

/** Normalisasi path aset statis agar selalu berawalan "/" (URL absolut dibiarkan). */
export function assetUrl(p: string): string {
  if (!p) return "";
  if (/^https?:\/\//i.test(p)) return p;
  return p.startsWith("/") ? p : "/" + p;
}

/** Rapikan nama folder gambar dari input admin menjadi slug aman:
 *  "Galeri Baru" -> "galeri-baru", "Foto Ütama" -> "foto-utama".
 *  Hanya huruf kecil, angka, "-" dan "_" yang dipakai.
 */
export function sanitizeFolder(input: string): string {
  return (input || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^[-_]+|[-_]+$/g, "");
}

/** URL fallback gambar (jika file tidak ada). */
export function fallbackSeed(name: string, w: number, h: number): string {
  return `https://picsum.photos/seed/${name}/${w}/${h}`;
}