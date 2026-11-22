---
name: govtech-mobile-ux-resilience
description: Standar rekayasa interaksi (HCI), aksesibilitas dokumen regulasi PDF, progressive error recovery (Nielsen Heuristic #9), dan ketahanan layanan mandiri untuk aplikasi layanan publik pemerintah (GovTech Mobile seperti OSS Indonesia).
---

# Skill: GovTech Mobile UX Resilience & Document Accessibility (`govtech-mobile-ux-resilience`)

Skill ini digunakan bersama **Product Requirements Document (PRD)** pada proses **Vibe Coding (Pendekatan 2: PRD + Skill)** untuk meningkatkan kualitas pengalaman pengguna (UX), pemulihan kesalahan (*error recovery*), serta keterbacaan dokumen hukum/regulasi pada aplikasi mobile **OSS Indonesia**.

## 1. Aturan Desain & Implementasi Wajib (Skill Rules)

1. **Rule 1 — Interactive In-App Document Reader & Offline Caching (Memperkuat UX-01)**:
   - Pencarian kata kunci di dalam dokumen PDF (*In-Document Keyword Search & Highlight*).
   - Kontrol perbesaran teks/dokumen (*Zoom Control* `85%`–`130%`) dan navigasi per halaman.
   - Penyimpanan lokal (*Offline Cache*) agar dokumen yang sudah diunduh/dibuka tetap bisa diakses saat server error.
2. **Rule 2 — Multi-Tier Progressive Error Recovery & Before/After Diagnostic (Memperkuat UX-02 & UX-03)**:
   - Mengganti pesan teknis `403 : Authentication failed` dengan bahasa sederhana dan empatik.
   - Menyediakan 4 jalur pemulihan: *Coba Lagi*, *Unduh PDF*, *Buka di Pembaca Eksternal*, dan *Baca Ringkasan Inti Persyaratan (Mode Darurat Tanpa PDF)*.
   - Menyediakan toggle perbandingan visual *Before (Bug Asli Worksheet 1)* vs *After (Desain Baru UX-03)*.
3. **Rule 3 — Rich Document Identity & Quick Peek Summary (Memperkuat UX-04)**:
   - Menampilkan nama dokumen, nama file `.pdf`, badge format `PDF`, ukuran berkas, jumlah halaman, tag kategori, status cache, dan fitur *Intip Ringkasan*.
4. **Rule 4 — Real-Time UX Metric Verification in Simulator Panel**:
   - Menyediakan simulasi multi-kondisi dan indikator pencapaian target pengujian Worksheet 8 (`UX-01` s/d `UX-04`).
