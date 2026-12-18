/* Data hotspot tur 360 — DITULIS oleh editor.html (tombol "Ekspor hotspots.js").
   Kunci = id scene, nilai = daftar hotspot {type, label, yaw, pitch, target?, text?, icon?, size?}. */
window.HOTSPOTS = {
  "halaman": [
    {
      "type": "nav",
      "label": "Parkir Umum",
      "yaw": -111.7,
      "pitch": -19.5,
      "target": "parkiran",
      "icon": "assets/icon/ikon-panah-maju-lantai-panjang.webp",
      "size": 140
    },
    {
      "type": "info",
      "label": "Villa 2",
      "yaw": -96.2,
      "pitch": -0.6,
      "icon": "assets/icon/ikon-villa.webp",
      "size": 100
    },
    {
      "type": "nav",
      "label": "Masuk kedalam",
      "yaw": -3.3,
      "pitch": -21.5,
      "target": "r-keluarga",
      "icon": "assets/icon/ikon-panah-maju-lantai-panjang.webp",
      "size": 128
    }
  ],
  "parkiran": [
    {
      "type": "nav",
      "label": "arah Keluar",
      "yaw": -160.8,
      "pitch": -24.8,
      "target": "halaman",
      "icon": "assets/icon/ikon-panah-maju-lantai-panjang.webp",
      "size": 100
    },
    {
      "type": "info",
      "label": "Parkiran",
      "yaw": 15.8,
      "pitch": -10.7,
      "icon": "assets/icon/ikon-parkir.webp",
      "size": 122
    }
  ],
  "r-keluarga": [
    {
      "type": "nav",
      "label": "Halaman",
      "yaw": -55.7,
      "pitch": -22,
      "target": "halaman",
      "icon": "assets/icon/ikon-panah-maju-lantai-panjang.webp",
      "size": 110
    }
  ]
};

/* id scene -> nama file panorama (dipakai main.js untuk mencocokkan scene) */
window.HOTSPOT_FILES = {
  "parkiran": "Villa Parkiran-8192.webp",
  "halaman": "VIlla Halaman-8192.webp",
  "kamar-mandi": "Villa Kamar mandi -8192.webp",
  "lemari": "Villa Lemari pakaian-8192.webp",
  "r-keluarga": "Villa R keluarga-8192.webp",
  "ruang-belakang": "Villa ruangan belakang-8192.webp"
};

/* id scene -> nama ruangan (dipakai editor.html) */
window.HOTSPOT_TITLES = {
  "parkiran": "Parkiran",
  "halaman": "Halaman",
  "kamar-mandi": "Kamar mandi",
  "lemari": "Lemari pakaian",
  "r-keluarga": "Ruang keluarga",
  "ruang-belakang": "Ruangan belakang"
};

/* lokasi -> {title, dir, rooms:[id scene]} (dipakai editor.html) */
window.HOTSPOT_LOCATIONS = {
  "villa": {
    "title": "Villa Bromo Hillside",
    "dir": "assets/360/",
    "rooms": [
      "parkiran",
      "halaman",
      "kamar-mandi",
      "lemari",
      "r-keluarga",
      "ruang-belakang"
    ]
  }
};
