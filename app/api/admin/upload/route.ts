import { NextResponse } from "next/server";
import { existsSync, promises as fs } from "fs";
import path from "path";
import { requireAuth } from "@/lib/auth-guard";
import {
  isAllowedImage,
  isSafeFolder,
  processHeroUpload,
  processUpload,
  type ProcessResult,
  type UploadKind,
} from "@/lib/upload";
import { isSupabaseConfigured, adminClient } from "@/lib/supabase";
import { sanitizeFolder } from "@/lib/helpers";

/* ============================================================
   POST /api/admin/upload  (multipart/form-data)

   kind = logo | favicon
     file: File
     -> satukan file terkompresi (public/uploads/ atau Storage "media")

   kind = hero
     file: File
     folder: nama folder di /assets/img/ (contoh "skybridge")
     width, height: rasio dasar (integer)
     widths: daftar lebar dipisah koma (contoh "480,800,1200,1600,2000")
     -> menimpa seluruh ukuran .avif/.webp/.jpg di folder tersebut
   ============================================================ */

export async function POST(req: Request) {
  if (!(await requireAuth())) {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 401 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  }

  const kind = String(form.get("kind") ?? "");
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "File tidak ditemukan." }, { status: 400 });
  }
  if (!isAllowedImage(file.type)) {
    return NextResponse.json(
      {
        error:
          "Format tidak didukung (JPG/PNG/WebP/AVIF). Foto iPhone (HEIC) perlu diubah ke JPG dulu.",
      },
      { status: 400 }
    );
  }
  const input = Buffer.from(await file.arrayBuffer());

  /* ---------- Hero: menimpa folder gambar slide ---------- */
  if (kind === "hero") {
    const folderInput = String(form.get("folder") ?? "").trim();
    let folder = sanitizeFolder(folderInput);

    // Folder kosong (mis. item/slide baru): buat nama otomatis dari nama file.
    if (!folder) {
      const base =
        sanitizeFolder(file.name.replace(/\.[^.]+$/i, "")) || "foto";
      folder = base;
      let n = 2;
      while (
        existsSync(path.join(process.cwd(), "public", "assets", "img", folder))
      ) {
        folder = `${base}-${n++}`;
      }
    }

    if (!isSafeFolder(folder)) {
      return NextResponse.json(
        {
          error:
            "Nama folder tidak valid. Gunakan huruf/angka/_- (spasi otomatis jadi -).",
        },
        { status: 400 }
      );
    }
    const width = Number(form.get("width")) || 1600;
    const height = Number(form.get("height")) || 893;
    const widths = String(form.get("widths") ?? "")
      .split(",")
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n) && n > 0);

    if (widths.length === 0) {
      return NextResponse.json(
        { error: "Ukuran lebar (widths) tidak valid." },
        { status: 400 }
      );
    }

    let files;
    try {
      files = await processHeroUpload(input, { folder, width, height, widths });
    } catch {
      return NextResponse.json(
        { error: "Gagal memproses gambar (file rusak?)." },
        { status: 400 }
      );
    }

    try {
      // Gambar hero selalu ditulis ke public/assets/img/... (served statis),
      // baik mode lokal maupun Supabase.
      const dir = path.join(process.cwd(), "public", "assets", "img", folder);
      await fs.mkdir(dir, { recursive: true });
      await Promise.all(
        files.map((f) => fs.writeFile(path.join(dir, f.filename), f.buffer))
      );
      return NextResponse.json({
        ok: true,
        folder,
        count: files.length,
        sizes: widths,
      });
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Gagal menyimpan." },
        { status: 500 }
      );
    }
  }

  /* ---------- Logo / favicon: satu file ---------- */
  if (kind !== "logo" && kind !== "favicon") {
    return NextResponse.json({ error: "Jenis gambar tidak valid." }, { status: 400 });
  }

  const output: ProcessResult | null = await processUpload(
    input,
    kind as UploadKind
  ).catch(() => null);
  if (!output) {
    return NextResponse.json(
      { error: "Gagal memproses gambar (file rusak?)." },
      { status: 400 }
    );
  }

  try {
    if (isSupabaseConfigured()) {
      const sb = adminClient();
      const { error } = await sb.storage
        .from("media")
        .upload(output.filename, output.buffer, {
          contentType: output.contentType,
          upsert: true,
        });
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      const url = sb.storage.from("media").getPublicUrl(output.filename).data.publicUrl;
      return NextResponse.json({ ok: true, path: url });
    }

    const dir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, output.filename), output.buffer);
    return NextResponse.json({ ok: true, path: `uploads/${output.filename}` });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal menyimpan." },
      { status: 500 }
    );
  }
}