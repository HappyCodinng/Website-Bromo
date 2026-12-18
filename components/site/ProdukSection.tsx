"use client";

import Picture from "@/components/Picture";
import { assetUrl, waLink } from "@/lib/helpers";
import type { PaketConfig, SiteSettings } from "@/lib/store/types";

const CAT_SIZES =
  "(max-width: 640px) calc(100vw - 64px), (max-width: 1023px) calc(50vw - 52px), 360px";

const FILTER_LABELS: Record<string, string> = {
  "Kuliner & BBQ": "Kuliner & BBQ",
  "Honeymoon Package": "Honeymoon",
  "Bromo Private Trip": "Private Trip",
  "Bromo Trekking": "Trekking",
  "Bromo Hillside Village": "Village",
  "Menu Buffet": "Buffet",
};

const CTA_LABELS: Record<string, string> = {
  "Kuliner & BBQ": "Reservasi",
  "Honeymoon Package": "Cek ketersediaan",
  "Bromo Private Trip": "Cek ketersediaan",
  "Bromo Trekking": "Cek ketersediaan",
  "Bromo Hillside Village": "Cek ketersediaan",
  "Menu Buffet": "Reservasi",
};

const DEFAULT_TITLE = "Katalog Produk Bromo Hillside";
const DEFAULT_SUBTITLE =
  "Kuliner, penginapan, trip, trekking, dan menu buffet — semua dalam satu tempat.";

type Props = {
  active: boolean;
  paket: PaketConfig;
  filter: string;
  settings: SiteSettings;
  onFilter: (f: string) => void;
};

export default function ProdukSection({
  active,
  paket,
  filter,
  settings,
  onFilter,
}: Props) {
  const isFiltered = filter !== "all";
  const title = paket.title?.trim() || DEFAULT_TITLE;
  const subtitle = paket.subtitle?.trim() || DEFAULT_SUBTITLE;
  const categories = Array.isArray(paket.items) ? paket.items : [];

  return (
    <section
      id="produk"
      className={`view${active ? " active" : ""}`}
      aria-label="Katalog Produk"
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
        <div
          className="produk-filter"
          role="group"
          aria-label="Filter kategori produk"
        >
          <button
            type="button"
            className={`filter-btn${!isFiltered ? " is-active" : ""}`}
            aria-pressed={!isFiltered}
            onClick={() => onFilter("all")}
          >
            Semua
          </button>
          {categories.map((cat) => (
            <button
              type="button"
              key={cat.id}
              className={`filter-btn${filter === cat.kategori ? " is-active" : ""}`}
              aria-pressed={filter === cat.kategori}
              onClick={() => onFilter(cat.kategori)}
            >
              {FILTER_LABELS[cat.kategori] ?? cat.kategori}
            </button>
          ))}
        </div>

        <div
          id="produkCatalog"
          className={isFiltered ? "is-filtered" : undefined}
        >
          {categories.map((cat) => {
            const hidden = isFiltered && filter !== cat.kategori;
            const pos = cat.foto.posOpen ?? cat.foto.pos ?? "50% 45%";
            const ctaLabel = CTA_LABELS[cat.kategori] ?? "";
            return (
              <section
                className="cat-card"
                data-category={cat.kategori}
                aria-label={cat.kategori}
                hidden={hidden || undefined}
                key={cat.id}
              >
                <div
                  className="cat-media"
                  style={{ "--cat-pos": pos } as React.CSSProperties}
                >
                  <Picture foto={cat.foto} sizes={CAT_SIZES} />
                </div>
                <div className="cat-body">
                  <div className="cat-head">
                    <h3>{cat.kategori}</h3>
                    {cat.note ? <p className="cat-note">{cat.note}</p> : null}
                  </div>
                  <ul className="prod-list">
                    {cat.items.map((it) => (
                      <li className="prod-item" key={it.nama}>
                        <div className="prod-main">
                          <h4 className="prod-name">{it.nama}</h4>
                          {it.ket ? <p className="prod-ket">{it.ket}</p> : null}
                        </div>
                        <div className="prod-price">
                          <span className="prod-amount">{it.hargaUtama}</span>
                          {it.hargaSub ? (
                            <span className="prod-sub">{it.hargaSub}</span>
                          ) : null}
                          {ctaLabel ? (
                            <a
                              className="btn btn-wa prod-cta"
                              href={waLink(settings.waNumber)}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {ctaLabel}
                            </a>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}