import Picture from "@/components/Picture";
import type { PlansConfig } from "@/lib/store/types";

/* ============================================================
   Plans — "Fasilitas, Harga & Aktivitas" — konten editable
   lewat admin Beranda (section: plans).
   ============================================================ */

const COVER_SIZES = "(max-width: 860px) calc(100vw - 32px), 347px";

const DEFAULT_TITLE = "Fasilitas, Harga & Aktivitas";
const DEFAULT_SUBTITLE =
  "Semua yang kamu butuhkan untuk pengalaman seru di Bromo Hillside.";

export default function Plans({ plans }: { plans?: PlansConfig }) {
  const title = plans?.title?.trim() || DEFAULT_TITLE;
  const subtitle = plans?.subtitle?.trim() || DEFAULT_SUBTITLE;
  const items = Array.isArray(plans?.items) ? plans.items : [];

  return (
    <div className="container">
      <section className="plans-section" aria-labelledby="info-hillside-title">
        <h2 id="info-hillside-title" className="section-title">
          {title}
        </h2>
        <p className="section-sub">{subtitle}</p>

        <div className="plans-panel">
          {items.map((plan, i) => (
            <article
              className={`plan-card${plan.featured ? " featured" : ""}`}
              key={`${plan.label}-${i}`}
            >
              <div className="plan-cover">
                <Picture foto={plan.foto} sizes={COVER_SIZES} />
              </div>
              <div className="plan-head">
                <span className="plan-label">{plan.label}</span>
                <div className="plan-price">
                  <span className="plan-amount">{plan.amount}</span>
                  <span className="plan-per">{plan.per}</span>
                </div>
                <p className="plan-desc">{plan.desc}</p>
              </div>
              <hr className="plan-divider" />
              <ul className="plan-features">
                {plan.features.map((f, idx) => (
                  <li key={`${f}-${idx}`}>{f}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
