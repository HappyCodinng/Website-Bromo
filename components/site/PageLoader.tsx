"use client";

import { useEffect, useState } from "react";
import { assetUrl } from "@/lib/helpers";
import type { SiteSettings } from "@/lib/store/types";

export default function PageLoader({ settings }: { settings: SiteSettings }) {
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const hideTimer = setTimeout(() => setHidden(true), 1200);
    const goneTimer = setTimeout(() => setGone(true), 2100);
    return () => {
      clearTimeout(hideTimer);
      clearTimeout(goneTimer);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      className={`page-loader${hidden ? " is-hidden" : ""}`}
      aria-label="Memuat halaman"
      role="status"
    >
      <div className="page-loader-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="page-loader-logo"
          src={assetUrl(settings.logo)}
          width="320"
          height="226"
          alt={settings.brand}
          decoding="async"
        />
        <div className="page-loader-line" aria-hidden="true">
          <span className="page-loader-line-bar"></span>
          <span className="page-loader-line-bar"></span>
        </div>
      </div>
    </div>
  );
}