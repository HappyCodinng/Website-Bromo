"use client";

import {
  NavContact,
  NavGallery,
  NavHome,
  NavPackage,
  NavTicket,
} from "./icons";
import type { ViewKey } from "./nav";
import type { NavbarConfig } from "@/lib/store/types";
import type { ReactElement } from "react";

const ICONS: Record<ViewKey, (props: { width?: number; height?: number }) => ReactElement> = {
  beranda: NavHome,
  paket: NavTicket,
  produk: NavPackage,
  galeri: NavGallery,
  kontak: NavContact,
};

type Props = {
  active: ViewKey;
  nav: NavbarConfig;
  onNavigate: (id: ViewKey) => void;
};

export default function BottomNav({ active, nav, onNavigate }: Props) {
  const items = nav.items.filter((item) => item.visible !== false);
  return (
    <nav className="bottom-nav" aria-label="Navigasi bawah">
      {items.map((item) => {
        const Icon = ICONS[item.id];
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`bn-item${isActive ? " active" : ""}`}
            onClick={() => onNavigate(item.id)}
            aria-label={item.label}
            aria-current={isActive ? "page" : "false"}
          >
            <span className="bn-icon">
              <Icon />
            </span>
          </button>
        );
      })}
    </nav>
  );
}
