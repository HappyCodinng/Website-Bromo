import Picture from "@/components/Picture";
import { assetUrl } from "@/lib/helpers";
import type { HighlightsConfig, SiteSettings } from "@/lib/store/types";

/* ============================================================
   Highlights "Kenapa Pilih Bromo Hillside?" — konten editable
   lewat admin Beranda (section: highlights).
   ============================================================ */

const CARD_SIZES = "(max-width: 472px) calc(100vw - 32px), (max-width: 860px) 440px, 321px";

const DEFAULT_TITLE = "Kenapa Pilih Bromo Hillside?";
const DEFAULT_SUBTITLE = "Pengalaman wisata Bromo yang aman, nyaman, dan berkesan.";

export default function Highlights({
  settings,
  highlights,
}: {
  settings: SiteSettings;
  highlights?: HighlightsConfig;
}) {
  const title = highlights?.title?.trim() || DEFAULT_TITLE;
  const subtitle = highlights?.subtitle?.trim() || DEFAULT_SUBTITLE;
  const items = Array.isArray(highlights?.items) ? highlights.items : [];

  return (
    <section className="highlights" aria-labelledby="highlights-title">
      <div className="highlights-band">
        <div className="container">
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
          <h2 id="highlights-title" className="highlights-title">
            {title}
          </h2>
          <p className="highlights-sub">{subtitle}</p>
        </div>
      </div>
      <div className="container">
        <div className="highlight-grid">
          {items.map((h, i) => (
            <article className="highlight-card" key={`${h.foto.folder}-${i}`}>
              <Picture
                foto={h.foto}
                sizes={CARD_SIZES}
                imgClassName="highlight-img"
              />
              <div className="highlight-body">
                <h3>{h.title}</h3>
                <p>{h.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
