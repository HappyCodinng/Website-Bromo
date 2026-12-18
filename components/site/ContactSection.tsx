import type { ReactNode } from "react";
import {
  CupFill,
  HouseFill,
  InstagramFill,
  MailFill,
  PinFill,
  WaFill,
} from "./icons";
import type { ContactConfig, ContactItem, SiteSettings } from "@/lib/store/types";
import { assetUrl } from "@/lib/helpers";

const ICON_MAP: Record<ContactItem["icon"], (p: { width?: number; height?: number }) => ReactNode> = {
  pin: PinFill,
  wa: WaFill,
  email: MailFill,
  instagram: InstagramFill,
  cup: CupFill,
  clock: CupFill,
  home: HouseFill,
};

const DEFAULT_TITLE = "Hubungi Kami";
const DEFAULT_SUBTITLE =
  "Temukan lokasi Bromo Hillside dan kanal reservasi kami.";

type Props = {
  active: boolean;
  contact: ContactConfig;
  settings: SiteSettings;
};

export default function ContactSection({ active, contact, settings }: Props) {
  const items = Array.isArray(contact.items) ? contact.items : [];
  const title = contact.title?.trim() || DEFAULT_TITLE;
  const subtitle = contact.subtitle?.trim() || DEFAULT_SUBTITLE;
  return (
    <section
      id="kontak"
      className={`view${active ? " active" : ""}`}
      aria-label="Kontak"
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

        <div className="contact-info contact-info--wide">
          <div className="contact-info-main">
            <div className="info-card">
              <h3>Informasi Kontak</h3>
              <ul className="info-list info-list--icons">
                {items.map((item) => {
                  const Icon = ICON_MAP[item.icon];
                  const inner = item.href ? (
                    <a
                      className="info-link"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span>{item.value}</span>
                  );
                  return (
                    <li key={item.id}>
                      <span className="info-icon" aria-hidden="true">
                        <Icon />
                      </span>
                      {inner}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="contact-actions">
              <a
                className="btn btn-primary contact-map-btn"
                href={settings.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka di Google Maps <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="map-wrap">
            <iframe
              title="Peta lokasi Bromo Hillside"
              src={settings.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}