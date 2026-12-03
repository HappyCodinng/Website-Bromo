(function () {
  function flush(payload) {
    var pre = document.createElement("pre");
    pre.id = "axeResults";
    pre.textContent = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    document.body.appendChild(pre);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var style = document.createElement("style");
    style.textContent = "*,*::before,*::after{transition:none!important;animation:none!important}";
    document.head.appendChild(style);
    setTimeout(async function () {
      try {
        var views = ["beranda", "paket", "produk", "galeri", "kontak"];
        var out = [];
        for (var i = 0; i < views.length; i++) {
          switchTo(views[i]);
          await new Promise(function (r) { setTimeout(r, 1200); });
          var result = await axe.run(document, {
            resultTypes: ["violations"],
            rules: { "color-contrast": { enabled: true } }
          });
          out.push({
            view: views[i],
            violations: result.violations.map(function (v) {
              return {
                id: v.id,
                impact: v.impact,
                help: v.help,
                nodes: v.nodes.slice(0, 5).map(function (n) {
                  return {
                    target: n.target.join(" "),
                    summary: (n.failureSummary || "").split("\n").slice(0, 3).join(" | ")
                  };
                })
              };
            })
          });
        }
        flush({ width: window.innerWidth, results: out });
      } catch (err) {
        flush({ width: window.innerWidth, fatal: String(err && err.stack || err) });
      }
    }, 500);
  });
})();

