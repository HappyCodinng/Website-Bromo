/* ============================================================
   Bromo Hillside — app.js
   Init aplikasi: render paket, tab/view switching, link WhatsApp.
   ============================================================ */

/* ---------- Helper ---------- */
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function buildWaLink() {
  return "https://wa.me/" + WA_NUMBER;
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
            '<a class="btn btn-wa ticket-btn" href="https://app.arthfael.id/tourism/reservations" target="_blank" rel="noopener noreferrer">Pesan</a>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }).join("");

}

/* ---------- Render katalog produk (view Produk) ---------- */
function renderProduk() {
  const wrap = document.getElementById("produkCatalog");
  if (!wrap || typeof PRODUK === "undefined") return;

  function catPicture(foto, kategori) {
    if (!foto || !foto.folder) return "";
    const base = "assets/img/" + foto.folder + "/";
    const widths = foto.widths && foto.widths.length ? foto.widths : [480, 800, 1200];
    const sizes = "(max-width: 640px) calc(100vw - 64px), (max-width: 1023px) calc(50vw - 52px), 360px";
    const srcset = function (ext) {
      return widths.map(function (w) { return base + w + "." + ext + " " + w + "w"; }).join(", ");
    };
    const fallbackW = widths.indexOf(800) !== -1 ? 800 : widths[Math.min(2, widths.length - 1)];
    const pos = foto.pos || "50% 45%";
    const posOpen = foto.posOpen || pos;
    return (
      '<div class="cat-media" style="--cat-pos:' + posOpen + ';">' +
        '<picture>' +
          '<source type="image/avif" srcset="' + srcset("avif") + '" sizes="' + sizes + '" />' +
          '<source type="image/webp" srcset="' + srcset("webp") + '" sizes="' + sizes + '" />' +
          '<img src="' + base + fallbackW + '.jpg" srcset="' + srcset("jpg") + '" sizes="' + sizes + '"' +
            ' width="' + (foto.width || 800) + '" height="' + (foto.height || 447) + '"' +
            ' alt="' + (foto.alt || kategori) + '" loading="lazy" decoding="async" />' +
        '</picture>' +
      '</div>'
    );
  }

  const ctaLabels = {
    "Kuliner & BBQ": "Reservasi",
    "Honeymoon Package": "Cek ketersediaan",
    "Bromo Private Trip": "Cek ketersediaan",
    "Bromo Trekking": "Cek ketersediaan",
    "Bromo Hillside Village": "Cek ketersediaan",
    "Menu Buffet": "Reservasi"
  };

  wrap.innerHTML = PRODUK.map(function (cat) {
    const note = cat.note
      ? '<p class="cat-note">' + cat.note + "</p>"
      : "";
    const media = catPicture(cat.foto, cat.kategori);
    const ctaLabel = ctaLabels[cat.kategori] || "";
    const items = cat.items
      .map(function (it) {
        const sub = it.hargaSub
          ? '<span class="prod-sub">' + it.hargaSub + "</span>"
          : "";
        const ket = it.ket
          ? '<p class="prod-ket">' + it.ket + "</p>"
          : "";
        const cta = ctaLabel
          ? '<a class="btn btn-wa prod-cta" href="' + buildWaLink() + '" target="_blank" rel="noopener noreferrer">' + ctaLabel + '</a>'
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
              cta +
            "</div>" +
          "</li>"
        );
      })
      .join("");

    return (
      '<section class="cat-card" data-category="' + cat.kategori + '" aria-label="' + cat.kategori + '">' +
        media +
        '<div class="cat-body">' +
          '<div class="cat-head">' +
            "<h3>" + cat.kategori + "</h3>" +
            note +
          "</div>" +
          '<ul class="prod-list">' + items + "</ul>" +
        "</div>" +
      "</section>"
    );
  }).join("");

}

/* ---------- Filter katalog produk ---------- */
function initProdukFilter() {
  const buttons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn[data-filter]'));
  const catalog = document.getElementById('produkCatalog');
  const cards = function () { return Array.prototype.slice.call(document.querySelectorAll('#produkCatalog .cat-card[data-category]')); };
  if (!buttons.length) return;

  function apply(filter) {
    const isFiltered = filter !== 'all';
    if (catalog) catalog.classList.toggle('is-filtered', isFiltered);
    buttons.forEach(function (btn) {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    cards().forEach(function (card) {
      const match = !isFiltered || card.dataset.category === filter;
      card.hidden = !match;
    });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      apply(btn.dataset.filter || 'all');
    });
  });
}

/* ---------- CTA Detail kartu pengalaman ---------- */
function initExpCardCtas() {
  document.querySelectorAll('[data-go-produk]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      const filter = el.getAttribute('data-go-produk') || '';
      switchTo('produk');
      const btn = Array.prototype.slice.call(document.querySelectorAll('.filter-btn[data-filter]')).find(function (b) {
        return b.dataset.filter === filter;
      });
      if (btn) btn.click();
    });
  });
}

/* ---------- Pasang link WhatsApp statis ---------- */
function setupWaLinks() {
  const waLink = buildWaLink();
  ["headerCta", "footerWa", "footerWaIcon"].forEach(function (id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.href = waLink;
    el.target = "_blank";
    el.rel = "noopener";
  });
}

/* ---------- Accordion pengalaman (atas testimoni) ---------- */
function initExpAccordion() {
  const cards = Array.prototype.slice.call(document.querySelectorAll('.exp-card'));
  if (!cards.length) return;

  function syncCardSizes(card, expanded) {
    const nextSizes = expanded ? card.dataset.sizesExpanded : card.dataset.sizesCollapsed;
    if (!nextSizes) return;
    card.querySelectorAll('source[sizes], img[sizes]').forEach(function (el) {
      if (el.getAttribute('sizes') !== nextSizes) {
        el.setAttribute('sizes', nextSizes);
      }
    });
  }

  function expand(target) {
    cards.forEach(function (card) {
      const isActive = card === target;
      card.classList.toggle('is-expanded', isActive);
      card.setAttribute('aria-expanded', String(isActive));
      // Penting: saat kartu melebar, sizes harus ikut membesar agar browser memilih file resolusi yang cukup (mencegah blur/upscale).
      syncCardSizes(card, isActive);
    });
  }

  // Default: kartu paling kiri (pertama) terbuka
  expand(cards[0]);

  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      expand(card);
    });

    // Expanding accordion saat hover (pointer mouse/pen). Touch diabaikan agar tap tetap natural.
    card.addEventListener('pointerenter', function (event) {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      expand(card);
    });

    // Akses keyboard: fokus juga membuka kartu
    card.addEventListener('focus', function () {
      expand(card);
    });

    card.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      const current = cards.indexOf(card);
      if (current < 0) return;
      event.preventDefault();
      const dir = (event.key === 'ArrowRight' || event.key === 'ArrowDown') ? 1 : -1;
      const next = cards[(current + dir + cards.length) % cards.length];
      next.focus();
      expand(next);
    });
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

/* ---------- Loading screen ---------- */
function initPageLoader() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;
  const hide = function () {
    if (loader.classList.contains('is-hidden')) return;
    loader.classList.add('is-hidden');
    setTimeout(function () { if (loader.parentNode) loader.remove(); }, 500);
  };
  if (document.readyState === 'complete') {
    hide();
  } else {
    window.addEventListener('load', hide, { once: true });
  }
  // fallback agar tidak nyangkut
  setTimeout(hide, 4000);
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", function () {
  initPageLoader();
  // Semua elemen dengan data-target -> switch view
  document.querySelectorAll("[data-target]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchTo(btn.dataset.target);
    });
  });

  renderPaket();
  renderProduk();
  initProdukFilter();
  initExpCardCtas();
  setupWaLinks();
  initHeroSlider();
  initExpAccordion();
  initTestimoni();
  updateHeaderState();

  window.addEventListener("scroll", updateHeaderState, { passive: true });

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
