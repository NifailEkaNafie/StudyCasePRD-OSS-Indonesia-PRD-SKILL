---
name: govtech-mobile-ux-resilience
description: Standar rekayasa interaksi (HCI), aksesibilitas dokumen regulasi PDF, progressive error recovery (Nielsen Heuristic #9), dan ketahanan layanan mandiri untuk aplikasi layanan publik pemerintah (GovTech Mobile seperti OSS Indonesia).
---

# Skill: GovTech Mobile UX Resilience & Document Accessibility (`govtech-mobile-ux-resilience`)

Skill ini digunakan bersama **Product Requirements Document (PRD)** pada proses **Vibe Coding (Pendekatan 2: PRD + Skill)** untuk meningkatkan kualitas pengalaman pengguna (UX), pemulihan kesalahan (*error recovery*), serta keterbacaan dokumen hukum/regulasi pada aplikasi mobile **OSS Indonesia**.

## 1. Konteks & Tujuan Skill

Pada pendekatan **Hanya PRD**, sistem mengimplementasikan kebutuhan fungsional dasar (`UX-01` s/d `UX-04`). Namun, dalam aplikasi layanan publik pemerintah (*GovTech*) seperti **OSS Indonesia**, pelaku usaha (seperti Persona **Yuda**, 21 tahun, mahasiswa pemilik usaha mandiri) sering menghadapi:
1. Dokumen regulasi PDF yang panjang dan penuh istilah hukum/KBLI teknis.
2. Kegagalan autentikasi berkas di sisi server (`403: Authentication failed`) atau jaringan tidak stabil pada *Moment of Truth (MOT)*.
3. Kebingungan dalam membedakan isi antar-lampiran (`Lampiran I`, `II`, `III`, `IV`, `Abstrak`) sebelum mengunduh atau membukanya.

Oleh karena itu, Skill ini mewajibkan **4 Standar Tambahan Rekayasa Interaksi** di atas spesifikasi PRD dasar.

---

## 2. Aturan Desain & Implementasi Wajib (Skill Rules)

### Rule 1 — Interactive In-App Document Reader & Offline Caching (Memperkuat UX-01)
Ketika membangun komponen penampil dokumen PDF (*In-App PDF Viewer*):
- **In-Document Keyword Search & Highlight**: Sediakan kolom pencarian kata kunci di dalam dokumen (beserta *quick-filter chips* seperti `"KBLI"`, `"NIB"`, `"Risiko"`, `"Persyaratan"`) yang menyorot pasal relevan secara instan.
- **Zoom & Readability Control**: Sediakan tombol pengatur ukuran teks/zoom (`85%`, `100%`, `115%`, `130%`) dan filter halaman agar nyaman dibaca di layar ponsel kecil.
- **Offline Availability Cache**: Tandai dokumen yang telah dibuka atau diunduh sebagai **`Tersimpan Offline`** sehingga pengguna tetap dapat membukanya meskipun server OSS sedang mengalami gangguan (`403` / *Offline*).

### Rule 2 — Multi-Tier Progressive Error Recovery & Before/After Diagnostic (Memperkuat UX-02 & UX-03)
Mengacu pada **Nielsen's Usability Heuristic #9 (*Help users recognize, diagnose, and recover from errors*)**:
- **Bahasa Manusia & Empatik**: Dilarang menampilkan kode HTTP mentah (`403 : Authentication failed`) sebagai pesan utama. Jelaskan masalah dalam bahasa sederhana yang tidak menyalahkan pengguna.
- **4 Jalur Pemulihan Berlapis (*4-Tier Fallback*)**:
  1. **Jalur 1 (Retry)**: Tombol **Coba Lagi (Muat Ulang Server Cadangan)** yang memulihkan sesi dokumen langsung dari halaman detail regulasi tanpa mengulang pencarian dari awal (`US-04`).
  2. **Jalur 2 (Local Download)**: Tombol **Unduh Dokumen PDF** dengan indikator ukuran berkas yang jelas (`US-02`).
  3. **Jalur 3 (External Reader)**: Opsi **Buka di Aplikasi Pembaca PDF Lain** di perangkat pengguna.
  4. **Jalur 4 (Emergency HTML Summary Fallback)**: Tombol **Baca Ringkasan Inti Persyaratan (Tanpa PDF)** agar pelaku usaha tetap memperoleh informasi syarat NIB & KBLI meskipun berkas PDF gagal dimuat.
- **Before vs After Bug Comparison Toggle**: Sediakan fitur pembanding visual antara tampilan error asli aplikasi OSS (`Terjadi Kesalahan: 403 : Authentication failed` pada Worksheet 1) dan tampilan solusi UX baru.

### Rule 3 — Rich Document Identity & Quick Peek Summary (Memperkuat UX-04)
Pada daftar lampiran di halaman Detail Regulasi:
- Tampilkan **Badge Format (`PDF`)**, **Ukuran File (`2.4 MB`)**, **Jumlah Halaman (`3 Hal`)**, **Kategori Lampiran** (`Standar PB UMKU & KBLI`), serta **Status Ketersediaan** (`Siap Dibuka` / `Tersimpan Offline`).
- Sediakan tombol **Intip Ringkasan (*Quick Peek*)** pada setiap kartu lampiran agar pengguna dapat memastikan kecocokan isi dokumen sebelum membuka atau mengunduh berkas penuh.

### Rule 4 — Real-Time UX Metric Verification in Simulator Panel
Pada komponen `SimulatorPanel.jsx`:
- Sediakan skenario simulasi lengkap: **Normal (200 OK)**, **Error 403 Auth Failed (Bug Asli Worksheet 1)**, **Jaringan Lambat / Timeout**, dan **Mode Offline Cache**.
- Tampilkan indikator pelacak pemenuhan target pengujian usability dari **Worksheet 8** (`UX-01`, `UX-02`, `UX-03`, `UX-04`) secara *real-time* saat pengguna berinteraksi dengan prototipe.
