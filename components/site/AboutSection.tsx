import Picture from "@/components/Picture";

/* ============================================================
   "Selamat Datang" — konten statis (bukan bagian admin Phase 1).
   ============================================================ */

export default function AboutSection() {
  return (
    <section className="about-section" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <div className="about-copy">
            <h2 id="about-title" className="section-title">
              Selamat Datang di BROMO HILLSIDE
            </h2>
            <p className="about-lede">
              Bromo Hillside menyajikan savana, laut awan, dan Sky Bridge 360°
              dalam satu kunjungan — cocok untuk keluarga, pasangan, maupun
              petualangan bersama teman.
            </p>
            <p>
              Berada di Dusun Jarak Ijo, Ngadas, titik ini menjadi spot favorit
              untuk menyambut sunrise tanpa harus menempuh trekking jauh. View
              deck melingkar, hammock, dan wings kanan-kiri memberi sudut
              pandang berbeda ke kaldera Bromo.
            </p>
            <p>
              Kuliner, penginapan, dan private trip juga tersedia di sini, jadi
              satu hari di Bromo bisa terasa lengkap. Tiket masuk cafe berbeda
              dengan tiket Taman Nasional Bromo.
            </p>
            <ul className="about-points">
              <li>View deck 360°, hammock, dan wings kanan-kiri</li>
              <li>Pemandangan savana &amp; laut awan Gunung Bromo</li>
              <li>Kuliner, penginapan, dan trip jeep dalam satu tempat</li>
            </ul>
          </div>
          <figure className="about-media">
            <Picture
              foto={{
                folder: "skybridge",
                alt: "Sky Bridge 360° Bromo Hillside dengan deck melingkar, savana, dan panorama Gunung Bromo",
                width: 800,
                height: 447,
              }}
              sizes="(max-width: 860px) calc(100vw - 32px), 520px"
              imgClassName="about-img"
            />
            <figcaption>
              Sky Bridge 360° Bromo Hillside — spot favorit menyambut sunrise.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}