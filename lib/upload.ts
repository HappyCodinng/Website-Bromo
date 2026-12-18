import sharp from "sharp";

/* ============================================================
   Pemrosesan gambar upload (server-only). Kompresi via sharp.

   - logo       -> WebP, max lebar 480px (tanpa upscale) q80
   - favicon    -> PNG 64px (transparan-aman)
   - hero       -> menimpa folder gambar slide: menghasilkan semua
                   ukuran (AVIF/WebP/JPG) dengan rasio tetap sesuai
                   foto.width:foto.height di folder /assets/img/{folder}/
   ============================================================ */

export type UploadKind = "logo" | "favicon";

const MAX_LOGO_WIDTH = 480;
const FAVICON_SIZE = 64;

const ALLOWED_INPUT = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

export interface ProcessResult {
  buffer: Buffer;
  contentType: string;
  /** Nama file tujuan (tanpa folder). */
  filename: string;
}

export function isAllowedImage(mime: string): boolean {
  return ALLOWED_INPUT.has(mime);
}

export async function processUpload(
  input: Buffer,
  kind: UploadKind
): Promise<ProcessResult> {
  if (kind === "favicon") {
    const buffer = await sharp(input)
      .resize(FAVICON_SIZE, FAVICON_SIZE, {
        fit: "inside",
        withoutEnlargement: true,
      })
      .png({ quality: 90 })
      .toBuffer();
    return { buffer, contentType: "image/png", filename: "favicon.png" };
  }

  const buffer = await sharp(input)
    .resize(MAX_LOGO_WIDTH, null, { withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer();
  return { buffer, contentType: "image/webp", filename: "logo.webp" };
}

/* ---------- Background slide (hero) — multi-ukuran per folder ---------- */

export interface HeroTarget {
  /** Nama folder di /assets/img/ tempat file ditulis (contoh: "skybridge"). */
  folder: string;
  /** Lebar & tinggi ratio dasar (mis. 1600 x 893). */
  width: number;
  height: number;
  /** Daftar lebar yang dihasilkan (mis. [480, 800, 1200, 1600, 2000]). */
  widths: number[];
}

export interface HeroFile {
  /** Nama file relatif terhadap folder, mis. "800.webp". */
  filename: string;
  buffer: Buffer;
  contentType: string;
}

/** Pastikan nama folder aman (hindari path traversal). */
export function isSafeFolder(name: string): boolean {
  return /^[A-Za-z0-9_-]+$/.test(name);
}

/**
 * Ubah satu gambar jadi satu set responsif (AVIF/WebP/JPG) untuk semua lebar,
 * dengan rasio tetap (crop ke tengah / fit cover — tanpa distorsi).
 */
export async function processHeroUpload(
  input: Buffer,
  t: HeroTarget
): Promise<HeroFile[]> {
  const ratio = t.height > 0 ? t.height / t.width : 447 / 800;
  const sizes = Array.from(new Set(t.widths))
    .filter((n) => Number.isFinite(n) && n > 0)
    .sort((a, b) => a - b);

  const files: HeroFile[] = [];
  for (const w of sizes) {
    const h = Math.max(1, Math.round(w * ratio));
    const render = () => sharp(input).resize(w, h, { fit: "cover" });

    files.push(
      {
        filename: `${w}.avif`,
        buffer: await render().avif({ quality: 55 }).toBuffer(),
        contentType: "image/avif",
      },
      {
        filename: `${w}.webp`,
        buffer: await render().webp({ quality: 75 }).toBuffer(),
        contentType: "image/webp",
      },
      {
        filename: `${w}.jpg`,
        buffer: await render().jpeg({ quality: 82 }).toBuffer(),
        contentType: "image/jpeg",
      }
    );
  }
  return files;
}