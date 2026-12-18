import { NextResponse } from "next/server";
import { getContent, saveSection, backendMode } from "@/lib/store";
import { ALL_SECTION_KEYS, type SectionKey, type SiteContent } from "@/lib/store/types";
import { requireAuth } from "@/lib/auth-guard";

export async function GET() {
  if (!(await requireAuth())) {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 401 });
  }
  const content = await getContent();
  return NextResponse.json({ mode: backendMode(), content });
}

export async function POST(req: Request) {
  if (!(await requireAuth())) {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 401 });
  }
  let section: string = "";
  let data: unknown = null;
  try {
    const body = await req.json();
    section = String(body?.section ?? "");
    data = body?.data;
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak valid." },
      { status: 400 }
    );
  }

  if (!ALL_SECTION_KEYS.includes(section as SectionKey)) {
    return NextResponse.json(
      { error: "Section tidak dikenal." },
      { status: 400 }
    );
  }
  if (data === null || data === undefined) {
    return NextResponse.json(
      { error: "Data kosong." },
      { status: 400 }
    );
  }

  try {
    await saveSection(section as SectionKey, data as SiteContent[SectionKey]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal menyimpan." },
      { status: 500 }
    );
  }
}