import { getContent } from "@/lib/store";
import SiteApp from "@/components/site/SiteApp";

// Konten dibaca per-request agar perubahan di admin langsung tampil
// (tanpa rebuild) baik di mode local maupun Supabase.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const content = await getContent();
  return <SiteApp content={content} />;
}