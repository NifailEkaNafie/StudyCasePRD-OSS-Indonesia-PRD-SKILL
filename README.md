# OSS Indonesia Mobile — Vibe Code (Pendekatan 2: PRD + Skill)

Repositori ini berisi implementasi prototipe aplikasi mobile **OSS Indonesia (Online Single Submission)** menggunakan metode **Vibe Coding (Pendekatan 2: PRD + Skill)** untuk tugas **Worksheet 12 — Mata Kuliah Rekayasa Interaksi**.

Berbeda dengan repositori pertama (*Hanya PRD*), repositori kedua ini menggabungkan **Product Requirements Document (PRD)** dari **Worksheet 1–8** dengan **Agent Skill `govtech-mobile-ux-resilience`** ([`SKILL.md`](./SKILL.md)).

---

## 👤 Informasi Mahasiswa

| Atribut | Keterangan |
| :--- | :--- |
| **Nama** | Nifail Eka Nafie |
| **NIM** | 202310370311344 |
| **Kelas** | Rekayasa Interaksi C |
| **Produk yang Dianalisis** | Aplikasi Mobile OSS Indonesia (Kementerian Investasi / BKPM) |
| **Fokus Masalah Utama** | Kegagalan membuka file lampiran regulasi berformat PDF (`403: Authentication failed`) pada halaman detail regulasi |
| **Pendekatan Repositori Ini** | **Vibe Code — PRD + Skill (`govtech-mobile-ux-resilience`)** |

---

## ⚡ Perbandingan Hasil: Hanya PRD vs PRD + Skill

| Dimensi UX (Worksheet 8) | Repo 1: Hanya PRD | Repo 2: PRD + Skill (Repositori Ini) |
| :--- | :--- | :--- |
| **UX-01 (P1 - Tinggi)**<br>*In-App PDF Viewer* | Membuka dan menampilkan halaman dokumen PDF secara langsung di dalam aplikasi. | Dilengkapi **Pencarian Kata Kunci di Dalam PDF (*Keyword Highlight*)**, *Quick Filter Chips* (`KBLI`, `NIB`, `Risiko`), kontrol **Zoom (`85%`–`130%`)**, filter halaman, dan **Simpan Offline Otomatis (*Offline Cache*)**. |
| **UX-02 (P2 - Sedang)**<br>*Alternatif Akses Dokumen* | Menyediakan tombol **Unduh PDF** dan **Buka di Aplikasi Pembaca PDF Lain**. | Menambahkan **Mode Darurat: Baca Ringkasan Inti Persyaratan (HTML Text Fallback)** sehingga pelaku usaha tetap bisa membaca syarat NIB & KBLI meskipun file PDF gagal dimuat, ditambah akses instan dari *Offline Cache*. |
| **UX-03 (P2 - Sedang)**<br>*Pesan Kesalahan & Pemulihan* | Pesan kesalahan bahasa sederhana + tombol **Coba Lagi** dan **Unduh PDF**. | Menerapkan **4-Tier Progressive Error Recovery** (sesuai *Nielsen's Heuristic #9*) + fitur **Toggle Before vs After** untuk membandingkan tampilan bug asli `403: Authentication failed` (Worksheet 1) dengan desain solusi baru secara langsung. |
| **UX-04 (P3 - Rendah)**<br>*Identitas & Format Lampiran* | Menampilkan nama dokumen, ukuran berkas, dan badge format **`PDF`**. | Menampilkan badge **`PDF`**, ukuran berkas, jumlah halaman, tag kategori dokumen, status **`Tersimpan Offline`**, penanda kasus uji **Worksheet 1 & U5**, serta tombol **Intip Ringkasan (*Quick Peek*)**. |
| **Simulator Pengujian** | 2 Mode Simulasi (Normal & Error 403). | **4 Mode Simulasi** (Normal 200 OK, Error 403 Bug Asli, Timeout Koneksi Lambat, Mode Offline) + **Live Checklist Target Pengujian UX-01 s/d UX-04**. |

---

## 📂 Struktur Repositori

```text
├── .agents/
│   └── skills/
│       └── govtech-mobile-ux-resilience/
│           └── SKILL.md         # Definisi Agent Skill untuk UX Resilience & PDF Accessibility
├── .githooks/
│   ├── commit-msg               # Hook validasi format Semantic Commit
│   └── pre-push                 # Hook verifikasi build sebelum push
├── oss-mobile/                  # Aplikasi React + Vite (OSS Indonesia Mobile - PRD + Skill)
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AttachmentCard.jsx        # Kartu lampiran kaya metadata + Quick Peek + Offline badge (UX-04+)
│   │   │   ├── DocumentPreviewModal.jsx  # Interactive PDF Reader + Search + Zoom + Offline Cache (UX-01+)
│   │   │   ├── ErrorRecoveryModal.jsx    # 4-Tier Error Recovery + Before/After 403 Toggle (UX-03+)
│   │   │   ├── HomeView.jsx              # Beranda aplikasi OSS Indonesia + Info Persona Yuda
│   │   │   ├── QuickSummaryModal.jsx     # Mode Darurat Baca Ringkasan Inti Regulasi (UX-02+)
│   │   │   ├── RegulationDetailView.jsx  # Halaman detail regulasi & filter lampiran
│   │   │   ├── RegulationListView.jsx    # Daftar pencarian regulasi OSS
│   │   │   └── SimulatorPanel.jsx        # Panel 4 skenario + Live Checklist Metrik UX-01..UX-04
│   │   ├── data/
│   │   │   └── regulationData.js         # Data regulasi Permen ESDM No. 5 Tahun 2021 + Ringkasan KBLI
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── .oxlintrc.json
│   ├── README.md
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── .gitmessage                  # Template pesan Semantic Commit
├── CHANGELOG.md                 # Catatan perubahan fitur (Change Log)
├── CONTRIBUTING.md              # Panduan kontribusi & konvensi commit
├── PRD.md                       # Product Requirements Document (Format Markdown)
├── PRD.txt                      # Product Requirements Document (Format Teks)
├── README.md                    # Dokumentasi utama repositori
├── SKILL.md                     # Salinan utama Agent Skill di root repositori
└── Semantic.txt                 # Dokumentasi aturan Semantic Commit & pemetaan PRD + Skill
```

---

## 🚀 Cara Menjalankan Aplikasi

```bash
cd oss-mobile
npm install
npm run dev
```

---

## 📄 Tautan Dokumen Penting di Repositori Ini

- 📋 **Product Requirements Document (PRD)**: [PRD.md](./PRD.md) | [PRD.txt](./PRD.txt)
- 🧠 **Agent Skill Specification**: [SKILL.md](./SKILL.md)
- 📝 **Change Log**: [CHANGELOG.md](./CHANGELOG.md)
- 🔖 **Semantic Commit Log**: [Semantic.txt](./Semantic.txt)
