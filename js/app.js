/* ============================================================
   Bromo Hillside — app.js
   Init aplikasi: render paket, tab/view switching, link WhatsApp.
   ============================================================ */

/* ---------- Helper ---------- */
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function buildWaLink(message) {
  return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
}

/* ---------- View / tab switching ---------- */
function switchTo(id) {
  const target = document.getElementById(id);
  if (!target) return;

  document.querySelectorAll(".view").forEach(function (v) {
    v.classList.toggle("active", v.id === id);
  });

  document.querySelectorAll(".nav-link").forEach(function (b) {
    b.classList.toggle("active", b.dataset.target === id);
  });
  document.querySelectorAll(".tab-item").forEach(function (b) {
    b.classList.toggle("active", b.dataset.target === id);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
  updateHeaderState();
}

/* ---------- Header: transparan di atas hero, solid saat scroll / view lain ---------- */
function updateHeaderState() {
  const header = document.getElementById("siteHeader");
  if (!header) return;
  const activeView = document.querySelector(".view.active");
  const onHome = activeView && activeView.id === "beranda";
  const scrolled = window.scrollY > 40;
  header.classList.toggle("solid", !onHome || scrolled);
}

/* ---------- Hero slider ---------- */
function initHeroSlider() {
  const slider = document.getElementById("heroSlider");
  if (!slider) return;

  const slides = Array.prototype.slice.call(slider.querySelectorAll(".hero-slide"));
  if (slides.length === 0) return;

  const dotsWrap = document.getElementById("heroDots");
  const prevBtn = document.getElementById("heroPrev");
  const nextBtn = document.getElementById("heroNext");
  let index = 0;
  let timer = null;

  // Buat dots
  if (dotsWrap) {
    slides.forEach(function (_, i) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "Ke slide " + (i + 1));
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", function () {
        goTo(i);
        restart();
      });
      dotsWrap.appendChild(dot);
    });
  }
  const dots = dotsWrap ? Array.prototype.slice.call(dotsWrap.children) : [];

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach(function (s, si) {
      s.classList.toggle("active", si === index);
    });
    dots.forEach(function (d, di) {
      d.classList.toggle("active", di === index);
    });
  }
  function next() { goTo(index + 1); }
  function prev() { goTo(index - 1); }
  function start() { stop(); timer = setInterval(next, 6000); }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function restart() { if (!reduce) start(); }

  if (nextBtn) nextBtn.addEventListener("click", function () { next(); restart(); });
  if (prevBtn) prevBtn.addEventListener("click", function () { prev(); restart(); });

  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", restart);

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else restart();
  });

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) start();
}

/* Foto sampul kartu tiket: AVIF → WebP → JPG + fallback picsum */
function ticketCover(p) {
  if (!p.foto) return "";

  const base = "assets/img/" + p.foto.folder + "/";
  const sizes = "(max-width: 860px) calc(100vw - 40px), 347px";
  const srcset = function (ext) {
    return [480, 800, 1200]
      .map(function (w) {
        return base + w + "." + ext + " " + w + "w";
      })
      .join(", ");
  };

  return (
    '<picture class="ticket-cover ticket-cover--' + p.id + '">' +
      '<source type="image/avif" srcset="' + srcset("avif") + '" sizes="' + sizes + '" />' +
      '<source type="image/webp" srcset="' + srcset("webp") + '" sizes="' + sizes + '" />' +
      '<img src="' + base + '800.jpg" srcset="' + srcset("jpg") + '" sizes="' + sizes + '"' +
        ' width="' + (p.foto.width || 800) + '" height="' + (p.foto.height || 447) + '"' +
        ' alt="' + p.foto.alt + '" loading="lazy" decoding="async"' +
        ' onerror="this.onerror=null;this.src=\'https://picsum.photos/seed/hillside-ticket-' + p.id + '/600/360\';"' +
      " />" +
    "</picture>"
  );
}

/* ---------- Render kartu tiket masuk (gaya poster) ---------- */
function renderPaket() {
  const grid = document.getElementById("paketGrid");
  if (!grid) return;

  grid.innerHTML = PAKET.map(function (p) {
    const badge = p.badge
      ? '<span class="ticket-badge">' + p.badge + "</span>"
      : "";
    const detail = (p.detail || [])
      .map(function (d) {
        return "<li>" + d + "</li>";
      })
      .join("");

    return (
      '<article class="ticket-card">' +
        ticketCover(p) +
        '<div class="ticket-body">' +
          '<div class="ticket-head">' +
            '<div class="ticket-title">' +
              "<h3>" + p.nama + "</h3>" +
              '<span class="ticket-sub">' + p.kategori + "</span>" +
            "</div>" +
            badge +
          "</div>" +
          '<ul class="ticket-detail">' + detail + "</ul>" +
          '<div class="ticket-foot">' +
            '<span class="ticket-price">' + formatRupiah(p.harga) + '<small>/Pax</small></span>' +
            '<button type="button" class="btn btn-wa ticket-btn" data-pesan="' + p.id + '">Pesan</button>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }).join("");

  grid.querySelectorAll("[data-pesan]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const p = PAKET.find(function (x) {
        return x.id === btn.dataset.pesan;
      });
      if (!p) return;
      const msg =
        "Halo " + BRAND + ", saya mau pesan *" + p.nama + "* (" + formatRupiah(p.harga) + "/pax). Bisa info lebih lanjut?";
      window.open(buildWaLink(msg), "_blank");
    });
  });
}

/* ---------- Render katalog produk (view Produk) ---------- */
function renderProduk() {
  const wrap = document.getElementById("produkCatalog");
  if (!wrap || typeof PRODUK === "undefined") return;

  wrap.innerHTML = PRODUK.map(function (cat) {
    const note = cat.note
      ? '<p class="cat-note">' + cat.note + "</p>"
      : "";
    const items = cat.items
      .map(function (it) {
        const sub = it.hargaSub
          ? '<span class="prod-sub">' + it.hargaSub + "</span>"
          : "";
        const ket = it.ket
          ? '<p class="prod-ket">' + it.ket + "</p>"
          : "";
        return (
          '<li class="prod-item">' +
            '<div class="prod-main">' +
              '<h4 class="prod-name">' + it.nama + "</h4>" +
              ket +
            "</div>" +
            '<div class="prod-price">' +
              '<span class="prod-amount">' + it.hargaUtama + "</span>" +
              sub +
            "</div>" +
          "</li>"
        );
      })
      .join("");

    return (
      '<section class="cat-card" aria-label="' + cat.kategori + '">' +
        '<div class="cat-head">' +
          "<h3>" + cat.kategori + "</h3>" +
          note +
        "</div>" +
        '<ul class="prod-list">' + items + "</ul>" +
      "</section>"
    );
  }).join("");
}

/* ---------- Pasang link WhatsApp statis ---------- */
function setupWaLinks() {
  const greetLink = buildWaLink(WA_GREETING);
  ["headerCta", "footerWa", "footerWaIcon"].forEach(function (id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.href = greetLink;
    el.target = "_blank";
    el.rel = "noopener";
  });
}

/* ---------- Testimoni: 6 ulasan Google Maps ---------- */
function initTestimoni() {
  try {
    const card = document.getElementById("reviewCard");
    const dotsWrap = document.getElementById("reviewDots");
    const prevBtn = document.getElementById("reviewPrev");
    const nextBtn = document.getElementById("reviewNext");
    const reviews = typeof ULASAN_GOOGLE !== "undefined" && Array.isArray(ULASAN_GOOGLE)
      ? ULASAN_GOOGLE
      : [];

    if (!card || dotsWrap === null || reviews.length === 0) return;

    const avatarEl = card.querySelector("[data-review-avatar]");
    const nameEl = card.querySelector("[data-review-name]");
    const starsEl = card.querySelector("[data-review-stars]");
    const timeEl = card.querySelector("[data-review-time]");
    const quoteEl = card.querySelector("[data-review-quote]");
    const progressEl = card.querySelector("[data-review-progress]");
    if (!avatarEl || !nameEl || !starsEl || !timeEl || !quoteEl || !progressEl) return;

    /* Garis bawah kartu = durasi tayang untuk SATU ulasan, lalu lanjut otomatis. */
    const DURASI_PER_ULASAN_MS = 6000;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let index = 0;
    let frameId = null;
    let startedAt = 0;
    let elapsed = 0;
    let hovered = false;
    let focused = false;

    reviews.forEach(function (review, i) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "review-dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("aria-label", "Lihat ulasan " + (i + 1) + " dari " + reviews.length + " — " + (review.nama ?? ""));
      dot.setAttribute("aria-current", i === 0 ? "true" : "false");
      dot.addEventListener("click", function () {
        goTo(i);
      });
      dotsWrap.appendChild(dot);
    });

    const dots = Array.prototype.slice.call(dotsWrap.querySelectorAll(".review-dot"));

    function stopTimer() {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      }
    }

    function startTimer() {
      stopTimer();
      if (reduceMotion || document.hidden || hovered || focused) return;
      startedAt = performance.now() - elapsed;
      frameId = requestAnimationFrame(tick);
    }

    function tick(now) {
      if (frameId === null) return;
      elapsed = Math.max(0, now - startedAt);
      const ratio = Math.min(elapsed / DURASI_PER_ULASAN_MS, 1);
      progressEl.style.width = (ratio * 100).toFixed(2) + "%";
      if (ratio >= 1) {
        goTo(index + 1);
        return;
      }
      frameId = requestAnimationFrame(tick);
    }

    function syncTimer() {
      if (reduceMotion || document.hidden || hovered || focused) {
        stopTimer();
        return;
      }
      startTimer();
    }

    function resetTimer() {
      elapsed = 0;
      startedAt = 0;
      progressEl.style.width = "0%";
      syncTimer();
    }

    /** @param {number} i */
    function goTo(i) {
      index = (i + reviews.length) % reviews.length;
      render();
      resetTimer();
    }

    function render() {
      const review = reviews[index] ?? null;
      if (review === null) return;

      const rating = Math.max(0, Math.min(5, Number(review.rating) || 0));
      avatarEl.textContent = review.inisial ?? "";
      nameEl.textContent = review.nama ?? "";
      timeEl.textContent = review.waktu ?? "";
      starsEl.textContent = "★".repeat(rating);
      starsEl.setAttribute("aria-label", rating + " Bintang");
      quoteEl.textContent = review.pesan ?? "";
      card.setAttribute("aria-label", "Ulasan " + (review.nama ?? "") + ", " + (review.waktu ?? ""));

      dots.forEach(function (dot, di) {
        dot.classList.toggle("is-active", di === index);
        dot.setAttribute("aria-current", di === index ? "true" : "false");
      });
    }

    if (prevBtn !== null) prevBtn.addEventListener("click", function () { goTo(index - 1); });
    if (nextBtn !== null) nextBtn.addEventListener("click", function () { goTo(index + 1); });

    card.addEventListener("mouseenter", function () { hovered = true; syncTimer(); });
    card.addEventListener("mouseleave", function () { hovered = false; syncTimer(); });
    card.addEventListener("focusin", function () { focused = true; syncTimer(); });
    card.addEventListener("focusout", function (event) {
      if (!card.contains(event.relatedTarget ?? null)) {
        focused = false;
        syncTimer();
      }
    });
    document.addEventListener("visibilitychange", syncTimer);

    render();
    resetTimer();
  } catch (err) {
    console.error("initTestimoni gagal:", err);
  }
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", function () {
  // Semua elemen dengan data-target -> switch view
  document.querySelectorAll("[data-target]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchTo(btn.dataset.target);
    });
  });

  renderPaket();
  renderProduk();
  setupWaLinks();
  initHeroSlider();
  initTestimoni();
  updateHeaderState();

  window.addEventListener("scroll", updateHeaderState, { passive: true });

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
