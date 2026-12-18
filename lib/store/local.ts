import { promises as fs } from "fs";
import path from "path";
import seedContent from "./seed";
import { normalizeNavbar } from "./navbar";
import type { SiteContent } from "./types";

/* Store lokal: satu file JSON (data/db.json). Tanpa Supabase = tanpa setup eksternal. */

const DB_PATH = path.join(process.cwd(), "data", "db.json");

export async function readLocal(): Promise<SiteContent> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    const content: SiteContent = {
      ...seedContent,
      ...parsed,
      // gabungkan settings dengan default agar field baru tetap punya nilai
      settings: { ...seedContent.settings, ...(parsed.settings ?? {}) },
      navbar: normalizeNavbar(parsed.navbar),
    };

    // Migrasi data lama: "tickets" dulu berupa array (kini { title, subtitle, items }).
    const legacyTickets = (parsed as unknown as { tickets?: unknown }).tickets;
    if (Array.isArray(legacyTickets)) {
      content.tickets = {
        ...seedContent.tickets,
        items: legacyTickets as SiteContent["tickets"]["items"],
      };
    }

    // Migrasi data lama: "paket" dulu berupa array (kini { title, subtitle, items }).
    const legacyPaket = (parsed as unknown as { paket?: unknown }).paket;
    if (Array.isArray(legacyPaket)) {
      content.paket = {
        ...seedContent.paket,
        items: legacyPaket as SiteContent["paket"]["items"],
      };
    }

    // Migrasi data lama: "gallery" dulu berupa array (kini { title, subtitle, items }).
    const legacyGallery = (parsed as unknown as { gallery?: unknown }).gallery;
    if (Array.isArray(legacyGallery)) {
      content.gallery = {
        ...seedContent.gallery,
        items: legacyGallery as SiteContent["gallery"]["items"],
      };
    }

    // Migrasi data lama: "contact" dulu berupa array (kini { title, subtitle, items }).
    const legacyContact = (parsed as unknown as { contact?: unknown }).contact;
    if (Array.isArray(legacyContact)) {
      content.contact = {
        ...seedContent.contact,
        items: legacyContact as SiteContent["contact"]["items"],
      };
    }

    // Migrasi data lama: ikon kontak "clock" (jam) kini memakai ikon cangkir "cup".
    if (Array.isArray(content.contact.items)) {
      content.contact = {
        ...content.contact,
        items: content.contact.items.map((item) =>
          item.icon === "clock" ? { ...item, icon: "cup" } : item
        ),
      };
    }

    return content;
  } catch {
    return { ...seedContent };
  }
}

export async function writeLocal(content: SiteContent): Promise<void> {
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(content, null, 2), "utf8");
}