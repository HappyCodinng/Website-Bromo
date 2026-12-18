"use client";

import { useCallback, useEffect, useState } from "react";
import Picture from "@/components/Picture";
import { assetUrl } from "@/lib/helpers";
import type { Foto, GalleryConfig, SiteSettings } from "@/lib/store/types";

const WIDE_SIZES =
  "(max-width: 560px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 40px), 725px";
const ITEM_SIZES =
  "(max-width: 560px) calc(100vw - 32px), (max-width: 767px) calc((100vw - 54px) / 2), (max-width: 1023px) calc((100vw - 68px) / 3), 352px";

function hiRes(foto: Foto): string {
  const widths = foto.widths?.length ? foto.widths : [1200];
  const w = Math.max(...widths);
  return `/assets/img/${foto.folder}/${w}.jpg`;
}

const DEFAULT_TITLE = "Galeri Bromo";
const DEFAULT_SUBTITLE = "Momen-momen indah yang menanti kamu di Bromo.";

type Props = {
  active: boolean;
  gallery: GalleryConfig;
  settings: SiteSettings;
};

export default function GallerySection({ active, gallery, settings }: Props) {
  const items = Array.isArray(gallery.items) ? gallery.items : [];
  const title = gallery.title?.trim() || DEFAULT_TITLE;
  const subtitle = gallery.subtitle?.trim() || DEFAULT_SUBTITLE;
  const [open, setOpen] = useState<number | null>(null);

  const show = useCallback(
    (i: number) => {
      setOpen((i + items.length) % items.length);
    },
    [items.length]
  );

  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show((open as number) - 1);
      if (e.key === "ArrowRight") show((open as number) + 1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, show, close]);

  const current = open !== null ? items[open] : null;

  return (
    <section
      id="galeri"
      className={`view${active ? " active" : ""}`}
      aria-label="Galeri Foto"
    >
      <div className="container">
        <div className="view-head">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="view-logo"
            src={assetUrl(settings.logo)}
            width="320"
            height="226"
            alt={settings.brand}
            loading="lazy"
            decoding="async"
          />
          <div className="view-head-text">
            <h1 className="sr-only">{title}</h1>
            <h2 className="section-title">{title}</h2>
            <p className="section-sub">{subtitle}</p>
          </div>
        </div>
        <div className="gallery-grid" id="galleryGrid">
          {items.map((item, i) => {
            const wide = i === 0;
            const caption = item.caption ?? item.foto.alt;
            return (
              <figure
                className={`gallery-item${wide ? " gallery-item--wide" : ""}`}
                key={item.id}
                tabIndex={0}
                role="button"
                aria-label={`Buka gambar: ${caption}`}
                onClick={() => setOpen(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpen(i);
                  }
                }}
              >
                <Picture
                  foto={item.foto}
                  sizes={wide ? WIDE_SIZES : ITEM_SIZES}
                  imgClassName="gallery-img"
                />
                <figcaption>{caption}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {current ? (
        <div className="lightbox open" role="dialog" aria-modal="true" aria-label="Pratinjau gambar">
          <button
            type="button"
            className="lightbox-close"
            aria-label="Tutup"
            onClick={close}
          >
            &times;
          </button>
          <button
            type="button"
            className="lightbox-nav prev"
            aria-label="Sebelumnya"
            onClick={() => show((open as number) - 1)}
          >
            &#10094;
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="lightbox-img"
            src={hiRes(current.foto)}
            alt={current.foto.alt}
          />
          <button
            type="button"
            className="lightbox-nav next"
            aria-label="Berikutnya"
            onClick={() => show((open as number) + 1)}
          >
            &#10095;
          </button>
          <p className="lightbox-caption">{current.caption ?? current.foto.alt}</p>
        </div>
      ) : null}
    </section>
  );
}