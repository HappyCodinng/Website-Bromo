/* ============================================================
   Tipe data konten situs (satu pohon dokumen, disimpan sebagai JSON).
   Dipakai publik site + admin. Backend: Supabase (jsonb) atau local (JSON file).
   ============================================================ */

export interface Foto {
  /** Folder di bawah /assets/img/ tanpa garis miring akhir, mis. "diamond" */
  folder: string;
  alt: string;
  width: number;
  height: number;
  /** Posisi object-position saat tampil default, mis. "50% 45%" */
  pos?: string;
  /** Posisi saat kartu terbuka (accordion/expanded), mis. "50% 42%" */
  posOpen?: string;
  /** Lebar untuk srcset (responsive), mis. [480, 800, 1200] */
  widths?: number[];
}

export interface HeroSlide {
  id: string;
  foto: Foto;
  titleTop: string;
  titleMain: string;
  subtitle: string;
}

export interface HighlightItem {
  foto: Foto;
  title: string;
  desc: string;
}

export interface HighlightsConfig {
  title: string;
  subtitle: string;
  items: HighlightItem[];
}

export interface PlanItem {
  foto: Foto;
  /** Label kartu, mis. "Fasilitas" */
  label: string;
  /** Angka/harga utama, mis. "Rp 25rb" atau "360°" */
  amount: string;
  /** Keterangan di bawah angka, mis. "mulai / orang" */
  per: string;
  desc: string;
  features: string[];
  /** Kartu unggulan (disorot) */
  featured?: boolean;
}

export interface PlansConfig {
  title: string;
  subtitle: string;
  items: PlanItem[];
}

export interface ExperienceCard {
  foto: Foto;
  /** object-position saat kartu tertutup, mis. "50% 45%" */
  pos: string;
  /** object-position saat kartu terbuka, mis. "50% 42%" */
  posOpen: string;
  /** Nomor urut tampil, mis. "01" */
  index: string;
  /** Teks vertikal di kartu (opsional), mis. "MENU BUFFET" */
  vertical?: string;
  title: string;
  desc: string;
  /** Kategori untuk tombol Detail → filter halaman Paket */
  category: string;
}

export interface ExperiencesConfig {
  kicker: string;
  title: string;
  items: ExperienceCard[];
}

export interface Ticket {
  id: string;
  nama: string;
  kategori: string;
  harga: number;
  badge?: string;
  foto: Foto;
  detail: string[];
}

export interface TicketsConfig {
  title: string;
  subtitle: string;
  items: Ticket[];
}

export interface ProdukItem {
  nama: string;
  hargaUtama: string;
  hargaSub?: string;
  ket?: string;
}

export interface ProdukKategori {
  id: string;
  kategori: string;
  note?: string;
  foto: Foto;
  items: ProdukItem[];
}

export interface PaketConfig {
  title: string;
  subtitle: string;
  items: ProdukKategori[];
}

export interface GalleryItem {
  id: string;
  foto: Foto;
  caption?: string;
}

export interface GalleryConfig {
  title: string;
  subtitle: string;
  items: GalleryItem[];
}

export interface ContactItem {
  id: string;
  /** Kode ikon: "pin" | "wa" | "email" | "instagram" | "cup" | "home"
   *  ("clock" = data lama, tetap tampil sebagai ikon cangkir) */
  icon: "pin" | "wa" | "email" | "instagram" | "cup" | "home" | "clock";
  label: string;
  value: string;
  /** Jika diisi, item jadi link ke href ini */
  href?: string;
}

export interface ContactConfig {
  title: string;
  subtitle: string;
  items: ContactItem[];
}

export interface FooterConfig {
  desc: string;
  instagramUrl: string;
  email: string;
  waDisplay: string;
  surveyUrl: string;
  surveyText: string;
  /** Baris alamat (boleh jamak), tiap baris satu string */
  address: string[];
  /** Info tambahan di bawah alamat (mis. ketinggian & koordinat) */
  meta: string[];
  /** Teks hak cipta tanpa angka tahun (tahun diisi otomatis) */
  copyright: string;
}

export interface SiteSettings {
  brand: string;
  /** Teks judul setelah nama brand (dipakai di <title> tab browser). */
  title: string;
  tagline: string;
  logo: string;
  favicon: string;
  waNumber: string; // nomor WA lokal "08xxx" (dikonversi otomatis ke wa.me/62…)
  mapsUrl: string; // link "Buka di Google Maps"
  mapsEmbedUrl: string; // url iframe embed
  reviewUrl: string; // link survei/ulasan Google Maps
}

/** Halaman/view yang tersedia di situs (dipakai navbar & bottom tab). */
export type ViewKey = "beranda" | "paket" | "produk" | "galeri" | "kontak";

export interface NavItemConfig {
  /** Tujuan navigasi (view yang sudah ada). */
  id: ViewKey;
  /** Label yang tampil di navbar. */
  label: string;
  /** false = item disembunyikan dari navbar. */
  visible?: boolean;
}

export interface NavbarConfig {
  /** Teks tombol CTA di kanan header. */
  ctaLabel: string;
  /** Urutan array = urutan tampil di navbar. */
  items: NavItemConfig[];
}

export interface SiteContent {
  settings: SiteSettings;
  navbar: NavbarConfig;
  hero: HeroSlide[];
  highlights: HighlightsConfig;
  plans: PlansConfig;
  experiences: ExperiencesConfig;
  tickets: TicketsConfig;
  paket: PaketConfig;
  gallery: GalleryConfig;
  contact: ContactConfig;
  footer: FooterConfig;
}

export type SectionKey = keyof SiteContent;

export const SECTION_LABELS: Record<SectionKey, string> = {
  settings: "Pengaturan Situs",
  navbar: "Navbar",
  hero: "Beranda",
  highlights: "Kenapa Pilih Bromo Hillside",
  plans: "Fasilitas, Harga & Aktivitas",
  experiences: "Momen yang Menanti di Atas Awan",
  tickets: "Tiket",
  paket: "Paket",
  gallery: "Galeri",
  contact: "Kontak",
  footer: "Footer",
};

export const SECTION_KEYS: SectionKey[] = [
  "settings",
  "navbar",
  "hero",
  "tickets",
  "paket",
  "gallery",
  "contact",
  "footer",
];

/** Semua key yang boleh dibaca/disimpan via API.
 *  Termasuk "highlights", "plans" & "experiences" yang diedit di halaman Beranda. */
export const ALL_SECTION_KEYS: SectionKey[] = [
  ...SECTION_KEYS,
  "highlights",
  "plans",
  "experiences",
];