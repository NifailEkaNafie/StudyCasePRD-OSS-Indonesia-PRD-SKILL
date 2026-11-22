# PRODUCT REQUIREMENTS DOCUMENT (PRD) — VIBE CODE: PRD + SKILL

## Fitur: Penampil Dokumen Lampiran Regulasi Terintegrasi & Pemulihan Kendala Akses PDF pada Aplikasi OSS Indonesia (Diperkuat dengan Skill `govtech-mobile-ux-resilience`)

- **Versi**: 1.1.0 (PRD + Agent Skill Edition)
- **Status**: Approved for Implementation (Vibe Coding — Worksheet 12)
- **Nama Penyusun**: Nifail Eka Nafie
- **NIM**: 202310370311344
- **Kelas**: Rekayasa Interaksi C
- **Jenis Produk**: Mobile Application (Aplikasi Layanan Perizinan Berusaha — OSS Indonesia)
- **Sumber Riset**: Sintesis Worksheet 1 (UX Detective) s/d Worksheet 8 (UX Requirements & User Stories)
- **Agent Skill Terintegrasi**: [`SKILL.md`](./SKILL.md) (`.agents/skills/govtech-mobile-ux-resilience/SKILL.md`)

---

## 1. Product Overview

### 1.1 Latar Belakang
**OSS Indonesia (Online Single Submission)** adalah aplikasi mobile layanan perizinan berusaha berbasis risiko yang dikelola pemerintah (Kementerian Investasi/BKPM) untuk membantu pelaku usaha mengurus Nomor Induk Berusaha (NIB) serta memahami regulasi dan standar kegiatan usaha (KBLI) secara elektronik.

Berdasarkan hasil investigasi **UX Detective (Worksheet 1)**, perumusan masalah **5W1H & HMW (Worksheet 2)**, pemetaan **User & Stakeholder (Worksheet 3)**, serta **Observasi & Wawancara Pengguna U1–U5 (Worksheet 4 & 5)**, ditemukan bahwa pelaku usaha sangat bergantung pada menu **Informasi -> Regulasi** untuk membaca rincian persyaratan hukum sebelum mengajukan izin.

Namun, pada saat pengguna membuka halaman **Detail Regulasi** (seperti *Peraturan Menteri ESDM Nomor 5 Tahun 2021 tentang Standar Kegiatan Usaha dan Produk pada Penyelenggaraan Perizinan Berusaha Berbasis Risiko*) dan menekan salah satu dokumen lampiran berformat PDF (misalnya *Lampiran III*), sistem mengalami kegagalan dengan menampilkan pesan teknis **`Terjadi Kesalahan: 403 : Authentication failed`** dan layar kosong.

### 1.2 Product Vision
Menyediakan pengalaman akses, pembacaan, pencarian isi pasal, penyimpanan offline, dan pengunduhan dokumen lampiran regulasi berformat PDF yang **andal, transparan, dan bebas jalan buntu (*no dead-end UI*)** pada aplikasi mobile OSS Indonesia, sehingga pelaku usaha dapat memahami persyaratan hukum perizinan secara mandiri tanpa hambatan teknis.

### 1.3 Target Pengguna
- **Core User**: Pelaku usaha mandiri (UMKM, mahasiswa wirausaha, maupun pemilik bisnis baru) yang menggunakan aplikasi OSS Indonesia.
- **Secondary User**: Petugas layanan bantuan OSS.
- **Stakeholder**: Pengelola sistem aplikasi OSS Indonesia (Kementerian Investasi/BKPM).

---

## 2. User Problem & Design Challenge (Worksheet 1–7)

### 2.1 Temuan Riset Utama
1. **Kegagalan Membuka Lampiran PDF (Responden U5 - Worksheet 5)**:
   > *"Aku mencoba membuka lampiran dokumen yang formatnya PDF ... kendalanya, lampiran PDF tersebut tidak bisa dibuka."* — **U5**
2. **Dampak Emosional pada Empathy Map (Worksheet 6)**:
   - **Think & Feel**: Merasa tidak berdaya (*helpless*) dan jengkel saat dokumen lampiran regulasi berformat PDF gagal dibuka, padahal rincian persyaratan hukum ada di dalam berkas tersebut.
3. **Moment of Truth / MOT (Worksheet 7)**:
   - Masalah terbesar terjadi pada tahap **During**, yaitu ketika pengguna menekan tautan lampiran regulasi berformat PDF pada halaman detail regulasi, tetapi dokumen gagal dimuat (`403 : Authentication failed`).

### 2.2 Problem Statement (Worksheet 2)
**Pelaku usaha yang menggunakan aplikasi OSS Indonesia untuk mengakses layanan perizinan berusaha secara mandiri** membutuhkan akses terhadap informasi regulasi yang tersedia pada aplikasi, tetapi mengalami hambatan ketika file lampiran regulasi berformat PDF tidak dapat dibuka atau ditampilkan setelah dipilih pada halaman detail regulasi, sehingga pengguna tidak dapat memperoleh informasi yang terdapat dalam dokumen dan proses pencarian maupun pemahaman informasi regulasi menjadi terganggu.

### 2.3 Design Challenge Terpilih (How Might We - Worksheet 2)
> *"How might we membantu pengguna mengakses file lampiran regulasi so that pengguna dapat memperoleh informasi yang dibutuhkan tanpa mengalami hambatan?"*

---

## 3. User Persona (Worksheet 6)

- **Nama Persona**: Yuda (nama samaran)
- **Usia**: 21 Tahun
- **Pekerjaan**: Mahasiswa yang membuka usaha mandiri di rumah
- **Kutipan Persona**:
  > *"Saya ingin mengurus izin usaha mandiri dengan cepat dan jelas, tapi alurnya membingungkan saat dilempar dari aplikasi ke web, ditambah lampiran aturan PDF-nya tidak bisa dibuka sama sekali."*

---

## 4. Pemetaan Insight → Need → Requirement (Worksheet 8) & Penguatan Skill

| ID | Research Insight | User Need | Functional Requirement (PRD) | Penguatan via Agent Skill (`SKILL.md`) | Prioritas & Target |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **UX-01** | Wawancara U5 pada Worksheet 5 menunjukkan pengguna mencoba membuka lampiran PDF pada halaman detail regulasi, tetapi tidak dapat dibuka. | Pengguna membutuhkan akses untuk membuka dan membaca lampiran PDF secara langsung tanpa kendala. | Sistem harus menyediakan fungsi untuk membuka dan menampilkan dokumen PDF pada halaman detail regulasi (*In-App PDF Viewer*). | **Rule 1 Skill**: Menambahkan pencarian kata kunci di dalam PDF (*keyword highlight*), kontrol *zoom* (`85%`–`130%`), filter halaman, dan penyimpanan *Offline Cache*. | **P1 – Tinggi** (Minimal 4 dari 5 peserta berhasil tanpa bantuan) |
| **UX-02** | Worksheet 3, 5, dan 6 mencatat harapan agar PDF tetap dapat diperoleh/diunduh dengan stabil jika tampilan langsung gagal. | Pengguna membutuhkan alternatif akses agar tetap dapat memperoleh dokumen ketika PDF tidak dapat ditampilkan secara langsung. | Sistem harus menyediakan pilihan untuk mengunduh dokumen PDF atau membukanya melalui aplikasi pembaca PDF lain. | **Rule 2 Skill**: Menambahkan *Mode Darurat Baca Ringkasan Inti Persyaratan (HTML Fallback)* serta pengunduhan yang otomatis mengaktifkan status *Tersimpan Offline*. | **P2 – Sedang** (Minimal 4 dari 5 peserta menemukan opsi unduh) |
| **UX-03** | Worksheet 3 dan 7 menunjukkan perlunya petunjuk yang jelas ketika lampiran gagal dibuka dan tindakan selanjutnya. | Pengguna membutuhkan informasi jelas mengenai kondisi ketika dokumen gagal dibuka serta tindakan yang dapat dilakukan selanjutnya. | Sistem harus menampilkan pesan kesalahan berbahasa sederhana ketika PDF gagal dibuka serta menyediakan pilihan *Coba Lagi* atau *Unduh*. | **Rule 2 Skill**: Menerapkan *4-Tier Progressive Error Recovery* dan menyediakan fitur pembanding visual *Before (Bug Asli 403 Worksheet 1)* vs *After (Desain Baru UX-03)*. | **P2 – Sedang** (Minimal 4 dari 5 peserta memahami pesan & tindakan) |
| **UX-04** | Worksheet 7 menunjukkan perlunya identitas lampiran yang jelas agar pengguna mengenali dokumen sebelum membukanya. | Pengguna membutuhkan informasi nama dan format dokumen yang jelas sebelum memilih lampiran regulasi. | Sistem harus menampilkan nama dokumen dan format file (`PDF`) pada bagian lampiran di halaman detail regulasi. | **Rule 3 Skill**: Menampilkan badge format `PDF`, ukuran berkas, jumlah halaman, tag kategori KBLI, status *Offline Cache*, serta tombol *Intip Ringkasan (Quick Peek)*. | **P3 – Rendah** (Minimal 4 dari 5 peserta mengenali dokumen) |

---

## 5. User Stories (Worksheet 8 Bagian B)

1. **US-01**: *As a* pengguna aplikasi OSS Indonesia yang membutuhkan informasi regulasi, *I want to* membuka lampiran PDF secara langsung dari halaman detail regulasi, *so that* saya dapat membaca informasi yang dibutuhkan untuk memahami persyaratan perizinan usaha.
2. **US-02**: *As a* pengguna aplikasi OSS Indonesia, *I want to* mengunduh dokumen PDF atau membukanya melalui aplikasi pembaca PDF lain ketika dokumen tidak dapat ditampilkan secara langsung, *so that* saya tetap dapat memperoleh informasi regulasi yang dibutuhkan.
3. **US-03**: *As a* pengguna aplikasi OSS Indonesia, *I want to* mendapatkan pesan yang jelas ketika lampiran PDF gagal dibuka, *so that* saya dapat memahami kendala yang terjadi dan mengetahui tindakan selanjutnya.
4. **US-04**: *As a* pengguna aplikasi OSS Indonesia, *I want to* mencoba kembali membuka lampiran PDF dari halaman detail regulasi, *so that* saya tidak perlu mengulangi proses pencarian dokumen dari awal.
5. **US-05**: *As a* pengguna aplikasi OSS Indonesia, *I want to* melihat nama dan format dokumen pada bagian lampiran regulasi, *so that* saya dapat mengenali dokumen yang sesuai sebelum membukanya.

---
**End of PRD v1.1.0 (PRD + Skill) — Nifail Eka Nafie (202310370311344)**
