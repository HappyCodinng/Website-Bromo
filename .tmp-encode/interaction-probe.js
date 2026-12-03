(function () {
  var results = [];
  function record(name, pass, detail) {
    results.push({ name: name, pass: !!pass, detail: detail == null ? "" : String(detail) });
  }
  function q(sel) { return document.querySelector(sel); }
  function qa(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function flush(payload) {
    var pre = document.createElement("pre");
    pre.id = "interactionResults";
    pre.textContent = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    document.body.appendChild(pre);
  }

  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(async function () {
      try {
        var width = window.innerWidth;

        /* --- Nav via UI --- */
        var navs = width <= 767 ? qa(".tab-item") : qa(".top-nav .nav-link");
        for (var i = 0; i < navs.length; i++) {
          navs[i].click();
          await wait(80);
          record("navigasi UI: " + navs[i].dataset.target,
            q(".view.active").id === navs[i].dataset.target,
            q(".view.active").id);
        }
        q('.brand').click();
        await wait(80);
        record("brand kembali ke beranda", q(".view.active").id === "beranda", q(".view.active").id);

        /* --- Hero dots & arrows --- */
        switchTo("beranda");
        await wait(100);
        var slides = qa(".hero-slide");
        var dots = qa("#heroDots button");
        record("hero slide & dot sinkron", slides.length === 5 && dots.length === 5, slides.length + "/" + dots.length);
        dots[3].click();
        await wait(80);
        record("hero dot 4 aktif", slides[3].classList.contains("active") && dots[3].classList.contains("active"),
          slides.findIndex(function (s) { return s.classList.contains("active"); }) + "");
        q("#heroNext").click();
        await wait(80);
        record("hero next dari dot 4 -> 5", slides[4].classList.contains("active"), "");
        q("#heroPrev").click();
        await wait(80);
        record("hero prev dari 5 -> 4", slides[3].classList.contains("active"), "");
        dots[0].click();
        await wait(80);
        var heroBefore = slides.findIndex(function (s) { return s.classList.contains("active"); });
        await wait(6500);
        var heroAfter = slides.findIndex(function (s) { return s.classList.contains("active"); });
        record("hero auto-advance 6 detik", heroAfter === (heroBefore + 1) % slides.length, heroBefore + " -> " + heroAfter);

        /* --- Testimoni dots, pause, auto-advance --- */
        var reviewName = q("[data-review-name]").textContent;
        qa("#reviewDots .review-dot")[4].click();
        await wait(100);
        record("dot testimoni 5 aktif", qa("#reviewDots .review-dot")[4].classList.contains("is-active") &&
          q("[data-review-name]").textContent !== reviewName,
          q("[data-review-name]").textContent);
        record("dot aria-current", qa("#reviewDots .review-dot")[4].getAttribute("aria-current") === "true", "");
        var nameAtPause = q("[data-review-name]").textContent;
        q("#reviewCard").dispatchEvent(new MouseEvent("mouseenter", { bubbles: false }));
        await wait(6500);
        record("hover menghentikan testimoni", q("[data-review-name]").textContent === nameAtPause,
          nameAtPause + " / " + q("[data-review-name]").textContent);
        q("#reviewCard").dispatchEvent(new MouseEvent("mouseleave", { bubbles: false }));
        await wait(6500);
        record("testimoni lanjut otomatis", q("[data-review-name]").textContent !== nameAtPause,
          nameAtPause + " -> " + q("[data-review-name]").textContent);

        /* --- Lightbox --- */
        switchTo("galeri");
        await wait(150);
        var items = qa(".gallery-item");
        items[2].click();
        await wait(150);
        var lb = q("#lightbox");
        record("lightbox terbuka", lb.classList.contains("open"), lb.className);
        record("lightbox aria-hidden=false", lb.getAttribute("aria-hidden") === "false", lb.getAttribute("aria-hidden"));
        record("lightbox caption terisi", q("#lightboxCaption").textContent.length > 0, q("#lightboxCaption").textContent);
        record("lightbox src valid", /\/assets\/img\/.+\.(avif|webp|jpe?g)$/i.test(q("#lightboxImg").getAttribute("src")),
          q("#lightboxImg").getAttribute("src"));
        record("body scroll terkunci", document.body.style.overflow === "hidden", document.body.style.overflow);
        record("fokus pindah ke dialog", lb.contains(document.activeElement) && document.activeElement !== document.body,
          document.activeElement ? (document.activeElement.id || document.activeElement.className) : "none");
        var beforeEscFocus = document.activeElement;
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
        await wait(100);
        record("Esc menutup lightbox", !lb.classList.contains("open"), lb.className);
        record("body scroll pulih", document.body.style.overflow === "", document.body.style.overflow);
        record("fokus kembali ke pemicu", document.activeElement === items[2],
          document.activeElement ? (document.activeElement.className || document.activeElement.tagName) : "none");
        items[2].focus();
        items[2].dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        await wait(100);
        var src1 = q("#lightboxImg").getAttribute("src");
        q("#lightboxNext").click();
        await wait(80);
        record("lightbox next ganti gambar", q("#lightboxImg").getAttribute("src") !== src1, "");
        q("#lightboxPrev").click();
        await wait(80);
        record("lightbox prev kembali", q("#lightboxImg").getAttribute("src") === src1, "");
        var outside = q("#lightbox");
        outside.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        await wait(80);
        record("klik backdrop menutup", !lb.classList.contains("open"), lb.className);

        /* Keyboard Tab trap while open (expected behavior) */
        items[0].click();
        await wait(120);
        var focusables = qa('#lightbox button, #lightbox [href], #lightbox [tabindex]:not([tabindex="-1"])');
        record("lightbox punya kontrol fokus", focusables.length >= 3, focusables.length);
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        last.focus();
        last.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
        await wait(60);
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
        await wait(60);

        /* --- CTA WhatsApp & popup pesan tiket --- */
        switchTo("paket");
        await wait(120);
        var opened = null;
        var origOpen = window.open;
        window.open = function (url) { opened = url; return null; };
        q("#paketGrid .ticket-btn").click();
        window.open = origOpen;
        record("tombol Pesan membuka WhatsApp", !!opened && /^https:\/\/wa\.me\/628113038084\?text=/.test(opened),
          opened ? opened.slice(0, 90) : "none");
        record("pesan Pesan memuat nama paket", !!opened && decodeURIComponent(opened).indexOf("Diamond Ticket") !== -1, "");

        /* --- Semua link tidak kosong --- */
        var emptyLinks = qa("a").filter(function (a) {
          var href = a.getAttribute("href");
          return !href || href === "#";
        });
        record("tidak ada href kosong", emptyLinks.length === 0, emptyLinks.length);
        record("semua target blank punya rel", qa('a[target="_blank"]').every(function (a) {
          var rel = (a.getAttribute("rel") || "").toLowerCase();
          return rel.indexOf("noopener") !== -1;
        }), "");

        /* --- Inkonsistensi konten --- */
        record("hero menyebut 6 tiket", /Coffee Break/.test(q(".hero-sub").textContent), q(".hero-sub").textContent.slice(0, 120));
        var priceFeature = qa(".plan-features li").map(function (li) { return li.textContent; }).join(" | ");
        record("range harga fitur konsisten", /Rp 25rb – 130rb|Rp 25rb - 130rb/.test(priceFeature), priceFeature.slice(0, 80));

        flush({ width: width, results: results });
      } catch (err) {
        results.push({ name: "FATAL", pass: false, detail: String(err && err.stack || err) });
        flush({ width: window.innerWidth, results: results });
      }
    }, 500);
  });
})();
