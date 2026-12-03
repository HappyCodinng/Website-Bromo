(function () {
  var results = [];
  var errors = [];

  function record(name, pass, detail) {
    results.push({ name: name, pass: !!pass, detail: detail == null ? "" : String(detail) });
  }

  function q(sel) { return document.querySelector(sel); }
  function qa(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function wait(ms) { return new Promise(function (resolve) { setTimeout(resolve, ms); }); }

  window.addEventListener("error", function (event) {
    var target = event.target;
    if (target && target !== window && (target.src || target.href)) {
      errors.push("resource: " + (target.currentSrc || target.src || target.href));
    } else {
      errors.push("error: " + (event.message || "unknown"));
    }
  }, true);

  window.addEventListener("unhandledrejection", function (event) {
    errors.push("rejection: " + String(event.reason));
  });

  var origError = console.error;
  console.error = function () {
    errors.push("console.error: " + Array.prototype.map.call(arguments, String).join(" "));
    origError.apply(console, arguments);
  };

  function flush(payload) {
    var pre = document.createElement("pre");
    pre.id = "testResults";
    pre.textContent = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    document.body.appendChild(pre);
  }

  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(async function () {
      try {
        var viewIds = ["beranda", "paket", "produk", "galeri", "kontak"];
        var expectedPrices = {
          "Diamond Ticket": "Rp 50.000",
          "Sunrise Ticket": "Rp 50.000",
          "Happy Coffee Ticket": "Rp 70.000",
          "Platinum Ticket": "Rp 130.000",
          "Coffee Break Ticket": "Rp 98.000",
          "Silver Ticket": "Rp 25.000"
        };

        record("lang=id", document.documentElement.lang === "id", document.documentElement.lang);
        record("judul halaman", document.title.indexOf("Bromo Hillside") === 0, document.title);
        record("5 view", qa(".view").length === 5, qa(".view").length);
        record("5 nav desktop", qa(".top-nav .nav-link").length === 5, qa(".top-nav .nav-link").length);
        record("5 tab mobile", qa(".tab-bar .tab-item").length === 5, qa(".tab-bar .tab-item").length);
        record("view Beranda aktif awal", q("#beranda") && q("#beranda").classList.contains("active"));
        record("semua data-target valid", qa("[data-target]").every(function (el) {
          return !!document.getElementById(el.dataset.target);
        }), qa("[data-target]").length);
        record("tidak ada form booking", !q("#bookingForm") && !q("#paketSelect"));
        record("tidak ada link kosong", qa('a[href="#"]').length === 0, qa('a[href="#"]').length);
        record("tidak ada ID duplikat", (function () {
          var ids = qa("[id]").map(function (el) { return el.id; });
          return new Set(ids).size === ids.length;
        })());

        for (var vi = 0; vi < viewIds.length; vi++) {
          switchTo(viewIds[vi]);
          await wait(30);
          record("view aktif: " + viewIds[vi],
            q(".view.active") && q(".view.active").id === viewIds[vi] &&
            qa(".view.active").length === 1,
            q(".view.active") ? q(".view.active").id : "none");
          record("header solid: " + viewIds[vi],
            viewIds[vi] === "beranda"
              ? !q("#siteHeader").classList.contains("solid")
              : q("#siteHeader").classList.contains("solid"),
            q("#siteHeader").className);
        }

        /* Hero slider */
        var slides = qa(".hero-slide");
        var heroDots = qa("#heroDots button");
        record("hero 5 slide", slides.length === 5, slides.length);
        record("hero 5 dot", heroDots.length === 5, heroDots.length);
        var heroIndex = slides.findIndex(function (s) { return s.classList.contains("active"); });
        q("#heroNext").click();
        await wait(40);
        var heroAfterNext = slides.findIndex(function (s) { return s.classList.contains("active"); });
        record("hero next berfungsi", heroAfterNext === (heroIndex + 1) % slides.length, heroIndex + " -> " + heroAfterNext);
        q("#heroPrev").click();
        await wait(40);
        record("hero prev berfungsi", slides.findIndex(function (s) { return s.classList.contains("active"); }) === heroIndex, "");

        /* Paket */
        switchTo("paket");
        await wait(40);
        var ticketCards = qa("#paketGrid .ticket-card");
        record("6 kartu paket", ticketCards.length === 6, ticketCards.length);
        var cardData = ticketCards.map(function (card) {
          return {
            title: (card.querySelector(".ticket-title h3") || {}).textContent || "",
            price: (card.querySelector(".ticket-price") || {}).textContent || "",
            hasPicture: !!card.querySelector("picture"),
            imgAlt: (card.querySelector("img") || {}).alt || "",
            imgW: (card.querySelector("img") || {}).getAttribute ? (card.querySelector("img") || {}).getAttribute("width") : null,
            imgH: (card.querySelector("img") || {}).getAttribute ? (card.querySelector("img") || {}).getAttribute("height") : null,
            lazy: (card.querySelector("img") || {}).getAttribute ? (card.querySelector("img") || {}).getAttribute("loading") : null,
            btn: !!card.querySelector("[data-pesan]")
          };
        });
        record("semua paket punya picture", cardData.every(function (d) { return d.hasPicture; }), "");
        record("semua paket punya alt", cardData.every(function (d) { return d.imgAlt.length > 0; }), "");
        record("semua paket punya dimensi", cardData.every(function (d) { return d.imgW && d.imgH; }), "");
        record("semua paket lazy", cardData.every(function (d) { return d.lazy === "lazy"; }), "");
        record("semua paket punya tombol", cardData.every(function (d) { return d.btn; }), "");
        record("harga paket sesuai", Object.keys(expectedPrices).every(function (name) {
          var found = cardData.find(function (d) { return d.title === name; });
          return found && found.price.indexOf(expectedPrices[name]) === 0;
        }), cardData.map(function (d) { return d.title + "=" + d.price; }).join(" | "));

        /* Produk */
        switchTo("produk");
        await wait(40);
        record("6 kategori produk", qa("#produkCatalog .cat-card").length === 6, qa("#produkCatalog .cat-card").length);
        record("20 item produk", qa("#produkCatalog .prod-item").length === 20, qa("#produkCatalog .prod-item").length);

        /* Galeri + lightbox */
        switchTo("galeri");
        await wait(40);
        var galleryItems = qa(".gallery-item");
        record("11 item galeri", galleryItems.length === 11, galleryItems.length);
        record("galeri punya picture", qa("#galleryGrid picture").length === 11, qa("#galleryGrid picture").length);
        record("galeri keyboard accessible", galleryItems.every(function (item) {
          return item.tabIndex === 0 && item.getAttribute("role") === "button";
        }), "");
        var lightbox = q("#lightbox");
        galleryItems[0].click();
        await wait(50);
        record("lightbox terbuka via klik", lightbox.classList.contains("open"), lightbox.className);
        record("lightbox terisi gambar", !!q("#lightboxImg").getAttribute("src"), q("#lightboxImg").getAttribute("src"));
        var beforeNext = q("#lightboxImg").getAttribute("src");
        q("#lightboxNext").click();
        await wait(30);
        record("lightbox next", q("#lightboxImg").getAttribute("src") !== beforeNext, "");
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
        await wait(30);
        record("lightbox Esc menutup", !lightbox.classList.contains("open"), lightbox.className);
        galleryItems[1].dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        await wait(30);
        record("lightbox Enter membuka", lightbox.classList.contains("open"), lightbox.className);
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));

        /* Testimoni */
        switchTo("beranda");
        await wait(40);
        record("6 dot testimoni", qa("#reviewDots .review-dot").length === 6, qa("#reviewDots .review-dot").length);
        var progressEl = q("[data-review-progress]");
        var progressRunning = false;
        for (var pi = 0; pi < 12; pi++) {
          if (progressEl.style.width && progressEl.style.width !== "0%") { progressRunning = true; break; }
          await wait(100);
        }
        record("progress testimoni berjalan", progressRunning, progressEl.style.width);
        var reviewName = q("[data-review-name]").textContent;
        q("#reviewNext").click();
        await wait(40);
        record("tombol next testimoni", q("[data-review-name]").textContent !== reviewName, reviewName + " -> " + q("[data-review-name]").textContent);
        q("#reviewCard").dispatchEvent(new MouseEvent("mouseleave", { bubbles: false }));
        q("#reviewNext").dispatchEvent(new FocusEvent("focusout", { bubbles: true, relatedTarget: null }));
        await wait(300);
        q("#reviewPrev").click();
        await wait(40);
        record("tombol prev testimoni", q("[data-review-name]").textContent === reviewName, q("[data-review-name]").textContent);

        /* Kontak */
        switchTo("kontak");
        await wait(40);
        record("kontak tanpa form", !q("#bookingForm"), "");
        record("map iframe ada", !!q(".map-wrap iframe"), "");
        record("tombol maps ada", !!q(".contact-map-btn"), "");
        record("tombol maps href", (q(".contact-map-btn") || {}).href && q(".contact-map-btn").href.indexOf("google.com/maps") !== -1, (q(".contact-map-btn") || {}).href);
        record("info kontak 3 baris", qa(".info-list li").length === 3, qa(".info-list li").length);

        /* Footer */
        record("tahun footer", q("#year") && q("#year").textContent === String(new Date().getFullYear()), q("#year") ? q("#year").textContent : "none");
        record("footer MDPL", document.body.textContent.indexOf("2.400 MDPL") !== -1, "");
        var assetRefs = qa("[src], [href]").map(function (el) {
          return el.getAttribute("src") || el.getAttribute("href") || "";
        }).filter(function (url) { return url.indexOf("?v=") !== -1; });
        record("cache-buster konsisten", assetRefs.length > 0 && assetRefs.every(function (url, _, arr) {
          return url.slice(url.indexOf("?v=")) === arr[0].slice(arr[0].indexOf("?v="));
        }), assetRefs.length + " ref");

        /* Overflow per viewport saat ini */
        record("tidak ada overflow horizontal", document.documentElement.scrollWidth <= window.innerWidth + 1,
          document.documentElement.scrollWidth + " / " + window.innerWidth);

        /* Visibilitas nav sesuai viewport */
        var topNavDisplay = getComputedStyle(q(".top-nav")).display;
        var tabBarDisplay = getComputedStyle(q(".tab-bar")).display;
        if (window.innerWidth <= 767) {
          record("mobile: tab bar tampil", tabBarDisplay !== "none", tabBarDisplay);
          record("mobile: top nav sembunyi", topNavDisplay === "none", topNavDisplay);
        } else {
          record("desktop: top nav tampil", topNavDisplay !== "none", topNavDisplay);
          record("desktop: tab bar sembunyi", tabBarDisplay === "none", tabBarDisplay);
        }

        /* Semua gambar lokal di tiap view dimuat */
        for (var vj = 0; vj < viewIds.length; vj++) {
          switchTo(viewIds[vj]);
          await wait(30);
          var imgs = qa("#" + viewIds[vj] + " img");
          imgs.forEach(function (img) { img.loading = "eager"; });
          await wait(900);
          var broken = imgs.filter(function (img) {
            var src = img.getAttribute("src") || "";
            if (!src.startsWith("assets/")) return false;
            return !(img.complete && img.naturalWidth > 0);
          });
          record("gambar termuat: " + viewIds[vj], broken.length === 0,
            broken.length ? broken.map(function (img) { return img.getAttribute("src"); }).join(", ") : imgs.length + " img");
        }

        var fallbackImgs = qa('img[src*="picsum.photos"]');
        record("tidak ada fallback picsum aktif", fallbackImgs.length === 0,
          fallbackImgs.length ? fallbackImgs.map(function (img) { return img.getAttribute("src"); }).join(", ") : "0");

        flush({ results: results, errors: errors, width: window.innerWidth });
      } catch (err) {
        results.push({ name: "FATAL", pass: false, detail: String(err && err.stack || err) });
        flush({ results: results, errors: errors, width: window.innerWidth });
      }
    }, 400);
  });
})();
