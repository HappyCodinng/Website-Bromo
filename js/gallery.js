/* ============================================================
   Bromo Hillside — gallery.js
   Grid galeri + lightbox (navigasi prev/next, keyboard, klik luar)
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  const galleryImgs = Array.prototype.slice.call(
    document.querySelectorAll(".gallery-img")
  );
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const btnClose = document.getElementById("lightboxClose");
  const btnPrev = document.getElementById("lightboxPrev");
  const btnNext = document.getElementById("lightboxNext");

  if (!lightbox || galleryImgs.length === 0) return;

  let currentIndex = 0;
  let lastTrigger = null;

  function show(index) {
    currentIndex = (index + galleryImgs.length) % galleryImgs.length;
    const source = galleryImgs[currentIndex];
    lightboxImg.src = source.currentSrc || source.src;
    lightboxImg.alt = source.alt || "";
    lightboxCaption.textContent = source.dataset.caption || source.alt || "";
  }

  function open(index, trigger) {
    lastTrigger = trigger || null;
    show(index);
    lightbox.removeAttribute("inert");
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    btnClose.focus();
  }

  function close() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.setAttribute("inert", "");
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  galleryImgs.forEach(function (img, i) {
    const item = img.closest(".gallery-item") ?? img.parentElement;
    if (!item) return;

    const caption = img.dataset.caption ?? img.alt ?? "gambar galeri";
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", "Buka gambar: " + caption);

    item.addEventListener("click", function () {
      open(i, item);
    });
    item.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open(i, item);
      }
    });
  });

  btnClose.addEventListener("click", close);
  btnPrev.addEventListener("click", function () {
    show(currentIndex - 1);
  });
  btnNext.addEventListener("click", function () {
    show(currentIndex + 1);
  });

  // Klik area gelap di luar gambar -> tutup
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) close();
  });

  // Keyboard
  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(currentIndex - 1);
    if (e.key === "ArrowRight") show(currentIndex + 1);
  });
});
