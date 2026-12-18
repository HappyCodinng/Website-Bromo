"use client";

import { WaBrandFill } from "./icons";
import type { ViewKey } from "./nav";
import { assetUrl, waLink } from "@/lib/helpers";
import type { NavbarConfig, SiteSettings } from "@/lib/store/types";

type Props = {
  solid: boolean;
  active: ViewKey;
  settings: SiteSettings;
  nav: NavbarConfig;
  onNavigate: (id: ViewKey) => void;
};

export default function Header({ solid, active, settings, nav, onNavigate }: Props) {
  const items = nav.items.filter((item) => item.visible !== false);
  return (
    <header className={`site-header${solid ? " solid" : ""}`} id="siteHeader">
      <div className="container header-inner">
        <button
          type="button"
          className="brand"
          onClick={() => onNavigate("beranda")}
          aria-label={`${settings.brand} - Beranda`}
        >
          <span className="brand-icon" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="brand-mark"
              src={assetUrl(settings.logo)}
              width="320"
              height="226"
              alt=""
              decoding="async"
            />
          </span>
        </button>

        <nav className="top-nav" aria-label="Navigasi utama">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link${active === item.id ? " active" : ""}`}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <a
          className="btn header-cta"
          id="headerCta"
          href={waLink(settings.waNumber)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WaBrandFill width={16} height={16} />
          {nav.ctaLabel || "Hubungi Sekarang"}
        </a>
      </div>
    </header>
  );
}