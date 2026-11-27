# DESIGN SYSTEM

**Project:** Penampil & Pengelola Dokumen Lampiran Regulasi PDF Terintegrasi — Aplikasi OSS Indonesia  
**Version:** 1.0  
**Status:** Approved for Implementation  
**Reference:** `PRD.md` v1.0, `UX-SPEC.md` v1.0

---

## 1. Design Direction

### 1.1 Design Concept
**Accessible GovTech Clarity & Resilience** (Mempertahankan identitas visual resmi aplikasi **OSS Indonesia** — Kementerian Investasi/BKPM dengan standar keterbacaan modern dan ketahanan alur interaksi).

Karakteristik desain:
- Antarmuka bersih, profesional, dan tepercaya (*GovTech*).
- Hierarki informasi jelas antara identitas peraturan, metadata dokumen lampiran (`PDF`), dan tombol aksi utama.
- Jarak (*spacing*) konsisten menggunakan kelipatan `4px`.
- Responsif penuh pada Mobile (`< 640px`), Tablet (`640–1023px`), Desktop (`>= 1024px`), dan Wide Desktop (`>= 1440px`).

### 1.2 Design Principles
- **Clarity:** Nama dokumen, format `PDF`, dan pesan pemulihan error mudah dibaca dalam sekali pandang.
- **Consistency:** Seluruh halaman menggunakan *design tokens* yang sama dari `src/styles/tokens.css`.
- **Simplicity:** Hindari elemen dekoratif berlebihan yang mengganggu fokus membaca dokumen hukum.
- **Accessibility:** Kontras teks memadai (`>= 4.5:1`) dan status tidak hanya mengandalkan warna.

---

## 2. Color System

### 2.1 Primary & Brand Colors (OSS Indonesia Identity)

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--color-brand` | `#8B1E24` | Identitas resmi OSS Maroon, hero banner, indikator navigasi aktif |
| `--color-brand-dark` | `#651217` | Gradasi hero banner & penekanan brand |
| `--color-primary` | `#1E3A8A` | Tombol aksi utama (`Buka PDF`, `Coba Lagi`, `Masuk`), link aktif |
| `--color-primary-hover` | `#1E40AF` | State hover tombol utama |
| `--color-primary-light` | `#EFF6FF` | Highlight latar belakang terpilih & *active sidebar item* |
| `--color-accent` | `#6D28D9` | Penanda fitur Skill (`Intip Ringkasan`, badge KBLI) |
| `--color-accent-light` | `#F5F3FF` | Latar belakang *callout* ringkasan & panel skill |

### 2.2 Neutral Colors

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--color-bg` | `#F8FAFC` | Latar belakang utama halaman |
| `--color-surface` | `#FFFFFF` | Kartu, panel, modal, sidebar |
| `--color-surface-secondary` | `#F1F5F9` | Latar belakang sekunder, input bar |
| `--color-border` | `#E2E8F0` | Garis pembatas & border kartu |
| `--color-text-primary` | `#0F172A` | Heading & teks utama |
| `--color-text-secondary` | `#475569` | Teks pendukung & deskripsi |
| `--color-text-muted` | `#94A3B8` | Label metadata & placeholder |

### 2.3 Semantic Colors

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--color-success` | `#16A34A` | Status dokumen terbuka, tersimpan offline, metrik terpenuhi |
| `--color-success-light` | `#DCFCE7` | Latar belakang status sukses / offline cache |
| `--color-warning` | `#D97706` | Status koneksi lambat / timeout |
| `--color-warning-light` | `#FEF3C7` | Latar belakang peringatan timeout |
| `--color-danger` | `#DC2626` | Error akses PDF (`403`), tombol hapus, badge `PDF` |
| `--color-danger-light` | `#FEE2E2` | Latar belakang error & badge format `PDF` |
| `--color-info` | `#0284C7` | Informasi kategori dokumen & mode offline |
| `--color-info-light` | `#E0F2FE` | Latar belakang badge informasi |

### 2.4 Document & Scenario Status Colors

| Status | Text Color | Background | Ikon Wajib |
| :--- | :--- | :--- | :--- |
| Tersimpan Offline | `#15803D` | `#DCFCE7` | `CheckCircle2` / `BookmarkCheck` |
| Format Dokumen (`PDF`) | `#991B1B` | `#FEE2E2` | `FileText` |
| Kendala Akses (`403`) | `#B91C1C` | `#FEE2E2` | `AlertTriangle` / `AlertCircle` |
| Koneksi Lambat (`Timeout`) | `#B45309` | `#FEF3C7` | `Clock` |
| Mode Offline | `#0369A1` | `#E0F2FE` | `WifiOff` |

---

## 3. Typography System

- **Primary Font:** `Inter`, fallback `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`

| Token | Size | Weight | Line Height | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Display | `28px` | `700` | `1.25` | Angka ringkasan beranda |
| H1 | `22px` | `700` | `1.3` | Judul halaman |
| H2 | `18px` | `700` | `1.35` | Judul regulasi & section heading |
| H3 | `15px` | `600` | `1.4` | Judul kartu & modal |
| Body | `14px` | `400` | `1.5` | Isi pasal dokumen & paragraf utama |
| Body Small | `13px` | `400` | `1.45` | Deskripsi kartu & pesan error |
| Caption | `12px` | `500` | `1.4` | Metadata, badge, timestamp |

---

## 4. Spacing System (Kelipatan `4px`)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--space-1` | `4px` | Gap kecil antar-badge |
| `--space-2` | `8px` | Gap antar-ikon & teks, padding ringkas |
| `--space-3` | `12px` | Padding input & jarak antar-elemen kartu |
| `--space-4` | `16px` | Padding standar kartu & halaman mobile |
| `--space-5` | `20px` | Padding modal & section spacing |
| `--space-6` | `24px` | Padding halaman tablet & gap section |
| `--space-8` | `32px` | Padding halaman desktop |

---

## 5. Layout System & Breakpoints

| Breakpoint | Width | Layout |
| :--- | :--- | :--- |
| **Mobile** | `< 640px` | Single column, `padding: 16px`, *Bottom Navigation* tetap di bawah |
| **Tablet** | `640px–1023px` | Adaptive layout, `padding: 24px`, navigasi ringkas |
| **Desktop** | `>= 1024px` | Sidebar kiri `240px` + area konten fleksibel (`padding: 24px–32px`) |
| **Wide Desktop** | `>= 1440px` | Maximum content width `1440px` terpusat |

Selain tampilan *Responsive Full App*, pengguna juga dapat mengaktifkan **Mode Pratinjau Mobile (420px)** dari *SimulatorPanel* untuk menyimulasikan tampilan layar ponsel OSS Indonesia saat presentasi.

---

## 6. Component Specifications

- **Buttons:** Tinggi default `40px` (compact `34px`), `border-radius: 8px`, `font-weight: 600`, transisi `150ms`. Varian: Primary (`#1E3A8A`), Secondary/Outline, Accent (`#6D28D9`), Success/Teal (`#0F766E`), Danger (`#DC2626`).
- **Cards:** `background: #FFFFFF`, `border: 1px solid #E2E8F0`, `border-radius: 12px`, `padding: 16px–20px`, *subtle shadow*.
- **Badges:** `border-radius: 999px` (pill) atau `6px` (tag), selalu disertai label teks jelas.
- **Modals:** *Overlay* gelap transparan (`rgba(15, 23, 42, 0.58)`), `border-radius: 16px` (desktop dialog) / *bottom sheet* di mobile, maksimal lebar `540px` (untuk *Error Recovery* & *Quick Summary*) dan `760px` (untuk *In-App PDF Viewer*).
- **Toast Notification:** Muncul di kanan atas (desktop) / atas layar (mobile) selama `3.5–4 detik` dengan tombol tutup manual.

---

## 7. Iconography

Menggunakan **Lucide Icons (`lucide-react`)** secara konsisten:
- Beranda: `Home`
- Regulasi & PDF: `FileText`, `FileCheck2`
- Tersimpan Offline: `BookmarkCheck`, `HardDriveDownload`
- Cari & Filter: `Search`, `SlidersHorizontal`
- Zoom: `ZoomIn`, `ZoomOut`
- Unduh & Eksternal: `Download`, `ExternalLink`
- Error & Pemulihan: `AlertCircle`, `AlertTriangle`, `RefreshCw`, `BookOpenCheck`
- Hapus: `Trash2`

---

## 8. Design Tokens (JSON Reference)

```json
{
  "color": {
    "brand": "#8B1E24",
    "primary": "#1E3A8A",
    "accent": "#6D28D9",
    "background": "#F8FAFC",
    "surface": "#FFFFFF",
    "border": "#E2E8F0",
    "textPrimary": "#0F172A",
    "textSecondary": "#475569",
    "success": "#16A34A",
    "warning": "#D97706",
    "danger": "#DC2626",
    "info": "#0284C7"
  },
  "radius": {
    "sm": "6px",
    "md": "8px",
    "lg": "12px",
    "xl": "16px",
    "full": "999px"
  },
  "spacing": {
    "xs": "4px",
    "sm": "8px",
    "md": "16px",
    "lg": "24px",
    "xl": "32px"
  }
}
```

**End of DESIGN-SYSTEM v1.0**
