# AGENTS.md — AI Coding Agent Instructions

**Project:** Penampil & Pengelola Dokumen Lampiran Regulasi PDF Terintegrasi — Aplikasi OSS Indonesia  
**Version:** 1.0  
**Penyusun:** Nifail Eka Nafie (202310370311344) — Rekayasa Interaksi C  
**Purpose:** Project-wide instructions and Skill rules for AI coding agents.

---

## 1. Project Context

Anda bertindak sebagai AI Software Engineer yang bertanggung jawab mengimplementasikan fitur **Penampil & Pengelola Dokumen Lampiran Regulasi PDF Terintegrasi** pada aplikasi **OSS Indonesia (Online Single Submission)**.

Aplikasi ini ditujukan untuk membantu pelaku usaha mandiri (seperti Persona **Yuda**, 21 tahun, mahasiswa pemilik usaha di rumah) dalam mencari informasi regulasi perizinan berusaha (NIB & KBLI), membuka serta membaca dokumen lampiran berformat PDF secara langsung di dalam aplikasi, mengunduh atau menyimpan dokumen untuk akses offline, serta mendapatkan pesan kesalahan yang jelas beserta opsi pemulihan ketika terjadi kendala akses (`403 : Authentication failed` / *timeout* / *offline*).

Pengembangan harus berorientasi pada kebutuhan pengguna (Worksheet 1–8), konsistensi UX, kualitas implementasi, dan keterujian. Jangan hanya menghasilkan antarmuka visual — seluruh fungsi yang didefinisikan dalam spesifikasi harus benar-benar bekerja.

---

## 2. Mandatory Documentation

Sebelum melakukan perubahan kode, baca dan pahami seluruh dokumen berikut:

1. **`PRD.md` / `PRD.txt`** — kebutuhan produk, ruang lingkup, dan persyaratan fungsional (`FR-01` s/d `FR-05`, `UX-01` s/d `UX-04`, `US-01` s/d `US-05`).
2. **`UX-SPEC.md`** — struktur informasi (*Sitemap*), spesifikasi halaman (`PAGE-01` s/d `PAGE-06`), alur pengguna (*User Flow*), dan pengalaman pengguna.
3. **`DESIGN-SYSTEM.md`** — warna (OSS Maroon `#8B1E24`, OSS Navy `#1E3A8A`, warna semantik), tipografi (`Inter`), sistem *spacing* kelipatan `4px`, layout responsif, komponen, dan *design tokens*.
4. **`INTERACTION-SPEC.md`** — perilaku interaksi, validasi, status dokumen & cache, pemulihan kendala (*4-Tier Error Recovery*), pencarian/filter/urut, dan notifikasi *toast*.
5. **`ACCEPTANCE-CRITERIA.md`** — kriteria penerimaan (`AC-001` s/d `AC-024`), persyaratan pengujian, dan *Test Execution Report*.
6. **`SKILL.md`** (`.agents/skills/govtech-mobile-ux-resilience/SKILL.md`) — aturan rekayasa interaksi tingkat lanjut untuk ketahanan layanan *GovTech*.

Dokumen tersebut merupakan sumber kebenaran utama dalam pengembangan aplikasi. Jika terdapat konflik:
- Identifikasi bagian yang bertentangan.
- Jangan memilih interpretasi secara diam-diam.
- Utamakan klarifikasi sebelum mengimplementasikan keputusan yang memengaruhi kebutuhan produk.
- Catat keputusan yang disepakati.

---

## 3. Core Development Principles

### 3.1 Specification-Driven Development
- Implementasikan fitur berdasarkan spesifikasi pada `PRD.md`, `UX-SPEC.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, dan `ACCEPTANCE-CRITERIA.md`.
- Jangan menghilangkan *requirement* yang sudah ditentukan (`UX-01` s/d `UX-04`).
- Jangan mengganti alur pengguna tanpa dasar yang jelas.
- Jangan menganggap asumsi sebagai hasil penelitian pengguna.

### 3.2 UX-First Implementation
- Utamakan kemudahan penggunaan bagi pelaku usaha mandiri awam.
- Minimalkan langkah yang tidak diperlukan saat membuka atau mengunduh PDF.
- Berikan umpan balik (*toast* & indikator status) untuk setiap tindakan penting.
- Pastikan pengguna memahami kondisi sistem — jangan pernah meninggalkan layar kosong (*dead-end UI*).

### 3.3 Design Consistency
- Gunakan *design tokens* dari `DESIGN-SYSTEM.md` (`src/styles/tokens.css`).
- Gunakan kembali komponen yang sudah tersedia.
- Pertahankan konsistensi warna, tipografi, *spacing*, dan status badge.
- Warna status tidak boleh menjadi satu-satunya penanda — selalu sertai teks atau ikon.

### 3.4 Functional Completeness
- Setiap tombol harus memiliki fungsi nyata (Buka PDF, Unduh `.pdf` valid, Simpan Offline, Ringkasan Inti, Coba Lagi, Filter, Urutkan, Pencarian dalam PDF, Zoom, Navigasi Halaman, Hapus Cache dengan Konfirmasi).
- Setiap perubahan data penting (dokumen tersimpan offline, riwayat unduhan, preferensi zoom, catatan persyaratan) harus tersimpan secara persisten di `localStorage`.
- Jangan membuat kontrol antarmuka yang hanya terlihat aktif tetapi tidak berfungsi.

---

## 4. Development Workflow

### Phase 1 — Analyze
- Baca seluruh dokumentasi (`PRD.md`, `UX-SPEC.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `ACCEPTANCE-CRITERIA.md`, `SKILL.md`).
- Identifikasi fitur utama (`FR-01` s/d `FR-05`), dependensi antar-komponen, dan risiko teknis.

### Phase 2 — Project Setup
- Pertahankan stack **React 18 + Vite 6 + Lucide Icons** pada folder `oss-mobile/`.
- Terapkan arsitektur modular terpisah antara *services*, *data*, *styles/tokens*, *components*, dan *tests*.

### Phase 3 — Design Implementation
- Implementasikan `src/styles/tokens.css` sesuai `DESIGN-SYSTEM.md`.
- Implementasikan layout responsif: Desktop Sidebar (`240px`) + area konten adaptif + Mobile Navigation (`< 640px`), serta opsi mode tampilan *Mobile Preview* / *Responsive Full* untuk demo.

### Phase 4 — Functional Implementation
Implementasikan fungsi secara bertahap:
1. Beranda & Ringkasan Regulasi OSS Indonesia (`PAGE-01`).
2. Daftar Regulasi dengan Pencarian, Filter Sektor, & Pengurutan (`PAGE-02`).
3. Halaman Detail Regulasi & Kartu Lampiran Beridentitas Lengkap (`PAGE-03` — `UX-04`).
4. Penampil Dokumen PDF Terintegrasi (*In-App PDF Viewer*) dengan Pencarian Kata Kunci + Highlight, Zoom, Filter Halaman, & Offline Cache (`PAGE-04` — `UX-01`).
5. Dialog Pemulihan Kendala 4 Lapis (*4-Tier Error Recovery*) dengan *Before/After Bug 403 Toggle* & Mode Darurat Ringkasan Inti (`PAGE-05` — `UX-02` & `UX-03`).
6. Halaman Tersimpan Offline & Riwayat Unduhan dengan persistensi `localStorage` dan modal konfirmasi hapus (`PAGE-06`).
7. Panel Simulasi Pengujian (*SimulatorPanel*) 4 skenario + Live Acceptance Criteria Tracker.

### Phase 5 — Validation
- Jalankan *automated tests* untuk logika pencarian, filter, pengurutan, penyimpanan persisten (*offline cache* & riwayat unduhan), dan alur pemulihan error.
- Jalankan `npm run build` untuk memastikan nol error kompilasi.
- Cocokkan seluruh hasil pengujian dengan `ACCEPTANCE-CRITERIA.md` dan perbarui *Test Execution Report*.

---

## 5. Feature Implementation Rules

### 5.1 Document Identity & Regulation Management (UX-04)
- Setiap lampiran wajib memiliki identitas unik, nama resmi dokumen, nama file `.pdf`, badge format `PDF`, ukuran berkas, jumlah halaman, dan kategori.
- Setiap kartu lampiran menampilkan status ketersediaan (`Siap Dibuka` atau `Tersimpan Offline`).

### 5.2 In-App PDF Viewer (UX-01)
- Menampilkan seluruh halaman isi dokumen di dalam aplikasi tanpa melempar pengguna keluar.
- Menyediakan pencarian kata kunci *real-time* dengan penyorotan teks (*highlight*), kontrol *zoom* (`85%`–`130%`) yang tersimpan persisten, dan navigasi/filter halaman.

### 5.3 Download & Emergency Fallback (UX-02)
- Tombol **Unduh PDF** wajib menghasilkan unduhan berkas `.pdf` nyata ke perangkat pengguna dan mencatatnya di **Riwayat Unduhan** serta menandainya sebagai **Tersimpan Offline**.
- Menyediakan opsi **Buka di Aplikasi Pembaca PDF Lain** dan **Baca Ringkasan Inti Persyaratan Regulasi** (HTML *fallback*) jika PDF gagal dimuat.

### 5.4 Error Recovery & Moment of Truth (UX-03)
- Menggantikan error teknis `403 : Authentication failed` dengan bahasa Indonesia yang sopan, sederhana, dan solutif.
- Tombol **Coba Lagi** memuat ulang dokumen langsung dari halaman detail regulasi tanpa mengembalikan pengguna ke beranda atau mengulang pencarian (`US-04`).
- Menyediakan *toggle* pembanding visual *Before (Bug Asli Worksheet 1)* vs *After (Solusi UX-03)*.

### 5.5 Data Persistence
- Jangan menggunakan *local component state* sebagai satu-satunya penyimpanan data.
- Gunakan `localStorage` melalui `src/services/storageService.js` untuk menyimpan daftar dokumen *offline cache*, riwayat unduhan, daftar regulasi tersimpan (*bookmark*), dan preferensi *zoom* pembaca PDF agar tetap tersedia setelah halaman dimuat ulang (*reload*).
- Penghapusan dokumen dari *Offline Cache* / riwayat wajib melalui **Modal Konfirmasi Hapus**.

---

## 6. Component Architecture

```text
oss-mobile/src/
├── components/
│   ├── layout/          # AppShell.jsx (Desktop Sidebar + Mobile Bottom Nav)
│   ├── navigation/      # SidebarNav.jsx, MobileBottomNav.jsx
│   ├── regulations/     # HomeView.jsx, RegulationListView.jsx, RegulationDetailView.jsx, AttachmentCard.jsx, SavedDocsView.jsx
│   ├── viewer/          # DocumentPreviewModal.jsx, QuickSummaryModal.jsx
│   └── feedback/        # ErrorRecoveryModal.jsx, ConfirmModal.jsx, ToastBanner.jsx, SimulatorPanel.jsx
├── data/                # regulationData.js
├── services/            # regulationService.js, storageService.js
├── styles/              # tokens.css, global.css
├── tests/               # ossApp.test.mjs (Automated Verification Suite)
├── App.jsx
└── main.jsx
```

---

## 7. Code Quality Rules

- **Readability & Maintainability:** Kode bersih, modular, dan mudah dipelihara.
- **Separation of Concerns:** Pisahkan *business logic* (`regulationService.js`, `storageService.js`) dari komponen presentasional.
- **Error Handling:** Setiap kegagalan (error `403`, *timeout*, *offline*, kegagalan penyimpanan) ditangani secara eksplisit dengan pesan yang dapat dipahami pengguna.
- **Accessibility:** Gunakan atribut `aria-label`, label form jelas, kontras warna memadai, dan navigasi keyboard yang baik.

---

## 8. Responsive Design Rules

Pastikan aplikasi berfungsi rapi pada 4 *breakpoint*:
- **Mobile:** `< 640px` (*Single column*, *bottom navigation*, tombol aksi mudah dijangkau).
- **Tablet:** `640px–1023px` (*Adaptive layout* dengan navigasi ringkas).
- **Desktop:** `>= 1024px` (*Sidebar* `240px` + konten fleksibel).
- **Wide Desktop:** `>= 1440px` (*Max content width* `1440px`).

Hindari *horizontal overflow* dan elemen yang terpotong.

---

## 9. Testing Requirements

Gunakan `ACCEPTANCE-CRITERIA.md` sebagai acuan pengujian minimal:
- **Functional Testing:** Buka PDF, cari kata di PDF, zoom, unduh PDF, baca ringkasan, filter & urutkan regulasi/lampiran, simpan & hapus cache offline.
- **Error Recovery Testing:** Simulasi `Error 403`, `Timeout`, `Offline`, tombol `Coba Lagi`, perbandingan *Before vs After*.
- **Persistence Testing:** Memastikan dokumen cache, riwayat unduhan, dan preferensi zoom tetap tersimpan setelah `reload`.
- **Responsive Testing:** Mobile, Tablet, dan Desktop.

Laporkan hasil menggunakan status `Pass`, `Fail`, `Blocked`, atau `Not Tested` berdasarkan bukti pengujian aktual.

---

## 10. Visual Validation

Bandingkan tampilan aktual aplikasi terhadap `UX-SPEC.md`, `DESIGN-SYSTEM.md`, dan `INTERACTION-SPEC.md` (hierarki informasi, token warna OSS Maroon & Navy, konsistensi kartu/badge/modal, dan responsivitas).

---

## 11. Scope Control

- **In Scope:** Beranda OSS, Daftar Regulasi + Filter/Sort, Detail Regulasi, Identitas Lampiran PDF, In-App PDF Viewer (+ Search, Zoom, Navigasi Halaman), Unduh & Pembaca Eksternal, Ringkasan Inti Darurat, 4-Tier Error Recovery, Tersimpan Offline & Riwayat Unduhan persisten, dan Simulator Panel.
- **Out of Scope:** Backend produksi Kementerian Investasi/BKPM, formulir pengajuan NIB lintas website, peta koordinat lokasi, dan fitur *Floating Button* Tatap Muka.

---

## 12. Decision & Assumption Management

Seluruh asumsi riset dari Worksheet 3, 6, dan 7 dicatat secara transparan pada `PRD.md` Bagian 10 dan tidak dianggap sebagai fakta empiris yang sudah tergeneralisasi sebelum *Usability Testing* dilakukan.

---

## 13. Completion Report

Setiap tahap implementasi diakhiri dengan ringkasan fitur, status *Acceptance Criteria*, catatan keterbatasan, dan langkah lanjutan.

---

## 14. Final Instruction

> **Build what is specified, validate what is built, and report what is not yet complete.**

**End of AGENTS.md v1.0**
