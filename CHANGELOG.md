# Changelog — OSS Indonesia Mobile (Vibe Code: PRD + Skill)

Seluruh perubahan penting pada proyek **OSS Indonesia Mobile (Pendekatan 2: Vibe Code PRD + Skill)** didokumentasikan pada berkas ini.
Format penulisan mengacu pada [Keep a Changelog](https://keepachangelog.com/id-ID/1.0.0/) dan mengikuti standar **Semantic Commit / Conventional Commits**.

- **Nama Mahasiswa**: Nifail Eka Nafie
- **NIM**: 202310370311344
- **Kelas**: Rekayasa Interaksi C
- **Studi Kasus**: Perbaikan UX Akses Lampiran Regulasi PDF pada Aplikasi OSS Indonesia (Worksheet 1–8)
- **Paket Spesifikasi & Skill**: `PRD.md`, `AGENTS.md`, `UX-SPEC.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `ACCEPTANCE-CRITERIA.md`, `SKILL.md`

---

## [2.1.1] - 2026-11-29 (UI Polish: Clean Landing & Collapsible UX Testing Drawer)

### Changed (`style`, `refactor`, `ci`)
- **`style(simulator)`**: Menyembunyikan *SimulatorPanel* dari tampilan awal agar halaman pertama langsung menampilkan antarmuka **Beranda OSS Indonesia** yang bersih dan natural. Panel simulasi dirapikan ke dalam tombol mengambang **`Pengujian UX`** di pojok kanan bawah yang membuka *drawer* kompak saat dibutuhkan.
- **`ci(workflow)`**: Menyelaraskan `.github/workflows/deploy.yml` menjadi pipeline verifikasi CI (`npm ci`, `npm test`, `npm run build`) agar selaras dengan deployment aktif dari branch `gh-pages`.

---

## [2.1.0] - 2026-11-27 (Release: Dedicated Repo, PRD in README & GitHub Pages Deployment)

### Added & Changed (`docs`, `ci`, `build`)
- **`docs(readme)`**: Menyematkan keseluruhan 12 bagian **Product Requirements Document (PRD)** secara langsung di dalam `README.md` beserta tabel navigasi cepat ke seluruh dokumen UX Skill (`AGENTS.md`, `UX-SPEC.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `ACCEPTANCE-CRITERIA.md`, `SKILL.md`) dan tautan Live Deployment.
- **`ci(deploy)`**: Menambahkan alur kerja CI/CD GitHub Actions (`.github/workflows/deploy.yml`) yang otomatis menjalankan `npm test`, `npm run build`, dan men-deploy aplikasi web `oss-mobile/dist` ke **GitHub Pages** (`https://nifailekanafie.github.io/StudyCasePRD-OSS-Indonesia-PRD-SKILL/`).
- **`build(vite)`**: Mengatur `base: './'` pada `oss-mobile/vite.config.js` dan path relatif `./oss-icon.svg` pada `index.html` agar aset aplikasi termuat sempurna pada subpath GitHub Pages.

---

## [2.0.0] - 2026-11-27 (Release: Full PRD + Skill Specification-Driven Architecture)

### Added (`docs` & `feat`)
- **`docs(specs)` — Paket Dokumentasi PRD + Skill Lengkap Sesuai Template Dosen**:
  - Menambahkan `AGENTS.md`, `UX-SPEC.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, dan `ACCEPTANCE-CRITERIA.md` yang seluruhnya diadaptasi untuk studi kasus **Aplikasi OSS Indonesia (Worksheet 1–8)**.
  - Memperbarui `SKILL.md` dan `.agents/skills/govtech-mobile-ux-resilience/SKILL.md` agar terhubung langsung dengan 6 dokumen sumber kebenaran.
- **`refactor(architecture)` — Arsitektur Modular & Design Tokens (`AGENTS.md` Section 6)**:
  - Memisahkan kode ke dalam `components/layout/`, `components/regulations/`, `components/viewer/`, `components/feedback/`, `services/`, `styles/tokens.css`, `styles/global.css`, dan `tests/`.
- **`feat(persistence)` — Persistensi Data `localStorage` & Halaman Tersimpan Offline (`PAGE-06`)**:
  - Menambahkan `storageService.js` untuk menyimpan *Offline Cache*, *Riwayat Unduhan PDF*, preferensi *Zoom* pembaca PDF, dan regulasi favorit (*Bookmark*) agar data tetap bertahan setelah *reload*.
  - Menambahkan `SavedDocsView.jsx` dan `ConfirmModal.jsx` untuk manajemen cache & riwayat dengan dialog konfirmasi hapus yang aman.
- **`feat(pdf-download)` — Generator Berkas `.pdf` Valid (`%PDF-1.4`)**:
  - Meningkatkan `regulationService.js` agar unduhan menghasilkan file biner `%PDF-1.4` yang dapat langsung dibuka di aplikasi pembaca PDF perangkat.
- **`feat(responsive)` — Tata Letak Responsif Multi-Device + Toggle Frame Mobile**:
  - Mengimplementasikan `AppShell.jsx` dengan Desktop Sidebar (`240px`), Tablet adaptive layout, Mobile Sticky Bottom Nav, serta tombol *switcher* **Responsif / Frame Mobile (`430px`)** pada `SimulatorPanel.jsx`.
- **`test(acceptance)` — Automated Verification Suite (`npm test`)**:
  - Menambahkan `src/tests/ossApp.test.mjs` (6 skenario pengujian otomatis mencakup pencarian/filter, identitas PDF, keyword search count, akses normal/error 403/timeout/offline cache, persistensi `localStorage`, dan validitas `%PDF-1.4` — seluruhnya **Pass**).

---

## [1.1.0] - 2026-11-22 (Release: Initial PRD + Agent Skill Prototype)

### Added & Fixed
- Menambahkan `SKILL.md`, pencarian kata kunci & highlight di dalam *In-App PDF Viewer*, `QuickSummaryModal.jsx`, *4-Tier Progressive Error Recovery* dengan toggle perbandingan *Bug Asli 403 Worksheet 1 vs Solusi Baru*, serta *SimulatorPanel* 4 skenario.

## [1.0.0] - 2026-11-22 (Baseline: PRD Foundation)

### Added & Configured
- Menyusun `PRD.md` & `PRD.txt` 12 bagian dari sintesis Worksheet 1–8, struktur awal `oss-mobile` (React + Vite), `.oxlintrc.json`, `.gitmessage`, dan Git Hooks (`.githooks/commit-msg`, `.githooks/pre-push`).
