"use client";

import { useState, type ReactNode } from "react";
import type {
  ContactConfig,
  ContactItem,
  ExperienceCard,
  ExperiencesConfig,
  FooterConfig,
  Foto,
  GalleryConfig,
  GalleryItem,
  HeroSlide,
  HighlightItem,
  HighlightsConfig,
  NavItemConfig,
  NavbarConfig,
  PaketConfig,
  PlanItem,
  PlansConfig,
  ProdukItem,
  ProdukKategori,
  SectionKey,
  SiteSettings,
  Ticket,
  TicketsConfig,
  ViewKey,
} from "@/lib/store/types";
import { assetUrl, sanitizeFolder } from "@/lib/helpers";

/* ============================================================
   Editor section CMS — form terstruktur per tipe konten.
   ============================================================ */

/* ---------- Field primitives ---------- */

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="admin-field">
      <label>{label}</label>
      {children}
      {hint ? <div className="admin-hint">{hint}</div> : null}
    </div>
  );
}

function Text({
  label,
  value,
  onChange,
  onBlur,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  hint?: string;
}) {
  return (
    <Field label={label} hint={hint}>
      <input
        className="admin-input"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
      />
    </Field>
  );
}

function Num({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  hint?: string;
}) {
  return (
    <Field label={label} hint={hint}>
      <input
        className="admin-input"
        type="number"
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </Field>
  );
}

function Area({
  label,
  value,
  onChange,
  hint,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
  rows?: number;
}) {
  return (
    <Field label={label} hint={hint}>
      <textarea
        className="admin-textarea"
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <Field label={label}>
      <select
        className="admin-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

function Check({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
  hint?: string;
}) {
  return (
    <div className="admin-field">
      <label className="admin-check">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span>{label}</span>
      </label>
      {hint ? <div className="admin-hint">{hint}</div> : null}
    </div>
  );
}

function Lines({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
  hint?: string;
}) {
  return (
    <Field label={label} hint={hint}>
      <textarea
        className="admin-textarea"
        rows={4}
        value={Array.isArray(value) ? value.join("\n") : ""}
        onChange={(e) => onChange(e.target.value.split("\n"))}
      />
    </Field>
  );
}

function StringList({
  label,
  value,
  onChange,
  hint,
  addLabel = "+ Tambah",
  placeholder,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
  hint?: string;
  addLabel?: string;
  placeholder?: string;
}) {
  const items = Array.isArray(value) ? value : [];

  const update = (i: number, text: string) => {
    const copy = items.slice();
    copy[i] = text;
    onChange(copy);
  };
  const remove = (i: number) => onChange(items.filter((_, idx) => idx !== i));
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const copy = items.slice();
    [copy[i], copy[j]] = [copy[j], copy[i]];
    onChange(copy);
  };

  return (
    <Field label={label} hint={hint}>
      {items.map((item, i) => (
        <div className="admin-list-row" key={i}>
          <span className="admin-list-idx">{i + 1}</span>
          <input
            className="admin-input"
            type="text"
            value={item}
            placeholder={placeholder}
            onChange={(e) => update(i, e.target.value)}
          />
          <div className="admin-list-actions">
            <button
              type="button"
              className="admin-btn admin-btn-sm"
              onClick={() => move(i, -1)}
              disabled={i === 0}
              title="Naik"
            >
              ↑
            </button>
            <button
              type="button"
              className="admin-btn admin-btn-sm"
              onClick={() => move(i, 1)}
              disabled={i === items.length - 1}
              title="Turun"
            >
              ↓
            </button>
            <button
              type="button"
              className="admin-btn admin-btn-sm admin-btn-danger"
              onClick={() => remove(i)}
              title="Hapus"
            >
              Hapus
            </button>
          </div>
        </div>
      ))}
      {items.length === 0 ? (
        <div className="admin-hint" style={{ marginBottom: 8 }}>
          Belum ada isi.
        </div>
      ) : null}
      <button
        type="button"
        className="admin-btn"
        onClick={() => onChange([...items, ""])}
      >
        {addLabel}
      </button>
    </Field>
  );
}

function ImageField({
  label,
  value,
  onChange,
  kind,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  kind: "logo" | "favicon";
  hint?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const upload = async (file: File) => {
    setBusy(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("kind", kind);
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const json = await res.json();
      if (res.ok && json.path) {
        setPreview(assetUrl(json.path) + "?v=" + Date.now());
        onChange(json.path);
      } else {
        setError(json?.error || "Gagal mengunggah.");
      }
    } catch {
      setError("Terjadi kesalahan jaringan.");
    } finally {
      setBusy(false);
    }
  };

  const src = preview ?? assetUrl(value);

  return (
    <Field label={label} hint={hint}>
      <div className="admin-upload">
        <span className="admin-upload-preview">
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt="" />
          ) : (
            <span className="admin-upload-empty">Belum ada</span>
          )}
        </span>
        <label className="admin-btn admin-btn-sm">
          {busy ? "Mengompres…" : "Pilih Gambar"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            hidden
            disabled={busy}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) upload(f);
              e.target.value = "";
            }}
          />
        </label>
      </div>
      {error ? (
        <div className="admin-hint" style={{ color: "#c0392b" }}>
          {error}
        </div>
      ) : null}
    </Field>
  );
}

function FolderUpload({
  foto,
  label = "Ganti gambar (upload)",
  onFolder,
}: {
  foto: Foto;
  label?: string;
  onFolder?: (folder: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [version, setVersion] = useState(0);
  const [brokenSrc, setBrokenSrc] = useState<string | null>(null);

  const hasFolder = foto.folder.trim().length > 0;
  const safeFolder = hasFolder && /^[A-Za-z0-9_-]+$/.test(foto.folder);
  const ws = foto.widths ?? [480, 800, 1200, 1600, 2000];
  const previewW = ws.includes(800) ? 800 : ws[0] ?? foto.width ?? 800;
  const src = safeFolder
    ? `/assets/img/${foto.folder}/${previewW}.webp?v=${version}`
    : "";
  const showPreview = Boolean(src) && brokenSrc !== src;

  const upload = async (file: File) => {
    setBusy(true);
    setError(null);
    setDone(null);
    try {
      const fd = new FormData();
      fd.append("kind", "hero");
      fd.append("folder", foto.folder);
      fd.append("width", String(foto.width || 1600));
      fd.append("height", String(foto.height || 893));
      fd.append("widths", ws.join(","));
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (res.ok && json.ok) {
        // Server merapikan nama folder; simpan hasilnya agar data ikut benar.
        const saved = typeof json.folder === "string" ? json.folder : foto.folder;
        if (saved !== foto.folder) onFolder?.(saved);
        setVersion((v) => v + 1);
        setBrokenSrc(null);
        setDone(
          `Folder "${saved}" siap: ${json.count} file gambar dibuat ulang (AVIF/WebP/JPG, rasio tetap).`
        );
      } else {
        setError(json?.error || "Gagal mengunggah.");
      }
    } catch {
      setError("Terjadi kesalahan jaringan.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Field
      label={label}
      hint='Mendukung JPG/PNG/WebP/AVIF. Folder kosong = otomatis dibuat dari nama file. Semua ukuran (AVIF/WebP/JPG) dibuat ulang dengan rasio lebar:tinggi tetap.'
    >
      <div className="admin-upload">
        <span className="admin-upload-preview">
          {showPreview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt=""
              onError={() => setBrokenSrc(src)}
              onLoad={() => setBrokenSrc(null)}
            />
          ) : (
            <span className="admin-upload-empty">
              {!hasFolder
                ? "Folder otomatis dibuat"
                : !safeFolder
                  ? "Nama folder belum valid"
                  : "Belum ada gambar di folder ini"}
            </span>
          )}
        </span>
        <label className="admin-btn admin-btn-sm">
          {busy ? "Memproses…" : "Pilih Gambar"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            hidden
            disabled={busy}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) upload(f);
              e.target.value = "";
            }}
          />
        </label>
      </div>
      {error ? (
        <div className="admin-hint" style={{ color: "#c0392b" }}>
          {error}
        </div>
      ) : null}
      {done ? (
        <div className="admin-hint" style={{ color: "#1e7d32" }}>
          {done}
        </div>
      ) : null}
    </Field>
  );
}

function FotoFields({
  foto,
  onChange,
  upload = false,
  uploadLabel,
}: {
  foto: Foto;
  onChange: (f: Foto) => void;
  /** Tampilkan kolom upload gambar (menimpa folder gambar). */
  upload?: boolean;
  /** Label tombol upload (default "Ganti gambar (upload)"). */
  uploadLabel?: string;
}) {
  const set = (patch: Partial<Foto>) => onChange({ ...foto, ...patch });
  return (
    <div style={{ borderTop: "1px solid var(--a-border)", paddingTop: 12, marginTop: 4 }}>
      {upload ? (
        <FolderUpload
          foto={foto}
          label={uploadLabel}
          onFolder={(folder) => set({ folder })}
        />
      ) : null}
      <div className="admin-row">
        <Text
          label="Folder gambar"
          value={foto.folder}
          onChange={(v) => set({ folder: v })}
          onBlur={() => {
            const clean = sanitizeFolder(foto.folder);
            if (clean !== foto.folder) set({ folder: clean });
          }}
          hint="mis. skybridge — boleh kosong, folder otomatis dari nama file (spasi jadi -)"
        />
        <Text label="Alt teks" value={foto.alt} onChange={(v) => set({ alt: v })} />
      </div>
      <div className="admin-row-3">
        <Num label="Lebar (px)" value={foto.width} onChange={(v) => set({ width: v })} />
        <Num label="Tinggi (px)" value={foto.height} onChange={(v) => set({ height: v })} />
        <Text
          label="Widths (srcset)"
          value={(foto.widths ?? []).join(", ")}
          onChange={(v) =>
            set({
              widths: v
                .split(",")
                .map((s) => Number(s.trim()))
                .filter((n) => !Number.isNaN(n)),
            })
          }
          hint="pisah koma: 480, 800, 1200"
        />
      </div>
      <div className="admin-row">
        <Text
          label="Posisi (object-position)"
          value={foto.pos ?? ""}
          onChange={(v) => set({ pos: v || undefined })}
          hint="mis. 50% 45%"
        />
        <Text
          label="Posisi terbuka"
          value={foto.posOpen ?? ""}
          onChange={(v) => set({ posOpen: v || undefined })}
          hint="opsional"
        />
      </div>
    </div>
  );
}

/* ---------- Repeater ---------- */

function Repeater<T>({
  items,
  onChange,
  makeItem,
  label,
  render,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  makeItem: () => T;
  label: string;
  render: (
    item: T,
    setItem: (next: T) => void,
    remove: () => void,
    index: number
  ) => ReactNode;
}) {
  const update = (i: number, next: T) => {
    const copy = items.slice();
    copy[i] = next;
    onChange(copy);
  };
  const remove = (i: number) => onChange(items.filter((_, idx) => idx !== i));
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const copy = items.slice();
    [copy[i], copy[j]] = [copy[j], copy[i]];
    onChange(copy);
  };

  return (
    <div>
      {items.map((item, i) => (
        <div className="admin-item" key={i}>
          <div className="admin-item-head">
            <div className="admin-item-title">
              <span className="idx">{i + 1}</span>
              {label}
            </div>
            <div className="admin-item-actions">
              <button
                type="button"
                className="admin-btn admin-btn-sm"
                onClick={() => move(i, -1)}
                disabled={i === 0}
                title="Naik"
              >
                ↑
              </button>
              <button
                type="button"
                className="admin-btn admin-btn-sm"
                onClick={() => move(i, 1)}
                disabled={i === items.length - 1}
                title="Turun"
              >
                ↓
              </button>
              <button
                type="button"
                className="admin-btn admin-btn-sm admin-btn-danger"
                onClick={() => remove(i)}
                title="Hapus"
              >
                Hapus
              </button>
            </div>
          </div>
          {render(item, (next) => update(i, next), () => remove(i), i)}
        </div>
      ))}
      <button type="button" className="admin-btn" onClick={() => onChange([...items, makeItem()])}>
        + Tambah {label}
      </button>
    </div>
  );
}

/* ---------- Section editors ---------- */

function SettingsEditor({
  value,
  onChange,
}: {
  value: SiteSettings;
  onChange: (v: SiteSettings) => void;
}) {
  const set = (patch: Partial<SiteSettings>) => onChange({ ...value, ...patch });
  return (
    <div className="admin-panel">
      <h3>Identitas &amp; tautan</h3>
      <div className="admin-row">
        <Text label="Nama brand" value={value.brand} onChange={(v) => set({ brand: v })} />
        <Text
          label="Title"
          value={value.title ?? ""}
          onChange={(v) => set({ title: v })}
          hint="judul setelah nama brand (tab browser)"
        />
      </div>
      <Text
        label="Nomor WhatsApp"
        value={value.waNumber}
        onChange={(v) => set({ waNumber: v })}
        hint="format: 08xxx (contoh 08113038084)"
      />
      <Area
        label="Tagline"
        value={value.tagline}
        onChange={(v) => set({ tagline: v })}
      />
      <ImageField
        label="Favicon"
        value={value.favicon}
        kind="favicon"
        onChange={(v) => set({ favicon: v })}
        hint="Mendukung JPG/PNG/WebP/AVIF — otomatis diubah ke PNG 64px."
      />
    </div>
  );
}

const newSlide = (): HeroSlide => ({
  id: `slide-${Date.now()}`,
  foto: { folder: "", alt: "", width: 1600, height: 893, widths: [480, 800, 1200, 1600, 2000] },
  titleTop: "",
  titleMain: "",
  subtitle: "",
});

function HeroEditor({
  value,
  onChange,
}: {
  value: HeroSlide[];
  onChange: (v: HeroSlide[]) => void;
}) {
  return (
    <div className="admin-panel">
      <h3>Slide hero</h3>
      <Repeater
        items={value}
        onChange={onChange}
        makeItem={newSlide}
        label="Slide"
        render={(slide, set) => (
          <>
            <div className="admin-row">
              <Text label="ID" value={slide.id} onChange={(v) => set({ ...slide, id: v })} />
              <Text label="Judul atas" value={slide.titleTop} onChange={(v) => set({ ...slide, titleTop: v })} />
            </div>
            <Text label="Judul utama" value={slide.titleMain} onChange={(v) => set({ ...slide, titleMain: v })} />
            <Area label="Subtitle" value={slide.subtitle} onChange={(v) => set({ ...slide, subtitle: v })} />
            <FotoFields foto={slide.foto} onChange={(foto) => set({ ...slide, foto })} upload uploadLabel="Ganti background (upload)" />
          </>
        )}
      />
    </div>
  );
}

const newHighlight = (): HighlightItem => ({
  foto: { folder: "", alt: "", width: 800, height: 447, widths: [480, 800, 1200] },
  title: "",
  desc: "",
});

function HighlightsEditor({
  value,
  onChange,
}: {
  value: HighlightsConfig;
  onChange: (v: HighlightsConfig) => void;
}) {
  const set = (patch: Partial<HighlightsConfig>) => onChange({ ...value, ...patch });
  return (
    <div className="admin-panel">
      <h3>Kenapa Pilih Bromo Hillside</h3>
      <Text
        label="Judul section"
        value={value.title ?? ""}
        onChange={(v) => set({ title: v })}
      />
      <Area
        label="Subjudul"
        value={value.subtitle ?? ""}
        onChange={(v) => set({ subtitle: v })}
        rows={2}
      />
      <Repeater
        items={Array.isArray(value.items) ? value.items : []}
        onChange={(items) => set({ items })}
        makeItem={newHighlight}
        label="Kartu"
        render={(h, setItem) => (
          <>
            <Text label="Judul kartu" value={h.title} onChange={(v) => setItem({ ...h, title: v })} />
            <Area label="Deskripsi" value={h.desc} onChange={(v) => setItem({ ...h, desc: v })} rows={2} />
            <FotoFields
              foto={h.foto}
              onChange={(foto) => setItem({ ...h, foto })}
              upload
              uploadLabel="Ganti gambar kartu (upload)"
            />
          </>
        )}
      />
    </div>
  );
}

const newPlan = (): PlanItem => ({
  foto: { folder: "", alt: "", width: 800, height: 447, widths: [480, 800, 1200] },
  label: "",
  amount: "",
  per: "",
  desc: "",
  features: [],
  featured: false,
});

function PlansEditor({
  value,
  onChange,
}: {
  value: PlansConfig;
  onChange: (v: PlansConfig) => void;
}) {
  const set = (patch: Partial<PlansConfig>) => onChange({ ...value, ...patch });
  return (
    <div className="admin-panel">
      <h3>Fasilitas, Harga &amp; Aktivitas</h3>
      <Text
        label="Judul section"
        value={value.title ?? ""}
        onChange={(v) => set({ title: v })}
      />
      <Area
        label="Subjudul"
        value={value.subtitle ?? ""}
        onChange={(v) => set({ subtitle: v })}
        rows={2}
      />
      <Repeater
        items={Array.isArray(value.items) ? value.items : []}
        onChange={(items) => set({ items })}
        makeItem={newPlan}
        label="Kartu"
        render={(p, setItem) => (
          <>
            <div className="admin-row">
              <Text label="Label" value={p.label} onChange={(v) => setItem({ ...p, label: v })} />
              <Text
                label="Angka / harga utama"
                value={p.amount}
                onChange={(v) => setItem({ ...p, amount: v })}
                hint='mis. "Rp 25rb" atau "360°"'
              />
            </div>
            <div className="admin-row">
              <Text
                label="Keterangan harga"
                value={p.per}
                onChange={(v) => setItem({ ...p, per: v })}
                hint='mis. "mulai / orang"'
              />
              <Check
                label="Kartu unggulan (disorot)"
                value={Boolean(p.featured)}
                onChange={(v) => setItem({ ...p, featured: v })}
              />
            </div>
            <Area
              label="Deskripsi"
              value={p.desc}
              onChange={(v) => setItem({ ...p, desc: v })}
              rows={2}
            />
            <StringList
              label="Fitur"
              value={p.features ?? []}
              onChange={(features) => setItem({ ...p, features })}
              hint="Tambah, ubah, hapus, atau geser urutan tiap fitur."
              addLabel="+ Tambah fitur"
              placeholder="mis. View deck lantai 3 & spot wings"
            />
            <FotoFields
              foto={p.foto}
              onChange={(foto) => setItem({ ...p, foto })}
              upload
              uploadLabel="Ganti gambar kartu (upload)"
            />
          </>
        )}
      />
    </div>
  );
}

const newExperience = (): ExperienceCard => ({
  foto: { folder: "", alt: "", width: 800, height: 447, widths: [480, 800, 1200] },
  pos: "50% 45%",
  posOpen: "50% 42%",
  index: "",
  vertical: "",
  title: "",
  desc: "",
  category: "",
});

function ExperiencesEditor({
  value,
  onChange,
}: {
  value: ExperiencesConfig;
  onChange: (v: ExperiencesConfig) => void;
}) {
  const set = (patch: Partial<ExperiencesConfig>) => onChange({ ...value, ...patch });
  return (
    <div className="admin-panel">
      <h3>Momen yang Menanti di Atas Awan</h3>
      <Text
        label="Teks kecil di atas judul"
        value={value.kicker ?? ""}
        onChange={(v) => set({ kicker: v })}
      />
      <Text
        label="Judul section"
        value={value.title ?? ""}
        onChange={(v) => set({ title: v })}
      />
      <Repeater
        items={Array.isArray(value.items) ? value.items : []}
        onChange={(items) => set({ items })}
        makeItem={newExperience}
        label="Kartu"
        render={(card, setItem) => (
          <>
            <div className="admin-row">
              <Text
                label="Nomor"
                value={card.index}
                onChange={(v) => setItem({ ...card, index: v })}
                hint='mis. "01"'
              />
              <Text
                label="Judul kartu"
                value={card.title}
                onChange={(v) => setItem({ ...card, title: v })}
              />
            </div>
            <Text
              label="Teks vertikal (opsional)"
              value={card.vertical ?? ""}
              onChange={(v) => setItem({ ...card, vertical: v })}
              hint="tulisan vertikal di sisi kartu, mis. MENU BUFFET"
            />
            <Area
              label="Deskripsi"
              value={card.desc}
              onChange={(v) => setItem({ ...card, desc: v })}
              rows={3}
            />
            <div className="admin-row">
              <Text
                label="Kategori (tujuan tombol Detail)"
                value={card.category}
                onChange={(v) => setItem({ ...card, category: v })}
                hint="harus sama dengan nama kategori di Paket, mis. Menu Buffet"
              />
              <Text
                label="Posisi crop (object-position)"
                value={card.pos}
                onChange={(v) => setItem({ ...card, pos: v })}
                hint="mis. 50% 45%"
              />
            </div>
            <Text
              label="Posisi crop saat kartu terbuka"
              value={card.posOpen}
              onChange={(v) => setItem({ ...card, posOpen: v })}
              hint="mis. 50% 40%"
            />
            <FotoFields
              foto={card.foto}
              onChange={(foto) => setItem({ ...card, foto })}
              upload
              uploadLabel="Ganti gambar kartu (upload)"
            />
          </>
        )}
      />
    </div>
  );
}

const newTicket = (): Ticket => ({
  id: `ticket-${Date.now()}`,
  nama: "",
  kategori: "Tiket Masuk",
  harga: 0,
  badge: "",
  foto: { folder: "", alt: "", width: 800, height: 597 },
  detail: [],
});

function TicketsEditor({
  value,
  onChange,
}: {
  value: TicketsConfig;
  onChange: (v: TicketsConfig) => void;
}) {
  const set = (patch: Partial<TicketsConfig>) => onChange({ ...value, ...patch });
  return (
    <div className="admin-panel">
      <h3>Tiket masuk</h3>
      <Text
        label="Judul section"
        value={value.title ?? ""}
        onChange={(v) => set({ title: v })}
      />
      <Area
        label="Subjudul"
        value={value.subtitle ?? ""}
        onChange={(v) => set({ subtitle: v })}
        rows={2}
      />
      <Repeater
        items={Array.isArray(value.items) ? value.items : []}
        onChange={(items) => set({ items })}
        makeItem={newTicket}
        label="Tiket"
        render={(t, set) => (
          <>
            <div className="admin-row">
              <Text label="ID" value={t.id} onChange={(v) => set({ ...t, id: v })} />
              <Text label="Nama" value={t.nama} onChange={(v) => set({ ...t, nama: v })} />
            </div>
            <div className="admin-row-3">
              <Text label="Kategori" value={t.kategori} onChange={(v) => set({ ...t, kategori: v })} />
              <Num label="Harga (Rp)" value={t.harga} onChange={(v) => set({ ...t, harga: v })} />
              <Text label="Badge" value={t.badge ?? ""} onChange={(v) => set({ ...t, badge: v })} />
            </div>
            <StringList
              label="Detail tiket"
              value={t.detail ?? []}
              onChange={(v) => set({ ...t, detail: v })}
              hint="Tambah, ubah, hapus, atau geser urutan tiap poin."
              addLabel="+ Tambah detail"
              placeholder="mis. Welcome drink & snack"
            />
            <FotoFields foto={t.foto} onChange={(foto) => set({ ...t, foto })} upload />
          </>
        )}
      />
    </div>
  );
}

const newProdukItem = (): ProdukItem => ({
  nama: "",
  hargaUtama: "",
  hargaSub: "",
  ket: "",
});

const newKategori = (): ProdukKategori => ({
  id: `paket-${Date.now()}`,
  kategori: "",
  note: "",
  foto: { folder: "", alt: "", width: 800, height: 447, widths: [480, 800, 1200, 1600, 2000] },
  items: [],
});

function PaketEditor({
  value,
  onChange,
}: {
  value: PaketConfig;
  onChange: (v: PaketConfig) => void;
}) {
  const set = (patch: Partial<PaketConfig>) => onChange({ ...value, ...patch });
  return (
    <div className="admin-panel">
      <h3>Kategori paket</h3>
      <Text
        label="Judul section"
        value={value.title ?? ""}
        onChange={(v) => set({ title: v })}
      />
      <Area
        label="Subjudul"
        value={value.subtitle ?? ""}
        onChange={(v) => set({ subtitle: v })}
        rows={2}
      />
      <Repeater
        items={Array.isArray(value.items) ? value.items : []}
        onChange={(items) => set({ items })}
        makeItem={newKategori}
        label="Kategori"
        render={(cat, set) => (
          <>
            <div className="admin-row">
              <Text label="ID" value={cat.id} onChange={(v) => set({ ...cat, id: v })} />
              <Text label="Kategori" value={cat.kategori} onChange={(v) => set({ ...cat, kategori: v })} />
            </div>
            <Text label="Catatan" value={cat.note ?? ""} onChange={(v) => set({ ...cat, note: v })} />
            <FotoFields foto={cat.foto} onChange={(foto) => set({ ...cat, foto })} upload />
            <h4 style={{ margin: "8px 0 12px", fontSize: 13 }}>Item</h4>
            <Repeater
              items={cat.items}
              onChange={(items) => set({ ...cat, items })}
              makeItem={newProdukItem}
              label="Item"
              render={(it, setIt) => (
                <div className="admin-row-3">
                  <Text label="Nama" value={it.nama} onChange={(v) => setIt({ ...it, nama: v })} />
                  <Text label="Harga utama" value={it.hargaUtama} onChange={(v) => setIt({ ...it, hargaUtama: v })} />
                  <Text label="Harga sub" value={it.hargaSub ?? ""} onChange={(v) => setIt({ ...it, hargaSub: v })} />
                  <div style={{ gridColumn: "1 / -1" }}>
                    <Text label="Keterangan" value={it.ket ?? ""} onChange={(v) => setIt({ ...it, ket: v })} />
                  </div>
                </div>
              )}
            />
          </>
        )}
      />
    </div>
  );
}

const newGalleryItem = (): GalleryItem => ({
  id: `galeri-${Date.now()}`,
  foto: { folder: "", alt: "", width: 800, height: 447, widths: [480, 800, 1200] },
  caption: "",
});

function GalleryEditor({
  value,
  onChange,
}: {
  value: GalleryConfig;
  onChange: (v: GalleryConfig) => void;
}) {
  const set = (patch: Partial<GalleryConfig>) => onChange({ ...value, ...patch });
  return (
    <div className="admin-panel">
      <h3>Item galeri</h3>
      <Text
        label="Judul section"
        value={value.title ?? ""}
        onChange={(v) => set({ title: v })}
      />
      <Area
        label="Subjudul"
        value={value.subtitle ?? ""}
        onChange={(v) => set({ subtitle: v })}
        rows={2}
      />
      <Repeater
        items={Array.isArray(value.items) ? value.items : []}
        onChange={(items) => set({ items })}
        makeItem={newGalleryItem}
        label="Gambar"
        render={(g, set) => (
          <>
            <div className="admin-row">
              <Text label="ID" value={g.id} onChange={(v) => set({ ...g, id: v })} />
              <Text label="Caption" value={g.caption ?? ""} onChange={(v) => set({ ...g, caption: v })} />
            </div>
            <FotoFields foto={g.foto} onChange={(foto) => set({ ...g, foto })} upload />
          </>
        )}
      />
    </div>
  );
}

const ICON_OPTIONS: { value: ContactItem["icon"]; label: string }[] = [
  { value: "pin", label: "Lokasi (pin)" },
  { value: "wa", label: "WhatsApp" },
  { value: "email", label: "Email" },
  { value: "instagram", label: "Instagram" },
  { value: "cup", label: "Cafe (cup)" },
  { value: "home", label: "Penginapan (home)" },
];

const newContact = (): ContactItem => ({
  id: `kontak-${Date.now()}`,
  icon: "pin",
  label: "",
  value: "",
  href: "",
});

function ContactEditor({
  value,
  onChange,
}: {
  value: ContactConfig;
  onChange: (v: ContactConfig) => void;
}) {
  const set = (patch: Partial<ContactConfig>) => onChange({ ...value, ...patch });
  return (
    <div className="admin-panel">
      <h3>Item kontak</h3>
      <Text
        label="Judul section"
        value={value.title ?? ""}
        onChange={(v) => set({ title: v })}
      />
      <Area
        label="Subjudul"
        value={value.subtitle ?? ""}
        onChange={(v) => set({ subtitle: v })}
        rows={2}
      />
      <Repeater
        items={Array.isArray(value.items) ? value.items : []}
        onChange={(items) => set({ items })}
        makeItem={newContact}
        label="Kontak"
        render={(c, set) => (
          <>
            <div className="admin-row">
              <Select
                label="Ikon"
                value={c.icon}
                onChange={(v) => set({ ...c, icon: v as ContactItem["icon"] })}
                options={ICON_OPTIONS}
              />
              <Text label="Label" value={c.label} onChange={(v) => set({ ...c, label: v })} />
            </div>
            <Text label="Nilai" value={c.value} onChange={(v) => set({ ...c, value: v })} />
            <Text
              label="Link (opsional)"
              value={c.href ?? ""}
              onChange={(v) => set({ ...c, href: v })}
              hint="mis. https://wa.me/628113038084 atau mailto:..."
            />
          </>
        )}
      />
    </div>
  );
}

function FooterEditor({
  value,
  onChange,
}: {
  value: FooterConfig;
  onChange: (v: FooterConfig) => void;
}) {
  const set = (patch: Partial<FooterConfig>) => onChange({ ...value, ...patch });
  return (
    <div className="admin-panel">
      <h3>Footer</h3>
      <Area label="Deskripsi brand" value={value.desc} onChange={(v) => set({ desc: v })} />
      <div className="admin-row">
        <Text label="Instagram URL" value={value.instagramUrl} onChange={(v) => set({ instagramUrl: v })} />
        <Text label="Email" value={value.email} onChange={(v) => set({ email: v })} />
      </div>
      <div className="admin-row">
        <Text label="Tampilan WhatsApp" value={value.waDisplay} onChange={(v) => set({ waDisplay: v })} />
        <Text label="Survei (teks tombol)" value={value.surveyText} onChange={(v) => set({ surveyText: v })} />
      </div>
      <Text label="URL survei" value={value.surveyUrl} onChange={(v) => set({ surveyUrl: v })} />
      <Lines
        label="Alamat (satu baris per baris)"
        value={value.address}
        onChange={(v) => set({ address: v })}
      />
      <Lines
        label="Info tambahan (mis. ketinggian & koordinat)"
        value={value.meta}
        onChange={(v) => set({ meta: v })}
      />
      <Text
        label="Hak cipta (tanpa tahun)"
        value={value.copyright}
        onChange={(v) => set({ copyright: v })}
      />
    </div>
  );
}

const NAV_VIEW_LABELS: Record<ViewKey, string> = {
  beranda: "Beranda",
  paket: "Tiket",
  produk: "Paket",
  galeri: "Galeri",
  kontak: "Kontak",
};

function NavbarEditor({
  value,
  onChange,
}: {
  value: NavbarConfig;
  onChange: (v: NavbarConfig) => void;
}) {
  const set = (patch: Partial<NavbarConfig>) => onChange({ ...value, ...patch });
  const items = Array.isArray(value.items) ? value.items : [];
  const update = (i: number, next: NavItemConfig) => {
    const copy = items.slice();
    copy[i] = next;
    set({ items: copy });
  };
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const copy = items.slice();
    [copy[i], copy[j]] = [copy[j], copy[i]];
    set({ items: copy });
  };

  return (
    <div className="admin-panel">
      <h3>Navbar</h3>
      <Text
        label="Teks tombol CTA"
        value={value.ctaLabel ?? ""}
        onChange={(v) => set({ ctaLabel: v })}
        hint='Tombol di sisi kanan header, mis. "Hubungi Sekarang"'
      />
      <Field
        label="Item menu"
        hint="Atur label, urutan (↑/↓), dan tampil/sembunyi. Item tersembunyi juga hilang dari tab bawah (mobile)."
      >
        {items.map((item, i) => (
          <div className="admin-item" key={item.id}>
            <div className="admin-item-head">
              <div className="admin-item-title">
                <span className="idx">{i + 1}</span>
                {NAV_VIEW_LABELS[item.id] ?? item.id}
              </div>
              <div className="admin-item-actions">
                <button
                  type="button"
                  className="admin-btn admin-btn-sm"
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                  title="Naik"
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="admin-btn admin-btn-sm"
                  onClick={() => move(i, 1)}
                  disabled={i === items.length - 1}
                  title="Turun"
                >
                  ↓
                </button>
              </div>
            </div>
            <div className="admin-row">
              <Text
                label="Label"
                value={item.label}
                onChange={(v) => update(i, { ...item, label: v })}
              />
              <Check
                label="Tampilkan"
                value={item.visible !== false}
                onChange={(v) => update(i, { ...item, visible: v })}
              />
            </div>
          </div>
        ))}
      </Field>
    </div>
  );
}

/* ---------- Dispatcher ---------- */

function renderEditor(
  section: SectionKey,
  value: unknown,
  onChange: (v: unknown) => void
): ReactNode {
  switch (section) {
    case "settings":
      return <SettingsEditor value={value as SiteSettings} onChange={onChange} />;
    case "navbar":
      return <NavbarEditor value={value as NavbarConfig} onChange={onChange} />;
    case "hero":
      return <HeroEditor value={value as HeroSlide[]} onChange={onChange} />;
    case "highlights":
      return <HighlightsEditor value={value as HighlightsConfig} onChange={onChange} />;
    case "plans":
      return <PlansEditor value={value as PlansConfig} onChange={onChange} />;
    case "experiences":
      return <ExperiencesEditor value={value as ExperiencesConfig} onChange={onChange} />;
    case "tickets":
      return <TicketsEditor value={value as TicketsConfig} onChange={onChange} />;
    case "paket":
      return <PaketEditor value={value as PaketConfig} onChange={onChange} />;
    case "gallery":
      return <GalleryEditor value={value as GalleryConfig} onChange={onChange} />;
    case "contact":
      return <ContactEditor value={value as ContactConfig} onChange={onChange} />;
    case "footer":
      return <FooterEditor value={value as FooterConfig} onChange={onChange} />;
    default:
      return null;
  }
}

/* ---------- Root ---------- */

export type EditorExtra = {
  key: SectionKey;
  label: string;
  initial: unknown;
};

export default function SectionEditor({
  section,
  label,
  initial,
  extras = [],
}: {
  section: SectionKey;
  label: string;
  initial: unknown;
  /** Section tambahan yang ikut diedit di halaman yang sama (mis. highlights di Beranda). */
  extras?: EditorExtra[];
}) {
  const editors = [{ key: section, label, initial }, ...extras];
  const [values, setValues] = useState<Record<string, unknown>>(() =>
    Object.fromEntries(
      editors.map((e) => [e.key, JSON.parse(JSON.stringify(e.initial))])
    )
  );
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(
    null
  );

  const setValue = (key: SectionKey, next: unknown) =>
    setValues((prev) => ({ ...prev, [key]: next }));

  const save = async () => {
    setSaving(true);
    setStatus(null);
    try {
      for (const editor of editors) {
        const res = await fetch("/api/admin/content", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ section: editor.key, data: values[editor.key] }),
        });
        if (!res.ok) {
          const json = await res.json().catch(() => null);
          setStatus({
            ok: false,
            msg:
              json?.error ||
              `Gagal menyimpan bagian "${editor.label}".`,
          });
          return;
        }
      }
      setStatus({ ok: true, msg: "Tersimpan. Perubahan langsung tampil di situs." });
    } catch {
      setStatus({ ok: false, msg: "Terjadi kesalahan jaringan." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="admin-topbar">
        <div>
          <h1 className="admin-title">{label}</h1>
          <p className="admin-sub">
            Kelola konten section ini, lalu simpan untuk menerapkannya.
          </p>
        </div>
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          onClick={save}
          disabled={saving}
        >
          {saving ? "Menyimpan…" : "Simpan Perubahan"}
        </button>
      </div>

      {status ? (
        <div className={`admin-status ${status.ok ? "ok" : "err"}`}>
          {status.msg}
        </div>
      ) : null}

      {editors.map((editor) => (
        <div key={editor.key}>
          {editor.key !== section ? (
            <div className="admin-subsection-head">
              <h2>{editor.label}</h2>
              <p>Bagian tambahan di halaman Beranda.</p>
            </div>
          ) : null}
          {renderEditor(editor.key, values[editor.key], (v) =>
            setValue(editor.key, v)
          )}
        </div>
      ))}

      <div className="admin-actions">
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          onClick={save}
          disabled={saving}
        >
          {saving ? "Menyimpan…" : "Simpan Perubahan"}
        </button>
      </div>
    </>
  );
}