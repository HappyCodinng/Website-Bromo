"use client";

import { useEffect, useState } from "react";
import Picture from "@/components/Picture";
import type { ExperiencesConfig, SiteSettings } from "@/lib/store/types";
import { ULASAN_GOOGLE } from "@/lib/store/testimonials";
import { ArrowExit } from "./icons";

/* ============================================================
   Pengalaman (accordion, editable via admin Beranda -> experiences)
   + Testimoni (statis).
   ============================================================ */

const COLLAPSED_SIZES =
  "(max-width: 767px) calc(100vw - 32px), (max-width: 1100px) 12vw, 140px";
const EXPANDED_SIZES =
  "(max-width: 767px) calc(100vw - 32px), (max-width: 1100px) 42vw, 520px";

const DEFAULT_KICKER = "Pengalaman Bromo Hillside";
const DEFAULT_TITLE = "Momen yang menanti di atas awan.";

const RATINGS = [
  { label: "5 BINTANG", cls: "rating-fill-5", value: "84%" },
  { label: "4 BINTANG", cls: "rating-fill-4", value: "10%" },
  { label: "3 BINTANG", cls: "rating-fill-3", value: "3%" },
  { label: "2 BINTANG", cls: "rating-fill-2", value: "1%" },
  { label: "1 BINTANG", cls: "rating-fill-1", value: "2%" },
];

type Props = {
  settings: SiteSettings;
  experiences?: ExperiencesConfig;
  onGoProduk: (category: string) => void;
};

export default function Experiences({ settings, experiences, onGoProduk }: Props) {
  const cards = Array.isArray(experiences?.items) ? experiences.items : [];
  const kicker = experiences?.kicker?.trim() || DEFAULT_KICKER;
  const heading = experiences?.title?.trim() || DEFAULT_TITLE;

  const [expanded, setExpanded] = useState(0);

  // ---------- Testimoni ----------
  const reviews = ULASAN_GOOGLE;
  const [reviewIndex, setReviewIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    if (reduce) return;
    const id = setInterval(() => {
      setReviewIndex((i) => (i + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(id);
  }, [paused, reviews.length]);

  const review = reviews[reviewIndex];
  const rating = Math.max(0, Math.min(5, Number(review.rating) || 0));

  const goReview = (i: number) =>
    setReviewIndex((i + reviews.length) % reviews.length);

  return (
    <section className="testimonial-section" aria-label="Ulasan tamu Bromo Hillside">
      <div className="exp-accordion-wrap">
        <div className="container">
          <div className="exp-accordion-head">
            <p className="exp-accordion-kicker">{kicker}</p>
            <h2 className="exp-accordion-title">{heading}</h2>
          </div>
          <div
            className="exp-accordion"
            aria-label="Sorotan pengalaman Bromo Hillside"
          >
            {cards.map((card, i) => {
              const isExpanded = expanded === i;
              const sizes = isExpanded ? EXPANDED_SIZES : COLLAPSED_SIZES;
              return (
                <button
                  type="button"
                  key={card.index}
                  className={`exp-card${isExpanded ? " is-expanded" : ""}`}
                  aria-expanded={isExpanded}
                  aria-controls={`exp-desc-${card.index}`}
                  id={`exp-card-${i + 1}`}
                  style={
                    {
                      "--exp-pos": card.pos,
                      "--exp-pos-expanded": card.posOpen,
                    } as React.CSSProperties
                  }
                  onClick={() => setExpanded(i)}
                  onFocus={() => setExpanded(i)}
                  onPointerEnter={(e) => {
                    if (
                      e.pointerType &&
                      e.pointerType !== "mouse" &&
                      e.pointerType !== "pen"
                    )
                      return;
                    setExpanded(i);
                  }}
                  onKeyDown={(e) => {
                    if (
                      e.key !== "ArrowRight" &&
                      e.key !== "ArrowLeft" &&
                      e.key !== "ArrowDown" &&
                      e.key !== "ArrowUp"
                    )
                      return;
                    e.preventDefault();
                    if (cards.length === 0) return;
                    const dir =
                      e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
                    setExpanded(
                      (i - dir + cards.length) % cards.length
                    );
                  }}
                >
                  <span className="exp-card-media">
                    <Picture foto={card.foto} sizes={sizes} />
                  </span>
                  <span className="exp-card-shade" aria-hidden="true"></span>
                  <span className="exp-card-inner">
                    <span className="exp-card-index">{card.index}</span>
                    {card.vertical ? (
                      <span className="exp-card-vertical">
                        {card.vertical}
                      </span>
                    ) : null}
                    <span
                      className="exp-card-title"
                      id={`exp-desc-${card.index}`}
                    >
                      {card.title}
                    </span>
                    <span className="exp-card-desc">{card.desc}</span>
                    <span
                      className="exp-card-cta"
                      role="button"
                      tabIndex={-1}
                      onClick={(e) => {
                        e.stopPropagation();
                        onGoProduk(card.category);
                      }}
                    >
                      Detail
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="testimonial-grid">
          <div className="rating-panel">
            <h3 className="rating-heading">RATING BROMO HILLSIDE</h3>
            <ul className="rating-list">
              {RATINGS.map((r) => (
                <li className="rating-item" key={r.label}>
                  <span className="rating-label">{r.label}</span>
                  <span className="rating-bar" aria-hidden="true">
                    <span className={`rating-bar-fill ${r.cls}`}></span>
                  </span>
                  <span className="rating-value">{r.value}</span>
                </li>
              ))}
            </ul>
            <div className="rating-foot">
              <span>7.5rb+ ulasan di Google</span>
              <a
                className="rating-link"
                href="https://www.google.com/maps/search/?api=1&query=Bromo%20Hillside"
                target="_blank"
                rel="noopener noreferrer"
              >
                TULIS ULASAN ANDA DI GOOGLE
                <ArrowExit />
              </a>
            </div>
          </div>

          <div className="review-panel">
            <div
              className="review-card"
              id="reviewCard"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget ?? null))
                  setPaused(false);
              }}
            >
              <button
                className="review-nav review-prev"
                id="reviewPrev"
                type="button"
                aria-label="Ulasan sebelumnya"
                onClick={() => goReview(reviewIndex - 1)}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <div className="review-body" aria-live="polite">
                <div className="review-author">
                  <span className="review-avatar">{review.inisial}</span>
                  <div>
                    <p className="review-name">{review.nama}</p>
                    <p className="review-sub">
                      <span
                        className="review-stars"
                        role="img"
                        aria-label={`${rating} Bintang`}
                      >
                        {"★".repeat(rating)}
                      </span>
                      <span className="review-time">{review.waktu}</span>
                    </p>
                  </div>
                </div>
                <blockquote className="review-quote">{review.pesan}</blockquote>
              </div>
              <button
                className="review-nav review-next"
                id="reviewNext"
                type="button"
                aria-label="Ulasan berikutnya"
                onClick={() => goReview(reviewIndex + 1)}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <div className="review-progress" aria-hidden="true">
                <span
                  key={`${reviewIndex}-${paused}`}
                  className={paused ? "bh-paused" : undefined}
                ></span>
              </div>
            </div>
            <div className="review-meta">
              <div
                className="review-dots"
                id="reviewDots"
                role="group"
                aria-label="Pilih ulasan"
              >
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`review-dot${
                      i === reviewIndex ? " is-active" : ""
                    }`}
                    aria-label={`Lihat ulasan ${i + 1} dari ${reviews.length} — ${
                      reviews[i].nama
                    }`}
                    aria-current={i === reviewIndex ? "true" : "false"}
                    onClick={() => goReview(i)}
                  />
                ))}
              </div>
              <p className="review-source">
                Sumber ulasan: Google Maps — Bromo Hillside
              </p>
            </div>
          </div>
        </div>

        <div className="survey-banner">
          <div className="survey-copy">
            <h3 className="survey-heading">SURVEI KEPUASAN PELANGGAN</h3>
            <p className="survey-desc">
              Penilaian dan saran Anda membantu kami memperbaiki layanan. Waktu
              pengisian ±3–5 menit.
            </p>
          </div>
          <a
            className="survey-cta"
            href={settings.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            ISI SURVEI
          </a>
        </div>
      </div>
    </section>
  );
}