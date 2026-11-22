# Panduan Kontribusi & Standar Pengembangan (CONTRIBUTING.md)

Proyek ini merupakan implementasi **Vibe Coding (Pendekatan 2: PRD + Skill)** untuk studi kasus perbaikan pengalaman pengguna (UX) pada aplikasi mobile **OSS Indonesia (Online Single Submission)**, khususnya pada alur **Akses dan Pembacaan Dokumen Lampiran Regulasi Berformat PDF**.

## 1. Identitas Mahasiswa & Studi Kasus

- **Nama**: Nifail Eka Nafie
- **NIM**: 202310370311344
- **Kelas**: Rekayasa Interaksi C
- **Produk yang Dianalisis**: Aplikasi Mobile OSS Indonesia (Kementerian Investasi / BKPM)
- **Fokus Masalah (Worksheet 1–8)**: Kegagalan membuka file lampiran regulasi berformat PDF (`403: Authentication failed`) pada halaman detail regulasi.
- **Agent Skill yang Digunakan**: `govtech-mobile-ux-resilience` ([`SKILL.md`](./SKILL.md))

## 2. Alur Kerja Git & Semantic Commit

Repositori ini menerapkan standar **Conventional Commits (Semantic Commit)** yang divalidasi melalui `.githooks/commit-msg`.

```text
<type>(<scope>): <subject>
```

| Type | Keterangan |
| :--- | :--- |
| `feat` | Penambahan fitur baru sesuai PRD (UX-01 s/d UX-04) & aturan `SKILL.md` |
| `fix` | Perbaikan masalah UX atau penanganan error 403 lampiran PDF |
| `docs` | Pembaruan dokumentasi (`PRD.txt`, `PRD.md`, `SKILL.md`, `CHANGELOG.md`, `README.md`) |
| `style` | Penyesuaian visual antarmuka aplikasi OSS Indonesia |
| `refactor` | Penyempurnaan modularitas komponen React |
| `chore` | Konfigurasi proyek Vite, linter `.oxlintrc.json`, dan Git Hooks |
