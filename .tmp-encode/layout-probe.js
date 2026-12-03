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
    pre.id = "layoutResults";
    pre.textContent = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    document.body.appendChild(pre);
  }
  function cols(el) {
    if (!el) return 0;
    var v = getComputedStyle(el).gridTemplateColumns;
    return v === "none" ? 0 : v.split(" ").filter(Boolean).length;
  }
  function visible(el) {
    if (!el) return false;
    var cs = getComputedStyle(el);
    return cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity) > 0;
  }

  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(async function () {
      try {
        var width = window.innerWidth;
        var views = ["beranda", "paket", "produk", "galeri", "kontak"];
        var header = q("#siteHeader");
        var tabBar = q(".tab-bar");

        for (var i = 0; i < views.length; i++) {
          var view = views[i];
          switchTo(view);
          await wait(120);

          record("overflow: " + view,
            document.documentElement.scrollWidth <= width + 1,
            document.documentElement.scrollWidth + " / " + width);

          if (view !== "beranda") {
            var headerRect = header.getBoundingClientRect();
            var first = q("#" + view + " .view-logo") || q("#" + view + " .section-title");
            var firstRect = first ? first.getBoundingClientRect() : null;
            record("header tidak menutup konten: " + view,
              !!firstRect && firstRect.top >= headerRect.bottom - 1,
              firstRect ? Math.round(firstRect.top) + " vs header " + Math.round(headerRect.bottom) : "no element");
          }

          var visibleH1 = qa("#" + view + " h1").filter(visible);
          record("satu h1 terlihat: " + view, visibleH1.length === 1, visibleH1.length);
        }

        switchTo("galeri");
        await wait(120);
        var gallery = q(".gallery-grid");
        var expectedGalleryCols = width <= 560 ? 1 : width <= 767 ? 2 : 3;
        record("kolom galeri", cols(gallery) === expectedGalleryCols,
          cols(gallery) + " (expected " + expectedGalleryCols + ")");
        var firstItem = q(".gallery-item");
        if (firstItem) {
          var fw = firstItem.getBoundingClientRect().width;
          record("item galeri punya lebar", fw > 0, fw.toFixed(0));
        }

        switchTo("kontak");
        await wait(120);
        var contact = q(".contact-info--wide");
        var expectedContactCols = width <= 860 ? 1 : 2;
        record("kolom kontak", cols(contact) === expectedContactCols,
          cols(contact) + " (expected " + expectedContactCols + ")");
        var mapWrap = q(".map-wrap");
        var iframe = q(".map-wrap iframe");
        record("peta terlihat", !!mapWrap && mapWrap.getBoundingClientRect().height > 100,
          mapWrap ? mapWrap.getBoundingClientRect().height.toFixed(0) : "none");
        record("iframe mengisi map", !!iframe && iframe.getBoundingClientRect().width > 100,
          iframe ? iframe.getBoundingClientRect().width.toFixed(0) : "none");
        var mapBtn = q(".contact-map-btn");
        record("tombol maps di bawah info-card",
          !!mapBtn && mapBtn.getBoundingClientRect().top >= q(".info-card").getBoundingClientRect().bottom - 1,
          mapBtn ? Math.round(mapBtn.getBoundingClientRect().top) + " vs " + Math.round(q(".info-card").getBoundingClientRect().bottom) : "none");

        var footer = q(".footer-grid");
        var expectedFooterCols = width <= 860 ? 1 : 3;
        record("kolom footer", cols(footer) === expectedFooterCols,
          cols(footer) + " (expected " + expectedFooterCols + ")");

        if (width <= 767) {
          record("tab bar terlihat", getComputedStyle(tabBar).display !== "none", getComputedStyle(tabBar).display);
          document.documentElement.style.scrollBehavior = "auto";
          window.scrollTo(0, document.documentElement.scrollHeight);
          await wait(400);
          var footerBottom = q(".footer-bottom").getBoundingClientRect();
          var tabTop = tabBar.getBoundingClientRect().top;
          record("footer tidak tertutup tab bar", footerBottom.bottom <= tabTop + 1,
            Math.round(footerBottom.bottom) + " vs tab " + Math.round(tabTop));
          record("body punya ruang tab bar", parseFloat(getComputedStyle(document.body).paddingBottom) >= 70,
            getComputedStyle(document.body).paddingBottom);
        } else {
          record("top nav terlihat", getComputedStyle(q(".top-nav")).display !== "none", getComputedStyle(q(".top-nav")).display);
        }

        /* Klik UI nyata: nav desktop + tab mobile */
        var pick = width <= 767 ? q('.tab-item[data-target="produk"]') : q('.nav-link[data-target="produk"]');
        pick.click();
        await wait(80);
        record("klik navigasi mengubah view", q(".view.active").id === "produk", q(".view.active").id);
        var brand = q('.brand');
        brand.click();
        await wait(80);
        record("klik brand kembali ke beranda", q(".view.active").id === "beranda", q(".view.active").id);

        /* Link eksternal penting */
        record("header CTA WhatsApp valid", /^https:\/\/wa\.me\/628113038084\?text=/.test(q("#headerCta").href), q("#headerCta").href.slice(0, 60));
        record("footer WhatsApp valid", /^https:\/\/wa\.me\/628113038084\?text=/.test(q("#footerWa").href), q("#footerWa").href.slice(0, 60));
        record("footer WhatsApp icon valid", /^https:\/\/wa\.me\/628113038084\?text=/.test(q("#footerWaIcon").href), q("#footerWaIcon").href.slice(0, 60));
        record("maps button target blank", q(".contact-map-btn").target === "_blank", q(".contact-map-btn").target);
        record("instagram footer valid", /instagram\.com\/bromo\.hillside/.test(q('.footer-social-link[aria-label*="Instagram"]').href), "");

        flush({ width: width, results: results });
      } catch (err) {
        results.push({ name: "FATAL", pass: false, detail: String(err && err.stack || err) });
        flush({ width: window.innerWidth, results: results });
      }
    }, 400);
  });
})();
