/* ============================================================
   Bromo Hillside — booking.js
   Validasi form booking + susun pesan WhatsApp.
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("bookingForm");
  if (!form) return;

  const fields = {
    nama: document.getElementById("nama"),
    jumlah: document.getElementById("jumlah"),
    tanggal: document.getElementById("tanggal"),
    paket: document.getElementById("paketSelect"),
    catatan: document.getElementById("catatan"),
  };

  function setError(name, message) {
    const input = fields[name];
    if (!input) return;
    const field = input.closest(".field");
    const msgEl = form.querySelector('.error-msg[data-for="' + name + '"]');
    if (message) {
      field.classList.add("invalid");
      if (msgEl) msgEl.textContent = message;
    } else {
      field.classList.remove("invalid");
      if (msgEl) msgEl.textContent = "";
    }
  }

  function validate() {
    let ok = true;

    if (!fields.nama.value.trim()) {
      setError("nama", "Nama wajib diisi.");
      ok = false;
    } else {
      setError("nama", "");
    }

    const jumlah = parseInt(fields.jumlah.value, 10);
    if (!fields.jumlah.value || isNaN(jumlah) || jumlah < 1) {
      setError("jumlah", "Jumlah orang minimal 1.");
      ok = false;
    } else {
      setError("jumlah", "");
    }

    if (!fields.tanggal.value) {
      setError("tanggal", "Tanggal berangkat wajib dipilih.");
      ok = false;
    } else {
      setError("tanggal", "");
    }

    if (!fields.paket.value) {
      setError("paket", "Silakan pilih paket.");
      ok = false;
    } else {
      setError("paket", "");
    }

    return ok;
  }

  function formatTanggal(value) {
    if (!value) return "-";
    const d = new Date(value + "T00:00:00");
    if (isNaN(d.getTime())) return value;
    return d.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  // Hapus error saat user memperbaiki input
  Object.keys(fields).forEach(function (name) {
    const input = fields[name];
    if (!input) return;
    input.addEventListener("input", function () {
      if (input.closest(".field").classList.contains("invalid")) {
        setError(name, "");
      }
    });
    input.addEventListener("change", function () {
      if (input.closest(".field").classList.contains("invalid")) {
        setError(name, "");
      }
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!validate()) {
      // Fokus ke field invalid pertama
      const firstInvalid = form.querySelector(".field.invalid input, .field.invalid select");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const paketTerpilih = PAKET.find(function (p) {
      return p.id === fields.paket.value;
    });
    const namaPaket = paketTerpilih ? paketTerpilih.nama : fields.paket.value;

    let msg =
      "Halo " + BRAND + ", saya ingin memesan paket wisata Bromo.\n\n" +
      "Nama: " + fields.nama.value.trim() + "\n" +
      "Jumlah orang: " + fields.jumlah.value + "\n" +
      "Tanggal berangkat: " + formatTanggal(fields.tanggal.value) + "\n" +
      "Paket: " + namaPaket;

    if (fields.catatan.value.trim()) {
      msg += "\nCatatan: " + fields.catatan.value.trim();
    }
    msg += "\n\nMohon info selanjutnya. Terima kasih.";

    window.open(buildWaLink(msg), "_blank");
    form.reset();
  });
});
