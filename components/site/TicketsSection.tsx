import Picture from "@/components/Picture";
import { assetUrl, formatRupiah, RESERVATIONS_URL } from "@/lib/helpers";
import type { SiteSettings, TicketsConfig } from "@/lib/store/types";

const COVER_SIZES = "(max-width: 860px) calc(100vw - 40px), 347px";

const DEFAULT_TITLE = "Harga Tiket Masuk Bromo Hillside";
const DEFAULT_SUBTITLE =
  "Pilih tiket masuk cafe yang sesuai. Harga tiket Taman Nasional Bromo terpisah.";

type Props = {
  active: boolean;
  tickets: TicketsConfig;
  settings: SiteSettings;
};

export default function TicketsSection({ active, tickets, settings }: Props) {
  const title = tickets.title?.trim() || DEFAULT_TITLE;
  const subtitle = tickets.subtitle?.trim() || DEFAULT_SUBTITLE;
  const items = Array.isArray(tickets.items) ? tickets.items : [];

  return (
    <section
      id="paket"
      className={`view${active ? " active" : ""}`}
      aria-label="Paket Tiket"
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
        <div className="paket-grid" id="paketGrid">
          {items.map((p) => (
            <article className="ticket-card" key={p.id}>
              <Picture
                foto={p.foto}
                sizes={COVER_SIZES}
                className={`ticket-cover ticket-cover--${p.id}`}
              />
              <div className="ticket-body">
                <div className="ticket-head">
                  <div className="ticket-title">
                    <h3>{p.nama}</h3>
                    <span className="ticket-sub">{p.kategori}</span>
                  </div>
                  {p.badge ? (
                    <span className="ticket-badge">{p.badge}</span>
                  ) : null}
                </div>
                <ul className="ticket-detail">
                  {(p.detail ?? []).map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
                <div className="ticket-foot">
                  <span className="ticket-price">
                    {formatRupiah(p.harga)}
                    <small>/Pax</small>
                  </span>
                  <a
                    className="btn btn-wa ticket-btn"
                    href={RESERVATIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Pesan
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}