(function () {
  function flush(payload) {
    var pre = document.createElement("pre");
    pre.id = "headerResults";
    pre.textContent = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    document.body.appendChild(pre);
  }
  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(async function () {
      var out = [];
      var views = ["beranda", "paket", "produk", "galeri", "kontak"];
      for (var i = 0; i < views.length; i++) {
        switchTo(views[i]);
        await new Promise(function (r) { setTimeout(r, 1000); });
        var header = document.getElementById("siteHeader");
        var brand = document.querySelector(".brand-text");
        var nav = document.querySelector('.nav-link[data-target="paket"]');
        var hs = getComputedStyle(header);
        out.push({
          view: views[i],
          headerClass: header.className,
          scrollY: window.scrollY,
          headerBg: hs.backgroundColor,
          headerPosition: hs.position,
          brandColor: getComputedStyle(brand).color,
          navColor: getComputedStyle(nav).color,
          activeView: document.querySelector(".view.active").id
        });
      }
      flush({ width: window.innerWidth, out: out });
    }, 500);
  });
})();
