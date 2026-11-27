# OSS Indonesia — Vibe Code (Pendekatan 2: PRD + Skill)

Repositori ini berisi implementasi lengkap aplikasi **Penampil & Pengelola Dokumen Lampiran Regulasi PDF Terintegrasi pada Aplikasi OSS Indonesia** menggunakan pendekatan **Vibe Coding (PRD + Skill)** untuk tugas **Worksheet 12 — Mata Kuliah Rekayasa Interaksi**.

Aplikasi ini dibangun secara **Specification-Driven** berdasarkan 6 dokumen wajib (*PRD + Skill Suite*) hasil sintesis **Worksheet 1–8**.

---

## 👤 Informasi Mahasiswa

| Atribut | Keterangan |
| :--- | :--- |
| **Nama** | Nifail Eka Nafie |
| **NIM** | 202310370311344 |
| **Kelas** | Rekayasa Interaksi C |
| **Produk Studi Kasus** | Aplikasi Mobile OSS Indonesia (Kementerian Investasi / BKPM) |
| **Fokus Masalah (WS 1–8)** | Kegagalan membuka file lampiran regulasi berformat PDF (`403: Authentication failed`) pada halaman detail regulasi |
| **Pendekatan Repositori** | **Vibe Code — PRD + Skill (`AGENTS.md` + `UX-SPEC` + `DESIGN-SYSTEM` + `INTERACTION-SPEC` + `ACCEPTANCE-CRITERIA` + `SKILL.md`)** |

---

## 📚 Paket Dokumentasi PRD + Skill di Repositori Ini

1. 📋 **[PRD.md](./PRD.md)** / **[PRD.txt](./PRD.txt)** — Product Requirements Document (12 bagian, `FR-01`..`FR-05`, `UX-01`..`UX-04`, `US-01`..`US-05`).
2. 🤖 **[AGENTS.md](./AGENTS.md)** — Instruksi arsitektur, prinsip *Specification-Driven Development*, aturan persistensi, dan alur kerja AI Coding Agent.
3. 🧭 **[UX-SPEC.md](./UX-SPEC.md)** — Sitemap, spesifikasi 6 halaman (`PAGE-01`..`PAGE-06`), *User Flow*, dan *Empty States*.
4. 🎨 **[DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md)** — Design tokens (OSS Maroon `#8B1E24`, Navy `#1E3A8A`, warna semantik), tipografi, *spacing* `4px`, dan *responsive breakpoints*.
5. ⚡ **[INTERACTION-SPEC.md](./INTERACTION-SPEC.md)** — Perilaku interaksi *In-App PDF Viewer*, *4-Tier Error Recovery*, filter/sort, *Offline Cache*, dan modal konfirmasi hapus.
6. ✅ **[ACCEPTANCE-CRITERIA.md](./ACCEPTANCE-CRITERIA.md)** — Kriteria penerimaan (`AC-001`..`AC-015`) beserta **Test Execution Report** (6/6 automated tests **Pass**).
7. 🧠 **[SKILL.md](./SKILL.md)** — Agent Skill `govtech-mobile-ux-resilience`.
8. 📝 **[CHANGELOG.md](./CHANGELOG.md)** & **[Semantic.txt](./Semantic.txt)** — Catatan perubahan fitur & konvensi *Semantic Commit*.

---

## ✨ Fitur Utama Aplikasi Jadi (`oss-mobile/`)

- **Tata Letak Responsif Multi-Device (`AppShell`)**: Desktop Sidebar (`240px`), Tablet *adaptive*, Mobile *sticky bottom nav*, plus **Toggle Mode Pratinjau (`Responsif` / `Frame Mobile 430px`)** untuk demo.
- **Pencarian, Filter Sektor & Pengurutan Regulasi (`PAGE-02`)**: Mendukung pencarian berdasarkan Judul, Nomor, Sektor, dan kode **KBLI**, lengkap dengan *Bookmark* dan *Empty State*.
- **Detail Regulasi & Identitas Lampiran PDF (`PAGE-03` — `UX-04`)**: Menampilkan nama resmi, nama berkas `.pdf`, badge `PDF`, ukuran, jumlah halaman, kategori KBLI, status `Tersimpan Offline`, serta filter & pengurutan lampiran.
- **In-App PDF Viewer Interaktif (`PAGE-04` — `UX-01`)**: Pencarian kata kunci di dalam dokumen PDF (*highlight* + penghitung kecocokan), *quick chips* (`NIB`, `KBLI`, `Risiko`, `5 (lima) hari`), *Zoom* (`85%`–`130%`) persisten, dan navigasi per halaman.
- **Unduhan Berkas `.pdf` Valid & Mode Darurat Ringkasan (`UX-02`)**: Menghasilkan file biner `%PDF-1.4` yang benar-benar bisa dibuka di perangkat, mencatat riwayat unduhan, serta menyediakan **Ringkasan Inti Persyaratan Regulasi** tanpa harus membuka PDF.
- **4-Tier Progressive Error Recovery (`PAGE-05` — `UX-03`)**: Mengganti `403: Authentication failed` dengan bahasa Indonesia sederhana, 4 aksi pemulihan (*Coba Lagi via Server Cadangan*, *Unduh PDF*, *Baca Ringkasan Inti*, *Pembaca PDF Eksternal*), dan **Toggle Perbandingan Visual Before (Bug Asli Worksheet 1) vs After (Solusi UX-03)**.
- **Tersimpan Offline & Riwayat Unduhan Persisten (`PAGE-06`)**: Tersimpan permanen di `localStorage` (bertahan setelah *reload*), dilengkapi **Modal Konfirmasi Hapus** agar aman dari penghapusan tidak sengaja.
- **Simulator Panel 4 Skenario**: Uji langsung **Normal (200 OK)**, **Error 403 (Bug Asli WS 1)**, **Timeout Server Lambat**, dan **Mode Offline (Cache Hit vs Cache Miss)**.

---

## 🚀 Cara Menjalankan & Menguji Aplikasi

```powershell
cd oss-mobile
npm install
npm test       # Menjalankan 6 automated acceptance tests
npm run build  # Verifikasi build produksi
npm run dev    # Menjalankan aplikasi live di http://localhost:5174/
```
