import type { Foto } from "@/lib/store/types";
import { fallbackSeed } from "@/lib/helpers";

type Props = {
  foto: Foto;
  widths?: number[];
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  style?: React.CSSProperties;
};

/** Gambar responsif AVIF → WebP → JPG (srcset/sizes), fallback picsum. */
export default function Picture({
  foto,
  widths,
  sizes,
  className,
  imgClassName,
  priority,
  style,
}: Props) {
  const ws = widths ?? foto.widths ?? [480, 800, 1200];
  const base = `/assets/img/${foto.folder}/`;
  const srcset = (ext: string) =>
    ws.map((w) => `${base}${w}.${ext} ${w}w`).join(", ");
  const fallbackW = ws.includes(800) ? 800 : ws[Math.min(2, ws.length - 1)];
  const seed = `${foto.folder || "hillside"}-${fallbackW}`;

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcset("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcset("webp")} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={imgClassName}
        src={`${base}${fallbackW}.jpg`}
        srcSet={srcset("jpg")}
        sizes={sizes}
        width={foto.width || 800}
        height={foto.height || 447}
        alt={foto.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        style={style}
        onError={(e) => {
          const t = e.currentTarget;
          t.onerror = null;
          t.src = fallbackSeed(seed, 800, 450);
        }}
      />
    </picture>
  );
}