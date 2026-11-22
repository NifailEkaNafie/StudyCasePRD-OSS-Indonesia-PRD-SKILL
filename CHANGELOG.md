# Changelog — OSS Indonesia Mobile (Vibe Code: PRD + Skill)

Seluruh perubahan penting pada proyek **OSS Indonesia Mobile (Pendekatan 2: Vibe Code PRD + Skill)** didokumentasikan pada berkas ini.
Format penulisan mengacu pada [Keep a Changelog](https://keepachangelog.com/id-ID/1.0.0/) dan mengikuti standar **Semantic Commit / Conventional Commits**.

- **Nama Mahasiswa**: Nifail Eka Nafie
- **NIM**: 202310370311344
- **Kelas**: Rekayasa Interaksi C
- **Studi Kasus**: Perbaikan UX Akses Lampiran Regulasi PDF pada Aplikasi OSS Indonesia (Worksheet 1–8)
- **Skill Terintegrasi**: `govtech-mobile-ux-resilience` ([`SKILL.md`](./SKILL.md))

---

## [1.1.0] - 2026-11-22 (Release: PRD + Agent Skill)

### Added (`feat`)
- **`docs(skill)` — Integrasi Agent Skill `govtech-mobile-ux-resilience`**:
  - Menambahkan spesifikasi `SKILL.md` (di root dan `.agents/skills/govtech-mobile-ux-resilience/SKILL.md`) yang mengatur 4 standar rekayasa interaksi tingkat lanjut di atas PRD dasar.
- **`feat(pdf-viewer)` — Implementasi UX-01 (P1) + Skill Rule 1 (Interactive Reader & Offline Cache)**:
  - Menambahkan fitur **Pencarian Kata Kunci di Dalam PDF (*In-Document Keyword Search & Highlight*)** beserta *quick chips* (`KBLI`, `NIB`, `Risiko`, `5 hari kerja`).
  - Menambahkan pengatur ukuran tampilan (**Zoom Control** `85%`, `100%`, `115%`, `130%`) dan filter halaman.
  - Menambahkan mekanisme **Simpan Offline Otomatis (*Offline Cache*)**: setiap berkas PDF yang telah dibuka atau diunduh otomatis tersimpan di perangkat sehingga tetap dapat diakses tanpa error meskipun server OSS mengalami gangguan.
- **`feat(quick-summary)` — Implementasi UX-02 (P2) + Skill Rule 2 (Emergency HTML Text Fallback)**:
  - Menambahkan komponen `QuickSummaryModal.jsx` (*Ringkasan Inti Persyaratan & KBLI*) sehingga apabila berkas PDF gagal dimuat, pelaku usaha (Persona **Yuda**) tetap dapat membaca intisari persyaratan hukum secara langsung tanpa terhambat.
- **`feat(attachment-list)` — Implementasi UX-04 (P3) + Skill Rule 3 (Rich Metadata & Quick Peek)**:
  - Memperkaya `AttachmentCard.jsx` dengan badge format **`PDF`**, ukuran berkas, jumlah halaman, tag kategori dokumen, indikator **`Tersimpan Offline`**, penanda kasus uji utama **Worksheet 1 & U5**, serta tombol **Intip Ringkasan**.
- **`feat(simulator)` — Implementasi SimulatorPanel + Skill Rule 4 (4-Scenario & Live UX Metric Tracker)**:
  - Menambahkan 4 mode simulasi: **Normal (200 OK)**, **Error 403 Auth Failed (Bug Asli Worksheet 1)**, **Jaringan Lambat / Timeout**, dan **Mode Offline Cache**.
  - Menambahkan **Live Checklist Target Pengujian Worksheet 8 (`UX-01`, `UX-02`, `UX-03`, `UX-04`)** yang memverifikasi ketercapaian indikator secara *real-time*.

### Fixed (`fix`)
- **`fix(error-recovery)` — Implementasi UX-03 (P2) + Skill Rule 2 (4-Tier Progressive Error Recovery & Before/After View)**:
  - Mengganti pesan error teknis `Terjadi Kesalahan: 403 : Authentication failed` dengan dialog pemulihan berlapis (*Coba Lagi via Server Cadangan*, *Unduh PDF*, *Baca Ringkasan Inti Tanpa PDF*, dan *Buka di Pembaca PDF Eksternal*).
  - Menambahkan toggle **Perbandingan Visual Before (Bug Asli Worksheet 1) vs After (Solusi UX-03)** langsung di dalam modal untuk memudahkan evaluasi desain.

---

## [1.0.0] - 2026-11-22 (Baseline: PRD Foundation)

### Added & Configured (`docs` & `chore`)
- **`docs(prd)`**: Menyusun `PRD.txt` dan `PRD.md` dari hasil sintesis Worksheet 1 s/d Worksheet 8.
- **`chore(repo)`**: Inisialisasi proyek React + Vite (`oss-mobile`), `.oxlintrc.json`, `.gitmessage`, dan Git Hooks (`.githooks/commit-msg`, `.githooks/pre-push`).
