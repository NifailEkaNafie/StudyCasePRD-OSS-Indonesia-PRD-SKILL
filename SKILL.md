---
name: govtech-mobile-ux-resilience
description: Standar rekayasa interaksi (HCI), aksesibilitas dokumen regulasi PDF, progressive error recovery (Nielsen Heuristic #9), penyimpanan offline persisten, dan ketahanan layanan mandiri untuk aplikasi layanan publik pemerintah (GovTech Mobile seperti OSS Indonesia).
---

# Skill: GovTech Mobile UX Resilience & Document Accessibility (`govtech-mobile-ux-resilience`)

Skill ini digunakan bersama **Product Requirements Document (`PRD.md`)** dan paket spesifikasi wajib (`AGENTS.md`, `UX-SPEC.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `ACCEPTANCE-CRITERIA.md`) pada proses **Vibe Coding (Pendekatan 2: PRD + Skill)** untuk menghasilkan aplikasi **OSS Indonesia** yang benar-benar berfungsi, persisten, responsif, dan teruji.

## 1. Dokumen Sumber Kebenaran Wajib

Sebelum mengimplementasikan atau memodifikasi kode, agent wajib mematuhi keenam dokumen spesifikasi berikut:
1. `PRD.md` / `PRD.txt` — Kebutuhan produk & prioritas (`UX-01` s/d `UX-04`, `FR-01` s/d `FR-05`).
2. `AGENTS.md` — Instruksi arsitektur komponen, persistensi data, dan aturan kualitas kode.
3. `UX-SPEC.md` — Sitemap, spesifikasi 6 halaman (`PAGE-01` s/d `PAGE-06`), *user flow*, dan *empty states*.
4. `DESIGN-SYSTEM.md` — Token warna OSS Maroon `#8B1E24` & Navy `#1E3A8A`, tipografi, *spacing* `4px`, dan *responsive breakpoints*.
5. `INTERACTION-SPEC.md` — Perilaku interaksi *In-App PDF Viewer*, *4-Tier Error Recovery*, filter/urut, dan konfirmasi hapus.
6. `ACCEPTANCE-CRITERIA.md` — Matriks kriteria penerimaan (`AC-001` s/d `AC-015`) dan laporan pengujian aktual.

## 2. Empat Aturan Inti Skill (Skill Rules)

### Rule 1 — Interactive In-App Document Reader & Persistent Offline Cache (Memperkuat UX-01)
- Sediakan pencarian kata kunci di dalam dokumen PDF (*In-Document Keyword Search & Highlight* + *match count* + *quick chips*).
- Sediakan kontrol *Zoom* (`85%`–`130%`) dan navigasi per halaman.
- Simpan status *Offline Cache*, riwayat unduhan, bookmark regulasi, dan preferensi *zoom* secara persisten pada `localStorage` (`storageService.js`).

### Rule 2 — Multi-Tier Progressive Error Recovery & Before/After Diagnostic (Memperkuat UX-02 & UX-03)
- Patuhi **Nielsen's Heuristic #9**: ganti kode teknis `403 : Authentication failed` dengan pesan bahasa Indonesia yang sederhana dan empatik.
- Sediakan **4 jalur pemulihan berlapis**: (1) *Coba Lagi via Server Cadangan* tanpa mengulang pencarian (`US-04`), (2) *Unduh Dokumen PDF* (`US-02`), (3) *Baca Ringkasan Inti Persyaratan (HTML Fallback)*, dan (4) *Buka di Pembaca PDF Eksternal*.
- Sediakan *toggle* perbandingan visual **Solusi Baru (UX-03)** vs **Bug Asli (Worksheet 1)**.

### Rule 3 — Rich Document Identity, Filtering & Confirmation Safety (Memperkuat UX-04)
- Tampilkan identitas lengkap lampiran (nama resmi, `.pdf`, badge `PDF`, ukuran, halaman, kategori KBLI, status `Tersimpan Offline`) dan tombol **Intip Ringkasan**.
- Sediakan pencarian, filter sektor/offline, dan pengurutan yang konsisten beserta *empty state* yang informatif.
- Wajibkan **Modal Konfirmasi Hapus** sebelum menghapus dokumen dari *Offline Cache* atau membersihkan riwayat unduhan.

### Rule 4 — Automated Verification & Responsive Multi-Device Validation
- Bangun unit test otomatis (`npm test`) untuk memvalidasi pencarian, filter, pengurutan, akses *offline cache*, dan alur *error recovery*.
- Pastikan tata letak responsif untuk Desktop (`Sidebar 240px`), Tablet, dan Mobile (`Bottom Nav`) dengan opsi toggle **Pratinjau Frame Mobile** di `SimulatorPanel`.
