# USER EXPERIENCE SPECIFICATION (UX-SPEC)

**Fitur:** Penampil & Pengelola Dokumen Lampiran Regulasi PDF Terintegrasi pada Aplikasi OSS Indonesia  
**Versi:** 1.0  
**Referensi:** `PRD.md` v1.0, Worksheet 1–8 (Nifail Eka Nafie — 202310370311344)  
**Status:** Approved for Implementation

---

## 1. UX Overview

### 1.1 UX Objective
Membantu pelaku usaha mandiri mengakses, memahami, mengunduh, dan mengelola dokumen lampiran regulasi berformat PDF pada aplikasi **OSS Indonesia** secara lancar, transparan, dan bebas jalan buntu (*no dead-end UI*).

Pengguna harus dapat:
- Menemukan peraturan perizinan berusaha yang relevan dengan cepat.
- Mengenali nama, ukuran, kategori, dan format (`PDF`) dokumen lampiran sebelum membukanya (**UX-04**).
- Membuka dan membaca seluruh halaman isi dokumen lampiran PDF secara langsung di dalam aplikasi, termasuk mencari kata kunci seperti `NIB` atau `KBLI` (**UX-01**).
- Mengunduh berkas PDF, membukanya di aplikasi pembaca PDF lain, atau membaca ringkasan inti persyaratan apabila akses langsung terkendala (**UX-02**).
- Memahami pesan kesalahan dengan bahasa sederhana serta melakukan pemulihan (*Coba Lagi* atau *Unduh*) tanpa mengulangi pencarian dari awal (**UX-03**).
- Mengakses kembali dokumen regulasi yang telah disimpan secara *offline* dan melihat riwayat unduhan.

### 1.2 UX Design Principles
- **Visibility:** Identitas format `PDF`, ukuran file, status *offline*, dan tombol aksi langsung terlihat jelas.
- **Simplicity:** Maksimal 1–2 ketukan dari Detail Regulasi untuk membaca atau mengunduh berkas PDF.
- **Consistency:** Navigasi, warna, tipografi, badge status, dan modal mengikuti pola yang sama di seluruh halaman.
- **Feedback:** Setiap aksi (buka PDF, unduh, simpan offline, hapus cache, coba lagi) menampilkan umpan balik *toast* dan pembaruan status yang jelas.
- **Error Prevention & Recovery:** Menghilangkan pesan teknis kaku (`403 : Authentication failed`) dan selalu menyediakan jalur pemulihan aktif.
- **Accessibility:** Informasi status dokumen tidak hanya dibedakan melalui warna, melainkan juga disertai teks label dan ikon.

---

## 2. User Context

### 2.1 Primary Persona (Worksheet 6)
**Yuda, 21 tahun, Mahasiswa yang buka usaha di rumah**

Karakteristik:
- Mengakses layanan OSS Indonesia melalui smartphone dan laptop di sela-sela kuliah dan operasional usaha mandiri.
- Membutuhkan kepastian syarat hukum NIB dan kecocokan kode KBLI sebelum mengajukan perizinan.
- Memiliki keterbatasan waktu dan kurang memahami istilah teknis error HTTP seperti `403 : Authentication failed`.

### 2.2 User Goals

| Goal | Expected Experience |
| :--- | :--- |
| Menemukan regulasi yang relevan | Pencarian cepat berdasarkan judul, sektor usaha, atau kode KBLI |
| Mengenali dokumen sebelum dibuka | Nama dokumen, ukuran file, jumlah halaman, dan badge `PDF` tampil jelas |
| Membaca isi persyaratan hukum | Lampiran PDF terbuka langsung di *In-App Viewer* dengan fitur cari kata & *zoom* |
| Tetap mendapat informasi saat error | Pesan bahasa sederhana + tombol *Coba Lagi*, *Unduh*, & *Ringkasan Inti* |
| Membaca ulang dokumen penting | Dokumen tersimpan otomatis di *Offline Cache* dan dapat dibuka kapan saja |

### 2.3 Main User Scenario (Worksheet 7 — Before, During, After)
1. **Before:** Yuda membuka aplikasi OSS Indonesia, memilih menu **Informasi -> Regulasi**, lalu membuka halaman Detail Regulasi *Peraturan Menteri ESDM Nomor 5 Tahun 2021*.
2. **During (Moment of Truth):** Yuda mengenali *Lampiran III* melalui badge `PDF` dan ukuran `2.4 MB`, lalu menekan **Buka Lampiran PDF**.
   - Pada kondisi normal, *In-App PDF Viewer* langsung menampilkan isi pasal lengkap dengan pencarian kata kunci `KBLI`/`NIB`.
   - Jika server mengalami error `403` atau *timeout*, muncul dialog pemulihan berbahasa sederhana dengan 4 opsi: **Coba Lagi**, **Unduh PDF**, **Baca Ringkasan Inti**, atau **Buka Pembaca PDF Lain**.
3. **After:** Yuda berhasil memahami persyaratan perizinan, menyimpan berkas ke *Offline Cache* / mengunduh PDF ke perangkatnya, dan melanjutkan proses pengurusan NIB dengan tenang.

---

## 3. Information Architecture (IA)

### 3.1 Sitemap

```text
OSS Indonesia — Layanan Informasi Regulasi
│
├── Beranda (PAGE-01)
│   ├── Ringkasan Layanan & Status Akses Regulasi
│   ├── Akses Cepat Regulasi Populer (Permen ESDM No. 5/2021, PP No. 5/2021)
│   └── Profil Persona Aktif (Yuda) & Akses Cepat Dokumen Tersimpan
│
├── Daftar Regulasi (PAGE-02)
│   ├── Pencarian Regulasi (Judul, Nomor, KBLI)
│   ├── Filter Sektor Usaha & Pengurutan
│   └── Daftar Kartu Regulasi -> Detail Regulasi
│
├── Detail Regulasi (PAGE-03)
│   ├── Metadata Peraturan (Judul, Nomor, Sektor, KBLI, Tanggal Pengundangan)
│   ├── Pencarian & Pengurutan Daftar Lampiran
│   └── Daftar Kartu Lampiran PDF (UX-04)
│       ├── Buka PDF -> In-App PDF Viewer (PAGE-04 / UX-01)
│       ├── Intip Ringkasan -> Ringkasan Inti Modal (UX-02)
│       ├── Unduh PDF -> File .pdf + Riwayat Unduhan (UX-02)
│       └── Jika Gagal -> 4-Tier Error Recovery Modal (PAGE-05 / UX-03)
│
└── Tersimpan & Unduhan (PAGE-06)
    ├── Daftar Dokumen Tersimpan Offline (Offline Cache)
    ├── Riwayat Unduhan Berkas PDF
    └── Hapus dari Cache (dengan Modal Konfirmasi)
```

### 3.2 Primary Navigation
- **Beranda**
- **Regulasi** (Daftar & Detail Regulasi)
- **Tersimpan** (Offline Cache & Riwayat Unduhan)

---

## 4. Page Specification

### PAGE-01: Beranda OSS Indonesia
- **Purpose:** Pintu masuk layanan OSS Indonesia dengan kartu ringkasan status dokumen, akses cepat menu Informasi (Panduan, KBLI, Regulasi), dan akses langsung ke regulasi studi kasus utama.
- **User Actions:** Membuka Daftar Regulasi, langsung membuka Detail Regulasi *Permen ESDM No. 5 Tahun 2021*, atau menuju halaman Tersimpan Offline.

### PAGE-02: Daftar Regulasi Perizinan
- **Purpose:** Menemukan regulasi berdasarkan kata kunci, filter sektor usaha, dan urutan tanggal/nama.
- **Information Components:** Search bar, filter chip sektor (`Semua`, `Energi dan Sumber Daya Mineral`, `Lintas Sektor / UMK`, `Investasi & Perizinan`), dropdown pengurutan, serta kartu regulasi dengan jumlah lampiran PDF.

### PAGE-03: Detail Regulasi & Daftar Lampiran (UX-04)
- **Purpose:** Menampilkan metadata lengkap peraturan dan daftar seluruh lampiran berformat `PDF` dengan identitas yang jelas.
- **Information Components:** Badge sektor & kode KBLI, judul peraturan, nomor peraturan, tanggal pengundangan, filter & urutkan lampiran, serta `AttachmentCard` (nama resmi, nama file `.pdf`, badge `PDF`, ukuran, jumlah halaman, kategori, status `Tersimpan Offline`, dan 3 tombol aksi: `Buka PDF`, `Ringkasan`, `Unduh`).

### PAGE-04: In-App PDF Viewer (UX-01)
- **Purpose:** Membaca dokumen lampiran PDF secara langsung tanpa meninggalkan aplikasi.
- **Information Components:** Header judul & badge ukuran/cache, toolbar pencarian kata kunci di dalam PDF + *quick chips* (`NIB`, `KBLI`, `Risiko`, `5 (lima) hari`), kontrol *Zoom* (`85%`–`130%`), pemilih halaman, lembar halaman dokumen PDF, serta *bottom action bar* (`Unduh PDF` & `Buka di Pembaca PDF Lain`).

### PAGE-05: Dialog Pemulihan Kesalahan / Error Recovery Modal (UX-03 & UX-02)
- **Purpose:** Menangani *Moment of Truth* saat dokumen PDF gagal dimuat (`403`, `Timeout`, `Offline`) tanpa membuat pengguna bingung atau terjebak.
- **Information Components:** Toggle perbandingan visual *Solusi Baru (UX-03)* vs *Bug Asli 403 (Worksheet 1)*, pesan kesalahan bahasa sederhana, dan 4 tombol aksi pemulihan:
  1. **Coba Lagi via Server Cadangan (`US-04`)**
  2. **Unduh Dokumen PDF (`US-02`)**
  3. **Baca Ringkasan Inti Persyaratan Tanpa PDF**
  4. **Buka Melalui Aplikasi Pembaca PDF Lain**

### PAGE-06: Tersimpan Offline & Riwayat Unduhan
- **Purpose:** Memungkinkan pengguna mengelola berkas lampiran yang sudah tersimpan di *Offline Cache* (`localStorage`) dan melihat riwayat unduhan PDF.
- **User Actions:** Membuka ulang dokumen langsung dari cache (tetap berhasil walau mode *Offline* aktif), mengunduh ulang, atau menghapus dari cache melalui modal konfirmasi.

---

## 5. User Flow

### 5.1 Flow: Membuka Lampiran PDF (Normal vs Error Recovery)
```text
Detail Regulasi (PAGE-03)
    |
    v
Pilih Lampiran (Identitas Nama, Ukuran & Badge PDF terlihat - UX-04)
    |
    v
Klik "Buka PDF"
    |
    +---- Normal / Tersedia di Offline Cache
    |         |
    |         v
    |     In-App PDF Viewer Terbuka (UX-01)
    |         |-- Cari Kata Kunci & Highlight
    |         |-- Atur Zoom / Pilih Halaman
    |         |-- Otomatis Tersimpan di Offline Cache
    |         +-- Unduh PDF / Buka Pembaca Eksternal (UX-02)
    |
    +---- Gagal Memuat (Error 403 / Timeout / Offline belum dicache)
              |
              v
          4-Tier Error Recovery Modal (UX-03)
              |-- [1] Coba Lagi -> Muat ulang langsung -> In-App PDF Viewer (US-04)
              |-- [2] Unduh PDF -> File .pdf terunduh + tersimpan offline (US-02)
              |-- [3] Baca Ringkasan Inti -> Modal Teks Syarat NIB/KBLI (UX-02)
              +-- [4] Buka Pembaca PDF Lain -> Reader eksternal + feedback
```

---

## 6. Empty States

| Halaman / Kondisi | Pesan Empty State | Aksi Utama |
| :--- | :--- | :--- |
| Filter Regulasi tidak ditemukan | "Tidak ada regulasi yang cocok dengan kata kunci atau sektor ini." | `Reset Filter` |
| Filter Lampiran tidak ditemukan | "Tidak ada dokumen lampiran yang sesuai dengan pencarian Anda." | `Tampilkan Semua Lampiran` |
| Pencarian kata di dalam PDF nihil | "Kata kunci tidak ditemukan pada halaman yang dipilih." | `Hapus Pencarian` |
| Belum ada dokumen di Offline Cache | "Belum ada dokumen lampiran yang disimpan untuk akses offline." | `Jelajahi Regulasi` |
| Belum ada riwayat unduhan | "Belum ada dokumen PDF yang diunduh pada sesi ini." | `Buka Detail Regulasi` |

---

## 7. UX Error Prevention & Constraints
- Penghapusan dokumen dari *Offline Cache* wajib menampilkan modal konfirmasi (`Batal` / `Hapus`).
- Perubahan *zoom* dan penyimpanan cache langsung bertahan setelah halaman dimuat ulang (`reload`).
- Tidak ada tombol atau tab navigasi mati (*dead link*).
- Seluruh fitur tetap berada di dalam ruang lingkup akses informasi regulasi PDF OSS Indonesia.

**End of UX-SPEC v1.0**
