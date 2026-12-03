(function () {
  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(function () {
      try {
      switchTo("galeri");
      var grid = document.querySelector(".gallery-grid");
      var cs = getComputedStyle(grid);
      var payload = {
        innerWidth: window.innerWidth,
        media560: window.matchMedia("(max-width: 560px)").matches,
        media767: window.matchMedia("(max-width: 767px)").matches,
        gridTemplateColumns: cs.gridTemplateColumns,
        gridDisplay: cs.display,
        gridWidth: grid.getBoundingClientRect().width,
        itemWidth: document.querySelector(".gallery-item").getBoundingClientRect().width
      };
      var pre = document.createElement("pre");
      pre.id = "gridResults";
      pre.textContent = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
      document.body.appendChild(pre);
      } catch (err) {
        var errPre = document.createElement("pre");
        errPre.id = "gridResults";
        errPre.textContent = btoa(unescape(encodeURIComponent(JSON.stringify({ error: String(err && err.stack || err) }))));
        document.body.appendChild(errPre);
      }
    }, 800);
  });
})();
