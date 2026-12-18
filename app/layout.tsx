import type { Metadata, Viewport } from "next";
import "@/css/base.css";
import "@/css/components.css";
import "@/css/site-extra.css";
import "@/app/admin/admin.css";
import { getContent } from "@/lib/store";
import { assetUrl } from "@/lib/helpers";

const DEFAULT_DESCRIPTION =
  "Bromo Hillside: cafe Sky Bridge 360° view, penginapan Suite, sunrise view, dan Trip Field di kawasan Bromo. Cek paket tiket & reservasi via WhatsApp.";

const DEFAULT_TITLE_SUFFIX = "Sky Bridge 360°, Cafe & Penginapan Bromo";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getContent();
  const brand = settings.brand || "Bromo Hillside";
  const suffix = (settings.title || "").trim() || DEFAULT_TITLE_SUFFIX;
  const title = `${brand} — ${suffix}`;
  const description = settings.tagline || DEFAULT_DESCRIPTION;

  return {
    title,
    description,
    icons: {
      icon: assetUrl(settings.favicon),
    },
    openGraph: {
      type: "website",
      siteName: brand,
      title,
      description,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        {children}
      </body>
    </html>
  );
}