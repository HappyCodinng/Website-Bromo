(function () {
  function flush(payload) {
    var pre = document.createElement("pre");
    pre.id = "srcsetResults";
    pre.textContent = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    document.body.appendChild(pre);
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function info(sel) {
    var img = document.querySelector(sel);
    if (!img) return null;
    var rect = img.getBoundingClientRect();
    return {
      src: img.currentSrc || img.getAttribute("src") || "",
      natural: img.naturalWidth + "x" + img.naturalHeight,
      rendered: Math.round(rect.width) + "x" + Math.round(rect.height),
      sizes: img.getAttribute("sizes") || "",
    };
  }

  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(async function () {
      try {
        document.querySelectorAll("img").forEach(function (img) { img.loading = "eager"; });
        await wait(1000);

        switchTo("beranda");
        await wait(250);
        var out = {
          width: window.innerWidth,
          hero: info(".hero-slide.active .hero-slide-img"),
          brandMark: info(".brand-mark"),
          about: info(".about-img"),
        };

        switchTo("paket");
        await wait(250);
        out.ticketCover = info("#paketGrid .ticket-card img");

        switchTo("galeri");
        await wait(250);
        out.galleryWide = info("#galeri .gallery-item:first-child img");
        out.galleryNormal = info("#galeri .gallery-item:nth-child(2) img");

        switchTo("beranda");
        await wait(250);
        out.tinyPlanet = info(".view360-img");

        flush(out);
      } catch (err) {
        flush({ width: window.innerWidth, fatal: String(err && err.stack || err) });
      }
    }, 400);
  });
})();
