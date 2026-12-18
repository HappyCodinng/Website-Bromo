import { ArrowRotate } from "./icons";

/* ============================================================
   View 360° — pratinjau tur interaktif (statis).
   Link ke /AksesTur.html (viewer WebGL 360° statis).
   ============================================================ */

export default function View360() {
  return (
    <section className="view360-section" aria-labelledby="view360-title">
      <div className="container view360-layout">
        <div className="view360-orb">
          <div className="view360-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="view360-img"
              src="/assets/img/tiny-planet/tiny-planet.webp"
              width="480"
              height="480"
              alt="Pratinjau tiny planet 360° Bromo Hillside: pegunungan, savana, fasilitas wisata, dan penginapan modern dari ketinggian 2.400 mdpl"
              loading="lazy"
              decoding="async"
              onError={(e) => {
                const t = e.currentTarget;
                t.onerror = null;
                t.src = "/assets/img/tiny-planet/520.jpg";
              }}
            />
          </div>
        </div>
        <div className="view360-copy">
          <span className="view360-eyebrow">VIEW 360</span>
          <h2 id="view360-title" className="view360-title">
            Lihat dulu, sebelum melangkah.
          </h2>
          <p className="view360-desc">
            Jelajahi Bromo Hillside dari sudut pandang mana pun, dan rasakan
            tiap sudutnya dari dalam lewat 360° Interactive Tour kami.
          </p>
          <a className="view360-cta" href="/AksesTur.html">
            <ArrowRotate />
            <span>MULAI TUR 360°</span>
          </a>
        </div>
      </div>
    </section>
  );
}