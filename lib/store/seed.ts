import type { SiteContent } from "./types";

/* ============================================================
   Seed / data awal — dipindahkan dari js/data.js + index.html lama.
   Dipakai oleh local store dan sebagai default saat Supabase kosong.
   ============================================================ */

export const REVIEW_URL =
  "https://www.google.com/maps/place/Bromo+Hillside/@-7.9739736,112.9258767,17z/data=!4m8!3m7!1s0x2dd6377616504031:0xa294e98df7f7df1b!8m2!3d-7.9739736!4d112.9258767!9m1!1b1!16s%2Fg%2F11sf85hmk4?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D";

export const MAPS_URL =
  "https://www.google.com/maps?q=Bromo+Hillside+Ngadas+Poncokusumo+Malang";

export const seedContent: SiteContent = {
  settings: {
    brand: "Bromo Hillside",
    title: "Sky Bridge 360°, Cafe & Penginapan Bromo",
    tagline:
      "Paket wisata Bromo yang aman, nyaman, dan berkesan. Nikmati Sky Bridge 360°, kuliner, penginapan, dan trip bersama Bromo Hillside.",
    logo: "assets/img/logo.webp",
    favicon: "assets/img/favicon-white.webp",
    waNumber: "08113038084",
    mapsUrl: MAPS_URL,
    mapsEmbedUrl: MAPS_URL + "&output=embed",
    reviewUrl: REVIEW_URL,
  },

  navbar: {
    ctaLabel: "Hubungi Sekarang",
    items: [
      { id: "beranda", label: "Beranda", visible: true },
      { id: "paket", label: "Tiket", visible: true },
      { id: "produk", label: "Paket", visible: true },
      { id: "galeri", label: "Galeri", visible: true },
      { id: "kontak", label: "Kontak", visible: true },
    ],
  },

  hero: [
    {
      id: "skybridge",
      foto: {
        folder: "skybridge",
        alt: "Bangunan Sky Bridge 360° Bromo Hillside dengan deck melingkar, savana, dan panorama Gunung Bromo",
        width: 1600,
        height: 893,
        widths: [480, 800, 1200, 1600, 2000],
      },
      titleTop: "Masuk & Nikmati",
      titleMain: "Sky Bridge 360°",
      subtitle:
        "Tiket Diamond, Sunrise, Platinum, Happy Coffee, Coffee Break & Silver — mulai Rp 25rb/orang. Akses view deck 360°, hammock, dan wings kanan-kiri.",
    },
    {
      id: "village",
      foto: {
        folder: "village",
        alt: "Villa Bromo Hillside Village di ketinggian menghadap laut awan saat matahari terbit",
        width: 1600,
        height: 893,
        widths: [480, 800, 1200, 1600, 2000],
      },
      titleTop: "Menginap di Ketinggian",
      titleMain: "Bromo Hillside Village",
      subtitle:
        "Villa Bromo, Semeru, Kawi, Arjuno, Mahameru, hingga Hillside Suite — view savana & laut awan. Mulai Rp 2,49jt/malam.",
    },
    {
      id: "steamboat",
      foto: {
        folder: "steamboat_bbq",
        alt: "Steamboat dan BBQ Bromo Hillside dengan latar Gunung Bromo",
        width: 1600,
        height: 893,
        widths: [480, 800, 1200, 1600, 2000],
      },
      titleTop: "Santap dengan Pemandangan",
      titleMain: "Steamboat & BBQ",
      subtitle:
        "Steamboat untuk 4 orang dan BBQ Bromo Hillside untuk 6 orang, ditemani kopi & welcome drink di Skylounge.",
    },
    {
      id: "trip",
      foto: {
        folder: "trip-update",
        alt: "Jeep wisatawan Bromo Hillside di tepi kaldera Gunung Bromo saat private trip",
        width: 1600,
        height: 893,
        widths: [480, 800, 1200, 1600, 2000],
      },
      titleTop: "Jelajah Bersama",
      titleMain: "Jeep & Trekking",
      subtitle:
        "Sunrise Trip (Rp 800rb) & Panoramic Trip (Rp 650rb) per Jeep, plus Bromo Trekking Basic & Complete bersama pemandu lokal.",
    },
    {
      id: "honeymoon",
      foto: {
        folder: "honeymoon",
        alt: "Bak mandi kelopak mawar dan sampanye dengan pemandangan Gunung Bromo — paket honeymoon Bromo Hillside",
        width: 1600,
        height: 893,
        widths: [480, 800, 1200, 1600, 2000],
      },
      titleTop: "Momen Istimewa Berdua",
      titleMain: "Honeymoon Package",
      subtitle:
        "Paket Honeymoon Basic & Complete dengan suasana Bromo yang romantis — tersedia khusus di weekdays.",
    },
  ],

  highlights: {
    title: "Kenapa Pilih Bromo Hillside?",
    subtitle: "Pengalaman wisata Bromo yang aman, nyaman, dan berkesan.",
    items: [
      {
        foto: {
          folder: "skybridge",
          alt: "Bangunan Sky Bridge 360° Bromo Hillside dengan deck melingkar menghadap savana dan Gunung Bromo",
          width: 800,
          height: 447,
          widths: [480, 800, 1200],
        },
        title: "Sky Bridge 360°",
        desc: "Panorama 360° hamparan savana Bromo & Gunung Semeru tanpa penghalang.",
      },
      {
        foto: {
          folder: "sunrise",
          alt: "Matahari terbit dari deck Bromo Hillside dengan latar hutan berkabut",
          width: 800,
          height: 447,
          widths: [480, 800, 1200],
        },
        title: "Sunrise View",
        desc: "Spot matahari terbit akhir pekan (buka 04.00) dari ketinggian Bromo Hillside.",
      },
      {
        foto: {
          folder: "suite",
          alt: "Deck Suite Bromo Hillside dengan kursi kayu, savana gunung, dan lautan awan saat matahari terbit",
          width: 800,
          height: 447,
          widths: [480, 800, 1200],
        },
        title: "Bromo Hillside Suite",
        desc: "Villa mewah untuk staycation, view savana & laut awan, dengan bathtub.",
      },
      {
        foto: {
          folder: "trip-update",
          alt: "Jeep wisatawan di Hillside Trip Field Bromo Hillside dengan latar savana dan Gunung Bromo",
          width: 800,
          height: 447,
          widths: [480, 800, 1200],
        },
        title: "Hillside Trip Field",
        desc: "Jelajah hidden gems: Bukit Kentongan, Scary Forest, Batu Bernafas, Savana & Watu Gede.",
      },
      {
        foto: {
          folder: "bbq",
          alt: "Hidangan steamboat dan BBQ di meja kayu Skylounge Bromo Hillside dengan latar panorama Gunung Bromo dan lautan awan",
          width: 800,
          height: 447,
          widths: [480, 800, 1200],
        },
        title: "Skylodge & Kuliner",
        desc: "Restorasi skylodge dengan menu makan, kopi, dan welcome drink.",
      },
      {
        foto: {
          folder: "deck",
          alt: "Deck kayu Bromo Hillside dengan jaring hammock tertanam di lantai, menghadap lembah hijau dan pegunungan",
          width: 800,
          height: 447,
          widths: [480, 800, 1200],
        },
        title: "View Deck & Hammock",
        desc: "Deck lantai 3 dengan spot wings ikonik & jaring hammock untuk bersantai.",
      },
    ],
  },

  plans: {
    title: "Fasilitas, Harga & Aktivitas",
    subtitle:
      "Semua yang kamu butuhkan untuk pengalaman seru di Bromo Hillside.",
    items: [
      {
        foto: {
          folder: "skybridge",
          alt: "Sky Bridge 360° Bromo Hillside dengan deck melingkar menghadap savana dan Gunung Bromo",
          width: 800,
          height: 447,
          widths: [480, 800, 1200],
        },
        label: "Fasilitas",
        amount: "360°",
        per: "Sky Bridge View",
        desc: "Panorama Bromo 360° dan fasilitas lengkap untuk kunjungan keluarga yang nyaman.",
        features: [
          "Sky Bridge 360° panorama melingkar",
          "View deck lantai 3 & spot wings",
          "Jaring hammock untuk bersantai",
          "Restorasi Skylodge & area indoor/outdoor",
          "Parkir luas, toilet bersih, musholla",
        ],
      },
      {
        foto: {
          folder: "thumbnail",
          alt: "Suasana kawasan Bromo Hillside dengan latar pegunungan",
          width: 800,
          height: 447,
          widths: [480, 800, 1200],
        },
        label: "Harga",
        amount: "Rp 25rb",
        per: "mulai / orang",
        desc: "Harga terbaru & transparan — dari tiket masuk cafe, menginap di villa (weekday), sampai menu buffet.",
        featured: true,
        features: [
          "Tiket masuk — Rp 25rb – 130rb / orang",
          "Villa Kawi / Arjuno — Rp 2,49jt / malam",
          "Villa Bromo / Semeru — Rp 3,99jt / malam",
          "Hillside Suite — Rp 9,99jt / malam",
          "Menu Buffet — Rp 130rb – 225rb / orang",
        ],
      },
      {
        foto: {
          folder: "thumbnail1",
          alt: "Suasana aktivitas wisata di kawasan Bromo Hillside",
          width: 800,
          height: 597,
          widths: [480, 800, 1200],
        },
        label: "Aktivitas",
        amount: "4 Paket",
        per: "trip & trekking",
        desc: "Jelajah Bromo dengan Jeep privat atau trekking terpandu bersama pemandu lokal berpengalaman.",
        features: [
          "Sunrise Trip — Rp 800rb / Jeep",
          "Panoramic Trip — Rp 650rb / Jeep",
          "Trekking Basic — Rp 1,5jt / paket",
          "Trekking Complete — Rp 2,75jt / paket",
          "Pemandu lokal & spot foto terbaik",
        ],
      },
    ],
  },

  experiences: {
    kicker: "Pengalaman Bromo Hillside",
    title: "Momen yang menanti di atas awan.",
    items: [
      {
        foto: {
          folder: "steamboat_bbq",
          alt: "Kuliner steamboat dan BBQ di Bromo Hillside",
          width: 800,
          height: 447,
          widths: [480, 800, 1200],
        },
        pos: "50% 45%",
        posOpen: "50% 42%",
        index: "01",
        title: "Kuliner dan BBQ",
        desc: "Nikmati paket Steamboat Grill (Rp 550.000/4 pax) atau Barbeque Set (Rp 1.250.000/6 pax) dengan aneka daging, seafood, sayuran, dan pendamping lengkap, sudah termasuk minuman gratis (orange juice, hot tea, infused water).",
        category: "Kuliner & BBQ",
      },
      {
        foto: {
          folder: "honeymoon",
          alt: "Honeymoon package Bromo Hillside",
          width: 800,
          height: 447,
          widths: [480, 800, 1200],
        },
        pos: "50% 38%",
        posOpen: "50% 35%",
        index: "02",
        vertical: "HONEYMOON PACKAGE",
        title: "Honeymoon Package",
        desc: "Honeymoon Package Bromo Hillside (weekdays): Basic (Rp 4,5 jt) atau Complete (Rp 5,5 jt), termasuk menginap 1 malam di Kawi/Arjuno Village, dekorasi kamar, sarapan, romantic dinner berdua, plus Private Trip Bromo & fotografer untuk paket Complete.",
        category: "Honeymoon Package",
      },
      {
        foto: {
          folder: "trip-update",
          alt: "Bromo private trip melintasi savana",
          width: 800,
          height: 447,
          widths: [480, 800, 1200, 1600, 2000],
        },
        pos: "50% 50%",
        posOpen: "50% 45%",
        index: "03",
        vertical: "BROMO PRIVATE TRIP",
        title: "Bromo Private Trip",
        desc: "Bromo Private Trip (Jeep 4x4 max 6 orang + BBM & driver): Sunrise Trip (Rp 800 rb, start 02.00, 8 jam) atau Panoramic Trip (Rp 650 rb, start 07.00, 4 jam) keliling Kawah Bromo, Pasir Berbisik & Savana. Opsional dokumentasi Rp 600 rb.",
        category: "Bromo Private Trip",
      },
      {
        foto: {
          folder: "trekking",
          alt: "Bromo trekking di kawasan Bromo Hillside",
          width: 800,
          height: 447,
          widths: [320, 480, 800, 1200],
        },
        pos: "50% 45%",
        posOpen: "50% 40%",
        index: "04",
        vertical: "BROMO TREKKING",
        title: "Bromo Trekking",
        desc: "Bromo Trekking (The New Experience): paket Basic (Rp 1,5 jt) atau Complete (Rp 2,75 jt), sudah termasuk tiket TNBTS & Bromo Hillside, guide, pickup, meals, serta snack & drink—plus tambahan t-shirt dan photographer khusus paket Complete.",
        category: "Bromo Trekking",
      },
      {
        foto: {
          folder: "village",
          alt: "Bromo Hillside Village di Ngadas",
          width: 800,
          height: 447,
          widths: [480, 800, 1200],
        },
        pos: "50% 45%",
        posOpen: "50% 42%",
        index: "05",
        vertical: "BROMO HILLSIDE VILLAGE",
        title: "Bromo Hillside Village",
        desc: "Akomodasi vila eksklusif di atas awan dengan panorama terbaik Bromo dan fasilitas lengkap (sarapan, tiket TNBTS WNI, akses Bromo Hillside, Smart TV, WiFi, balkon sunrise/sunset view), tersedia dalam 9 tipe pilihan mulai Rp 2,49 juta hingga Rp 9,99 juta/malam untuk kapasitas 2–6 orang.",
        category: "Bromo Hillside Village",
      },
      {
        foto: {
          folder: "menu-buffet",
          alt: "Menu buffet Bromo Hillside",
          width: 480,
          height: 679,
          widths: [320, 360, 480, 640, 720],
        },
        pos: "50% 35%",
        posOpen: "50% 30%",
        index: "06",
        vertical: "MENU BUFFET",
        title: "Menu Buffet",
        desc: "Sajian prasmanan lengkap (termasuk tiket masuk & opsi vegan, reservasi maks H-2) dalam 3 pilihan paket mulai Rp 130.000 hingga Rp 225.000/pax—yaitu Paket Platinum (1 main course ayam, min. 10 pax), Savanna Hillside (2 main course ayam & seafood, min. 25 pax), dan Harsa Widodaren (3 main course ayam, seafood & daging + salad, min. 25 pax).",
        category: "Menu Buffet",
      },
    ],
  },

  tickets: {
    title: "Harga Tiket Masuk Bromo Hillside",
    subtitle:
      "Pilih tiket masuk cafe yang sesuai. Harga tiket Taman Nasional Bromo terpisah.",
    items: [
      {
        id: "diamond",
        nama: "Diamond Ticket",
        kategori: "Tiket Masuk",
        harga: 50000,
        badge: "",
        foto: { folder: "diamond", alt: "Ilustrasi paket Diamond Ticket Bromo Hillside", width: 800, height: 597 },
        detail: [
          "Akses seluruh area (view deck 360°, hammock, wings kanan & kiri)",
          "Welcome drink & snack",
          "07.00–17.00 WIB",
        ],
      },
      {
        id: "sunrise",
        nama: "Sunrise Ticket",
        kategori: "Tiket Masuk",
        harga: 50000,
        badge: "Weekend Only",
        foto: { folder: "sunriseticket", alt: "Ilustrasi paket Sunrise Ticket Bromo Hillside", width: 800, height: 597 },
        detail: [
          "Akses seluruh area (view deck 360°, hammock, wings kanan & kiri)",
          "Welcome drink & snack",
          "Akses masuk: 04.00–07.00 WIB",
          "Akses keluar: 04.00–17.00 WIB",
        ],
      },
      {
        id: "happy-coffee",
        nama: "Happy Coffee Ticket",
        kategori: "Tiket Masuk",
        harga: 70000,
        badge: "",
        foto: { folder: "coffee", alt: "Ilustrasi paket Happy Coffee Ticket Bromo Hillside", width: 800, height: 597 },
        detail: [
          "Akses seluruh area (view deck 360°, hammock, wings kanan & kiri)",
          "Welcome drink & snack",
          "Pilihan kopi",
          "07.00–17.00 WIB",
        ],
      },
      {
        id: "platinum",
        nama: "Platinum Ticket",
        kategori: "Tiket Masuk",
        harga: 130000,
        badge: "Reservation Only",
        foto: { folder: "platinum", alt: "Ilustrasi paket Platinum Ticket Bromo Hillside", width: 800, height: 597 },
        detail: [
          "Akses seluruh area (view deck 360°, hammock, wings kanan & kiri)",
          "Welcome drink & snack",
          "Makanan",
          "08.00–16.00 WIB",
        ],
      },
      {
        id: "coffee-break",
        nama: "Coffee Break Ticket",
        kategori: "Tiket Masuk",
        harga: 98000,
        badge: "",
        foto: { folder: "coffeebreak", alt: "Ilustrasi paket Coffee Break Ticket Bromo Hillside", width: 800, height: 597 },
        detail: [
          "Akses seluruh area (view deck 360°, hammock, wings kanan & kiri)",
          "Welcome drink & snack",
          "Pilihan kopi",
          "08.00–16.00 WIB",
        ],
      },
      {
        id: "silver",
        nama: "Silver Ticket",
        kategori: "Tiket Anak",
        harga: 25000,
        badge: "Kids Only",
        foto: { folder: "silver", alt: "Ilustrasi paket Silver Ticket Bromo Hillside", width: 800, height: 597 },
        detail: [
          "Akses seluruh area (view deck 360°, hammock, wings kanan & kiri)",
          "Usia 6–9 tahun",
          "07.00–17.00 WIB",
        ],
      },
    ],
  },

  paket: {
    title: "Katalog Produk Bromo Hillside",
    subtitle:
      "Kuliner, penginapan, trip, trekking, dan menu buffet — semua dalam satu tempat.",
    items: [
      {
        id: "kuliner-bbq",
        kategori: "Kuliner & BBQ",
        foto: { folder: "steamboat_bbq", alt: "Kuliner steamboat dan BBQ Bromo Hillside", width: 800, height: 447, pos: "50% 45%", posOpen: "50% 42%", widths: [480, 800, 1200, 1600, 2000] },
        items: [
          { nama: "Steamboat", hargaUtama: "Rp 550.000", ket: "Untuk 4 orang" },
          { nama: "BBQ Bromo Hillside", hargaUtama: "Rp 1.250.000", ket: "Untuk 6 orang" },
        ],
      },
      {
        id: "honeymoon-package",
        kategori: "Honeymoon Package",
        note: "Hanya tersedia di weekdays",
        foto: { folder: "honeymoon", alt: "Honeymoon package Bromo Hillside", width: 800, height: 447, pos: "50% 38%", posOpen: "50% 35%", widths: [480, 800, 1200, 1600, 2000] },
        items: [
          { nama: "Honeymoon Basic", hargaUtama: "Rp 4.500.000", ket: "Weekdays only" },
          { nama: "Honeymoon Complete", hargaUtama: "Rp 5.500.000", ket: "Weekdays only" },
        ],
      },
      {
        id: "private-trip",
        kategori: "Bromo Private Trip",
        note: "Harga per Jeep",
        foto: { folder: "trip-update", alt: "Bromo private trip jeep Bromo Hillside", width: 800, height: 447, pos: "50% 50%", posOpen: "50% 45%", widths: [480, 800, 1200, 1600, 2000] },
        items: [
          { nama: "Sunrise Trip", hargaUtama: "Rp 800.000", hargaSub: "/Jeep", ket: "Per jeep" },
          { nama: "Panoramic Trip", hargaUtama: "Rp 650.000", hargaSub: "/Jeep", ket: "Per jeep" },
        ],
      },
      {
        id: "trekking",
        kategori: "Bromo Trekking",
        note: "Harga per package",
        foto: { folder: "trekking", alt: "Bromo trekking Bromo Hillside", width: 800, height: 447, pos: "50% 45%", posOpen: "50% 40%", widths: [320, 480, 800, 1200, 1600, 2000, 2400] },
        items: [
          { nama: "Trekking Basic", hargaUtama: "Rp 1.500.000", hargaSub: "/Package", ket: "Per package" },
          { nama: "Trekking Complete", hargaUtama: "Rp 2.750.000", hargaSub: "/Package", ket: "Per package" },
        ],
      },
      {
        id: "village-package",
        kategori: "Bromo Hillside Village",
        note: "Weekday / Weekend",
        foto: { folder: "village", alt: "Bromo Hillside Village di Ngadas", width: 800, height: 447, pos: "50% 45%", posOpen: "50% 42%", widths: [480, 800, 1200, 1600, 2000] },
        items: [
          { nama: "Tipe Bromo", hargaUtama: "Rp 3.990.000", hargaSub: "Weekend Rp 4.490.000", ket: "Villa" },
          { nama: "Tipe Semeru", hargaUtama: "Rp 3.990.000", hargaSub: "Weekend Rp 4.490.000", ket: "Villa" },
          { nama: "Tipe Kawi", hargaUtama: "Rp 2.490.000", hargaSub: "Weekend Rp 2.990.000", ket: "Villa" },
          { nama: "Tipe Arjuno", hargaUtama: "Rp 2.490.000", hargaSub: "Weekend Rp 2.990.000", ket: "Villa" },
          { nama: "Tipe Hillside Suite", hargaUtama: "Rp 9.990.000", hargaSub: "Weekend Rp 9.990.000", ket: "Suite" },
          { nama: "Tipe Mahameru - G", hargaUtama: "Rp 2.490.000", hargaSub: "Weekend Rp 2.990.000", ket: "Villa" },
          { nama: "Tipe Mahameru - T", hargaUtama: "Rp 5.490.000", hargaSub: "Weekend Rp 5.990.000", ket: "Villa" },
          { nama: "Tipe Mahameru - M", hargaUtama: "Rp 4.490.000", hargaSub: "Weekend Rp 4.990.000", ket: "Villa" },
          { nama: "Tipe Watangan", hargaUtama: "Rp 2.990.000", hargaSub: "Weekend Rp 3.490.000", ket: "Villa" },
        ],
      },
      {
        id: "menu-buffet",
        kategori: "Menu Buffet",
        note: "Reservasi maks H-2 · 08.00–16.00 WIB · termasuk tiket masuk",
        foto: { folder: "menu-buffet", alt: "Menu buffet Bromo Hillside", width: 480, height: 679, pos: "50% 0%", posOpen: "50% 0%", widths: [320, 360, 480, 640, 720] },
        items: [
          { nama: "Paket Platinum", hargaUtama: "Rp 135.000", hargaSub: "Rp 130.000 (>25 org)", ket: "Min 10 org · single course · /orang" },
          { nama: "Savanna Hillside", hargaUtama: "Rp 165.000", ket: "Min 25 org · 2 main course · /orang" },
          { nama: "Harsa Widodaren", hargaUtama: "Rp 225.000", ket: "Min 25 org · 3 main course · /orang" },
        ],
      },
    ],
  },

  gallery: {
    title: "Galeri Bromo",
    subtitle:
      "Momen-momen indah yang menanti kamu di Bromo.",
    items: [
      { id: "g-sunrise", foto: { folder: "sunrise", alt: "Sunrise dan lautan awan di Bromo Hillside", width: 800, height: 447, widths: [480, 800, 1200] }, caption: "Sunrise & lautan awan" },
      { id: "g-trip", foto: { folder: "trip-update", alt: "Jeep wisata di savana Bromo Hillside", width: 800, height: 447, widths: [480, 800, 1200, 1600, 2000] }, caption: "Trip jeep & savana" },
      { id: "g-village", foto: { folder: "village", alt: "Suasana desa dan kawasan sekitar Bromo Hillside", width: 800, height: 447, widths: [480, 800, 1200, 1600, 2000] }, caption: "Kawasan Bromo Hillside" },
      { id: "g-deck", foto: { folder: "deck", alt: "Deck kayu Bromo Hillside dengan hammock", width: 800, height: 447, widths: [480, 800, 1200] }, caption: "View deck & hammock" },
      { id: "g-skybridge", foto: { folder: "skybridge", alt: "Sky Bridge 360° Bromo Hillside", width: 800, height: 447, widths: [480, 800, 1200, 1600, 2000] }, caption: "Sky Bridge 360°" },
      { id: "g-thumbnail", foto: { folder: "thumbnail", alt: "Spot foto favorit pengunjung Bromo Hillside", width: 800, height: 447, widths: [480, 800, 1200] }, caption: "Spot foto" },
      { id: "g-thumbnail1", foto: { folder: "thumbnail1", alt: "Area bersantai di Bromo Hillside", width: 800, height: 597, widths: [480, 800, 1200] }, caption: "Area bersantai" },
      { id: "g-bbq", foto: { folder: "bbq", alt: "Menu BBQ di Bromo Hillside", width: 800, height: 447, widths: [480, 800, 1200] }, caption: "BBQ Hillside" },
      { id: "g-suite", foto: { folder: "suite", alt: "Penginapan Suite Bromo Hillside", width: 800, height: 447, widths: [480, 800, 1200] }, caption: "Suite Hillside" },
      { id: "g-honeymoon", foto: { folder: "honeymoon", alt: "Paket honeymoon Bromo Hillside dengan view Bromo", width: 800, height: 447, widths: [480, 800, 1200, 1600, 2000] }, caption: "Honeymoon package" },
      { id: "g-steamboat", foto: { folder: "steamboat_bbq", alt: "Steamboat BBQ di Bromo Hillside", width: 800, height: 447, widths: [480, 800, 1200, 1600, 2000] }, caption: "Steamboat & BBQ" },
    ],
  },

  contact: {
    title: "Hubungi Kami",
    subtitle: "Temukan lokasi Bromo Hillside dan kanal reservasi kami.",
    items: [
      { id: "c-pin", icon: "pin", label: "Lokasi", value: "Dusun Jarak Ijo, Ngadas, Kec. Poncokusumo, Kab. Malang, Jawa Timur 65157 (dekat Simpang Jemplang)" },
      { id: "c-wa", icon: "wa", label: "WhatsApp", value: "08113038084", href: "https://wa.me/628113038084" },
      { id: "c-email", icon: "email", label: "Email", value: "bromohillside360@gmail.com", href: "mailto:bromohillside360@gmail.com" },
      { id: "c-ig", icon: "instagram", label: "Instagram", value: "@bromo.hillside", href: "https://www.instagram.com/bromo.hillside/" },
      { id: "c-cup", icon: "cup", label: "Jam Operasional", value: "Cafe: Weekday 07.00–17.00 · Weekend 04.00–17.00 WIB" },
      { id: "c-home", icon: "home", label: "Penginapan", value: "Penginapan (Suite): buka 24 jam" },
    ],
  },

  footer: {
    desc: "Paket wisata Bromo yang aman, nyaman, dan berkesan. Nikmati Sky Bridge 360°, kuliner, penginapan, dan trip bersama Bromo Hillside.",
    instagramUrl: "https://www.instagram.com/bromo.hillside/",
    email: "bromohillside360@gmail.com",
    waDisplay: "+62 811-3038-084",
    surveyUrl: REVIEW_URL,
    surveyText: "Survei Kepuasan Pelanggan",
    address: ["Dusun Jarak Ijo, Ngadas", "Kec. Poncokusumo, Kab. Malang", "Jawa Timur 65157"],
    meta: ["Dekat Simpang Jemplang", "2.400 MDPL · 7.9739° S / 112.9259° E"],
    copyright: "Bromo Hillside. Hak cipta dilindungi.",
  },
};

export default seedContent;