import { assetUrl, waLink } from "@/lib/helpers";
import type { FooterConfig, SiteSettings } from "@/lib/store/types";
import { InstagramStroke, MailStroke, WaStroke } from "./icons";

type Props = {
  footer: FooterConfig;
  settings: SiteSettings;
};

export default function Footer({ footer, settings }: Props) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="footer-logo"
            src={assetUrl(settings.logo)}
            width="320"
            height="226"
            alt={settings.brand}
            loading="lazy"
            decoding="async"
          />
          <p className="footer-brand-desc">{footer.desc}</p>
          <ul className="footer-social" aria-label="Media sosial Bromo Hillside">
            <li>
              <a
                className="footer-social-link"
                href={waLink(settings.waNumber)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Bromo Hillside"
              >
                <WaStroke />
              </a>
            </li>
            <li>
              <a
                className="footer-social-link"
                href={footer.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Bromo Hillside"
              >
                <InstagramStroke />
              </a>
            </li>
            <li>
              <a
                className="footer-social-link"
                href={`mailto:${footer.email}`}
                aria-label="Email Bromo Hillside"
              >
                <MailStroke />
              </a>
            </li>
          </ul>
        </div>

        <section className="footer-col" aria-labelledby="footer-visit-title">
          <h2 className="footer-heading" id="footer-visit-title">
            Kunjungi
          </h2>
          <address className="footer-address">
            {footer.address.map((line, i) => (
              <span key={i}>
                {line}
                {i < footer.address.length - 1 ? <br /> : null}
              </span>
            ))}
          </address>
          <p className="footer-meta">
            {footer.meta.map((line, i) => (
              <span key={i}>
                {line}
                {i < footer.meta.length - 1 ? <br /> : null}
              </span>
            ))}
          </p>
        </section>

        <section className="footer-col" aria-labelledby="footer-contact-title">
          <h2 className="footer-heading" id="footer-contact-title">
            Hubungi
          </h2>
          <ul className="footer-contact">
            <li>
              <a href={waLink(settings.waNumber)}>{footer.waDisplay}</a>
            </li>
            <li>
              <a href={`mailto:${footer.email}`}>{footer.email}</a>
            </li>
            <li>
              <a
                href={footer.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                @bromo.hillside
              </a>
            </li>
            <li>
              <a
                className="footer-survey"
                href={footer.surveyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {footer.surveyText} <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </section>
      </div>

      <div className="container footer-bottom">
        <span>
          &copy; {year} {footer.copyright}
        </span>
      </div>
    </footer>
  );
}