"use client";

import { useEffect, useRef, useState } from "react";
import type { HeroSlide } from "@/lib/store/types";
import Picture from "@/components/Picture";

type Props = {
  slides: HeroSlide[];
};

export default function Hero({ slides }: Props) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const count = slides.length;

  const stop = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const start = () => {
    stop();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, 6000);
  };

  useEffect(() => {
    start();
    const onVis = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVis);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  const goTo = (i: number) => {
    setIndex((i + count) % count);
    start();
  };

  if (count === 0) return null;

  return (
    <section
      className="hero-slider"
      id="heroSlider"
      aria-roledescription="carousel"
      aria-label="Sorotan produk Bromo Hillside"
      onMouseEnter={stop}
      onMouseLeave={start}
    >
      {slides.map((slide, i) => {
        const active = i === index;
        const isTrip = slide.id === "trip";
        return (
          <div
            key={slide.id}
            className={`hero-slide${active ? " active" : ""}${
              isTrip ? " hero-slide-trip" : ""
            }`}
          >
            <Picture
              foto={slide.foto}
              sizes="100vw"
              priority={i === 0}
              imgClassName="hero-slide-img"
            />
            <div className="hero-overlay"></div>
            <div className="hero-content">
              <h1 className="hero-title">
                <span className="hero-title-top">{slide.titleTop}</span>
                <span className="hero-title-main">{slide.titleMain}</span>
              </h1>
              <p className="hero-sub">{slide.subtitle}</p>
            </div>
          </div>
        );
      })}

      <button
        type="button"
        className="hero-arrow prev"
        id="heroPrev"
        aria-label="Slide sebelumnya"
        onClick={() => goTo(index - 1)}
      >
        &#10094;
      </button>
      <button
        type="button"
        className="hero-arrow next"
        id="heroNext"
        aria-label="Slide berikutnya"
        onClick={() => goTo(index + 1)}
      >
        &#10095;
      </button>
      <div className="hero-dots" id="heroDots">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Ke slide ${i + 1}`}
            className={i === index ? "active" : ""}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}