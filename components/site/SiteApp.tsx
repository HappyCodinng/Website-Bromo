"use client";

import { useEffect, useState } from "react";
import type { SiteContent } from "@/lib/store/types";
import type { ViewKey } from "./nav";
import PageLoader from "./PageLoader";
import Header from "./Header";
import BottomNav from "./BottomNav";
import Hero from "./Hero";
import AboutSection from "./AboutSection";
import View360 from "./View360";
import Highlights from "./Highlights";
import Plans from "./Plans";
import Experiences from "./Experiences";
import TicketsSection from "./TicketsSection";
import ProdukSection from "./ProdukSection";
import GallerySection from "./GallerySection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";

export default function SiteApp({ content }: { content: SiteContent }) {
  const [view, setView] = useState<ViewKey>("beranda");
  const [solid, setSolid] = useState(false);
  const [produkFilter, setProdukFilter] = useState("all");

  useEffect(() => {
    if (view !== "beranda") {
      setSolid(true);
      return;
    }
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [view]);

  const switchTo = (id: ViewKey) => {
    setView(id);
    setSolid(id !== "beranda");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goProduk = (category: string) => {
    setProdukFilter(category);
    switchTo("produk");
  };

  return (
    <>
      <PageLoader settings={content.settings} />
      <Header
        solid={solid}
        active={view}
        settings={content.settings}
        nav={content.navbar}
        onNavigate={switchTo}
      />

      <main>
        {/* Beranda */}
        <section
          id="beranda"
          className={`view${view === "beranda" ? " active" : ""}`}
          aria-label="Beranda"
        >
          <Hero slides={content.hero} />
          <AboutSection />
          <View360 />
          <Highlights settings={content.settings} highlights={content.highlights} />
          <Plans plans={content.plans} />
          <Experiences settings={content.settings} experiences={content.experiences} onGoProduk={goProduk} />
        </section>

        {/* Tiket */}
        <TicketsSection
          active={view === "paket"}
          tickets={content.tickets}
          settings={content.settings}
        />

        {/* Paket (katalog produk) */}
        <ProdukSection
          active={view === "produk"}
          paket={content.paket}
          filter={produkFilter}
          settings={content.settings}
          onFilter={setProdukFilter}
        />

        {/* Galeri */}
        <GallerySection
          active={view === "galeri"}
          gallery={content.gallery}
          settings={content.settings}
        />

        {/* Kontak */}
        <ContactSection
          active={view === "kontak"}
          contact={content.contact}
          settings={content.settings}
        />
      </main>

      <Footer footer={content.footer} settings={content.settings} />
      <BottomNav active={view} nav={content.navbar} onNavigate={switchTo} />
    </>
  );
}