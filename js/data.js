/* ============================================================
   Bromo Hillside — data.js
   Data produk (tiket cafe, penginapan, aktivitas) + WhatsApp.
   >>> GANTI nomor WhatsApp & data paket di sini saja. <<<
   Sumber: artikel Inspire Travel (13 Sep 2025) & bio IG @bromo.hillside
   ============================================================ */

/* Nomor WhatsApp format internasional TANPA + dan tanpa spasi.
   Reservasi Adm 1: 0811 3038 084  ->  "628113038084"
   (Admin lain: 0811 3617 700, 0811 3617 003) */
const WA_NUMBER = "628113038084";

/* Nama brand */
const BRAND = "Bromo Hillside";

/* Pesan pembuka default */
const WA_GREETING = `Halo ${BRAND}, saya mau tanya-tanya paket & reservasi.`;

/* Data tiket masuk cafe Bromo Hillside (sesuai poster "Harga Tiket Masuk").
   - id       : unik, dipakai untuk pesan WhatsApp
   - kategori : subjudul kecil di kartu
   - badge    : label khusus (opsional)
   - foto     : folder turunan di assets/img, alt, dan dimensi intrinsic 800w
   - detail   : daftar poin fasilitas/akses/jam */
const PAKET = [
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
];

/* ============================================================
   KATALOG PRODUK (dari Katalog WhatsApp Bromo Hillside)
   Setiap kategori: { kategori, note?, items[] }
   item: { nama, hargaUtama, hargaSub?, ket? }
   ============================================================ */
const PRODUK = [
  {
    kategori: "Kuliner & BBQ",
    foto: { folder: "steamboat_bbq", alt: "Kuliner steamboat dan BBQ Bromo Hillside", width: 800, height: 447, pos: "50% 45%", posOpen: "50% 42%", widths: [480, 800, 1200, 1600, 2000] },
    items: [
      { nama: "Steamboat", hargaUtama: "Rp 550.000", ket: "Untuk 4 orang" },
      { nama: "BBQ Bromo Hillside", hargaUtama: "Rp 1.250.000", ket: "Untuk 6 orang" },
    ],
  },
  {
    kategori: "Honeymoon Package",
    note: "Hanya tersedia di weekdays",
    foto: { folder: "honeymoon", alt: "Honeymoon package Bromo Hillside", width: 800, height: 447, pos: "50% 38%", posOpen: "50% 35%", widths: [480, 800, 1200, 1600, 2000] },
    items: [
      { nama: "Honeymoon Basic", hargaUtama: "Rp 4.500.000", ket: "Weekdays only" },
      { nama: "Honeymoon Complete", hargaUtama: "Rp 5.500.000", ket: "Weekdays only" },
    ],
  },
  {
    kategori: "Bromo Private Trip",
    note: "Harga per Jeep",
    foto: { folder: "trip-update", alt: "Bromo private trip jeep Bromo Hillside", width: 800, height: 447, pos: "50% 50%", posOpen: "50% 45%", widths: [480, 800, 1200, 1600, 2000] },
    items: [
      { nama: "Sunrise Trip", hargaUtama: "Rp 800.000", hargaSub: "/Jeep", ket: "Per jeep" },
      { nama: "Panoramic Trip", hargaUtama: "Rp 650.000", hargaSub: "/Jeep", ket: "Per jeep" },
    ],
  },
  {
    kategori: "Bromo Trekking",
    note: "Harga per package",
    foto: { folder: "trekking", alt: "Bromo trekking Bromo Hillside", width: 800, height: 447, pos: "50% 45%", posOpen: "50% 40%", widths: [320, 480, 800, 1200, 1600, 2000, 2400] },
    items: [
      { nama: "Trekking Basic", hargaUtama: "Rp 1.500.000", hargaSub: "/Package", ket: "Per package" },
      { nama: "Trekking Complete", hargaUtama: "Rp 2.750.000", hargaSub: "/Package", ket: "Per package" },
    ],
  },
  {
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
    kategori: "Menu Buffet",
    note: "Reservasi maks H-2 · 08.00–16.00 WIB · termasuk tiket masuk",
    foto: { folder: "menu-buffet", alt: "Menu buffet Bromo Hillside", width: 480, height: 679, pos: "50% 0%", posOpen: "50% 0%", widths: [320, 360, 480, 640, 720] },
    items: [
      { nama: "Paket Platinum", hargaUtama: "Rp 135.000", hargaSub: "Rp 130.000 (>25 org)", ket: "Min 10 org · single course · /orang" },
      { nama: "Savanna Hillside", hargaUtama: "Rp 165.000", ket: "Min 25 org · 2 main course · /orang" },
      { nama: "Harsa Widodaren", hargaUtama: "Rp 225.000", ket: "Min 25 org · 3 main course · /orang" },
    ],
  },
];

/**
 * Ulasan Google Maps pengunjung Bromo Hillside.
 * @typedef {{ inisial: string, nama: string, waktu: string, rating: number, pesan: string }} UlasanGoogle
 * @type {UlasanGoogle[]}
 */
const ULASAN_GOOGLE = [
  {
    inisial: "VS",
    nama: "Viqri Satria",
    waktu: "Nov 2026",
    rating: 5,
    pesan: `Nginep di sini bikin liburan ke Bromo jauh lebih praktis karena nggak perlu capek-capek berangkat subuh dari bawah. Bangun tidur tinggal buka pintu langsung disambut udara dingin dan view pegunungan yang luas banget. Urusan perut juga terjamin banget karena selama nginep makanan sudah full disediakan, mulai dari welcoming snack pas datang, makan malam, sampai sarapan paginya. Semuanya enak dan memuaskan, pas banget buat menghangatkan badan di tengah hawa dingin Bromo. Malamnya suasananya tenang buat istirahat, terus paginya bisa santai foto-foto di balkon kamar sebelum kabut turun. Kamarnya bersih, pelayanannya ramah, dan fasilitasnya terawat—cocok banget buat staycation bareng pasangan atau keluarga.`,
  },
  {
    inisial: "RA",
    nama: "Ria Adyani",
    waktu: "Okt 2026",
    rating: 5,
    pesan: `Berkunjung di hari minggu siang. Suasana tidak terlalu ramai. Sebelum masuk beli tiket dan mendapat welcome drink (teh dan sirup timun) dan kentang goreng. Pemandangan dari atas Bromo Hillside sangat istimewa, langsung dihadapkan pada Bukit Widodaren dengan lekukan yang eksotis. Sayangnya saat itu sedang berkabut, jadi pemandangannya tertutup kabut. Ada jasa foto. Pilih foto, baru bayar. Ada mushalla kecil. Ada cafe, ada fasilitas utk pertemuan, ada rooftop bisa digunakan utk aktifitas outdoor.`,
  },
  {
    inisial: "JV",
    nama: "Julian Van Kusty",
    waktu: "Jul 2026",
    rating: 5,
    pesan: `Baru pertama kali kesini naik mobil pribadi sama keluarga. Ada 3 lantai, lalu harus bayar HTM 50K tapi sudah dapat Kentang Goreng & Teh. Tempatnya bagus, seating area banyak, view-nya juga bagus. Kalo mau sepi better dateng pagi dan weekday kaya aku`,
  },
  {
    inisial: "SR",
    nama: "Synthia Rahma",
    waktu: "Okt 2026",
    rating: 5,
    pesan: `Ngopi with view banget sih ini , diperjalanan menuju kesana udah disuguhin pemandangan yg bagus pas udah sampai tambah lebih bagus lagi viewnya 😍😍 klau pun diajak kesini lagi gak bakalan kapok sih ...`,
  },
  {
    inisial: "DA",
    nama: "dyah ang",
    waktu: "Jun 2026",
    rating: 5,
    pesan: `was visiting two week a go. such a great experience! masuk dr arah tumpang, malang. jalan menanjak tp masih aman. bbrp ruas jalur sempit hanya cukup 1 mobil. sampai d lokasi sekitar 1 jam dr malang. tempatnya bagus banget, banyak bunga d sekitar lokasi bikin mata segar berbinar. masuk bayar tiket dulu, ada bbrp macam paket mulai dari 50rb: free french fries atau potato wedges dn minuman wadah cup kertas kecil tp free flow. panorama bromo luar biasa exciting! view darimanapun bagus. udara kadang dingin berkabut, kadang sedikit hangat. tersedia tempat duduk indoor yg nyaman dn resto yg menyediakan bbrp menu makanan berat, pizza, dn camilan. Pengen kesini lagi lain kali!`,
  },
  {
    inisial: "FS",
    nama: "fajar surya herlambang",
    waktu: "Agt 2026",
    rating: 5,
    pesan: `Udah bbr kali lewati tp baru kemarin tam mampiri. Beli tiket sdh termasuk welcome drink + kudapan tp pilih yg mahalan sebab ada paket kopi pilihan. Gak rugi beli tiket. Halan-halan semua lokasi bromo hillside dengan pemandangan keren. Pokoknya keren. Duduk di resto: Makanannya enak harga oke deh. Gak nyangka...senang aja. Jangan kelamaan duduk habis makan krn kasihan yg antre. Ada hadiah motor. Gmn cara undinya ya? Semoga saya yg dapat haha`,
  },
];
