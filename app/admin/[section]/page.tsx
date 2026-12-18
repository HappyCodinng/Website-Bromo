import { notFound, redirect } from "next/navigation";
import { requireAuth } from "@/lib/auth-guard";
import { getSection, backendMode } from "@/lib/store";
import { SECTION_LABELS, SECTION_KEYS, type SectionKey } from "@/lib/store/types";
import AdminShell from "@/components/admin/AdminShell";
import SectionEditor, { type EditorExtra } from "@/components/admin/SectionEditor";

export function generateStaticParams() {
  return SECTION_KEYS.map((section) => ({ section }));
}

export default async function AdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  if (!(await requireAuth())) redirect("/admin/login");

  const { section } = await params;
  if (!SECTION_KEYS.includes(section as SectionKey)) notFound();

  const key = section as SectionKey;
  const mode = backendMode();
  const data = await getSection(key);

  // Bagian "Kenapa Pilih Bromo Hillside", "Fasilitas, Harga & Aktivitas"
  // dan "Momen yang Menanti di Atas Awan" diedit bersama Beranda.
  const extras: EditorExtra[] = [];
  if (key === "hero") {
    extras.push(
      {
        key: "highlights",
        label: SECTION_LABELS.highlights,
        initial: await getSection("highlights"),
      },
      {
        key: "plans",
        label: SECTION_LABELS.plans,
        initial: await getSection("plans"),
      },
      {
        key: "experiences",
        label: SECTION_LABELS.experiences,
        initial: await getSection("experiences"),
      }
    );
  }

  return (
    <AdminShell active={key} mode={mode}>
      <SectionEditor
        section={key}
        label={SECTION_LABELS[key]}
        initial={data}
        extras={extras}
      />
    </AdminShell>
  );
}