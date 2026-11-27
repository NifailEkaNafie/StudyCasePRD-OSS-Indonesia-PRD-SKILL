# **PRODUCT REQUIREMENTS DOCUMENT (PRD) — PRD + UX SKILL**

## **Fitur: Penampil & Pengelola Dokumen Lampiran Regulasi PDF Terintegrasi pada Aplikasi OSS Indonesia**

**Versi:** 2.1.0 (PRD + UX Skill Edition)  
**Status:** Verified & Deployed  
**Jenis Produk:** Fitur aplikasi layanan perizinan berusaha secara elektronik (Mobile & Web Responsive — OSS Indonesia)  
**Penyusun:** Nifail Eka Nafie (`202310370311344`) — Rekayasa Interaksi C

---

## 🔗 Navigasi Cepat & Tautan Progres (Checklist Kriteria Dosen)

| Komponen Wajib | Tautan / Lokasi di Repositori Ini |
| :--- | :--- |
| **1. Repositori GitHub PRD + UX Skill (Repo 2)** | https://github.com/NifailEkaNafie/StudyCasePRD-OSS-Indonesia-PRD-SKILL |
| **Pembanding — Repositori PRD Only (Repo 1)** | https://github.com/NifailEkaNafie/StudyCasePRD-OSS-Indonesia |
| **2. PRD dalam bentuk `README.md`** | Dokumen ini (`README.md`) & salinan [PRD.md](./PRD.md) / [PRD.txt](./PRD.txt) |
| **3. Change Log (`CHANGELOG.md`)** | [CHANGELOG.md](./CHANGELOG.md) & [Semantic.txt](./Semantic.txt) |
| **4. UX Skill Lengkap** | [UX-SPEC.md](./UX-SPEC.md) • [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) • [INTERACTION-SPEC.md](./INTERACTION-SPEC.md) • [ACCEPTANCE-CRITERIA.md](./ACCEPTANCE-CRITERIA.md) • [SKILL.md](./SKILL.md) • [.agents/skills/govtech-mobile-ux-resilience/SKILL.md](./.agents/skills/govtech-mobile-ux-resilience/SKILL.md) |
| **5. AI Agent Instructions (`AGENTS.md`)** | [AGENTS.md](./AGENTS.md) |
| **6. Source Code & Live Web Deployment** | Source Code: [`oss-mobile/`](./oss-mobile/) <br>🌐 **Live Web Deployment (GitHub Pages):** https://nifailekanafie.github.io/StudyCasePRD-OSS-Indonesia-PRD-SKILL/ |

---

## **1\. Product Overview**

### **1.1 Latar Belakang**

Pelaku usaha yang mengurus Nomor Induk Berusaha (NIB) dan perizinan berusaha berbasis risiko melalui aplikasi mobile **OSS Indonesia (Online Single Submission)** sangat membutuhkan akses terhadap informasi regulasi resmi untuk memahami standar kegiatan usaha, kode KBLI, serta persyaratan hukum yang berlaku.

Namun, berdasarkan hasil observasi dan wawancara pengguna pada **Worksheet 1 hingga Worksheet 8**, ditemukan kendala kritis pada halaman **Detail Regulasi** (seperti pada *Peraturan Menteri Energi dan Sumber Daya Mineral Republik Indonesia Nomor 5 Tahun 2021*). Ketika pengguna memilih salah satu berkas lampiran regulasi berformat PDF (misalnya *Lampiran III*), sistem mengalami kegagalan teknis dengan menampilkan pesan **`Terjadi Kesalahan: 403 : Authentication failed`** sehingga dokumen tidak dapat dibuka maupun dibaca.

Kondisi tersebut menyebabkan pelaku usaha kehilangan akses terhadap informasi persyaratan perizinan yang terdapat di dalam dokumen lampiran, merasa bingung karena pesan kesalahan menggunakan istilah teknis yang tidak menjelaskan solusi, serta terhambat dalam melanjutkan proses pengurusan legalitas usahanya secara mandiri.

Untuk mengatasi permasalahan tersebut, dikembangkan fitur **Penampil & Pengelola Dokumen Lampiran Regulasi PDF Terintegrasi** menggunakan pendekatan **PRD + UX Skill** (`AGENTS.md`, `UX-SPEC.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `ACCEPTANCE-CRITERIA.md`, dan `SKILL.md`) yang memungkinkan pengguna mengenali identitas dan format dokumen secara jelas, membuka serta membaca lampiran PDF langsung di dalam aplikasi (*In-App PDF Viewer*) dengan pencarian kata kunci & *zoom* persisten, menyimpan berkas ke *Offline Cache*, mengunduh berkas `.pdf` valid atau membaca ringkasan darurat, serta mendapatkan pemulihan kendala 4 lapis (*4-Tier Progressive Error Recovery*).

### **1.2 Product Vision**

Menyediakan satu pengalaman akses, pembacaan, pencarian, dan penyimpanan offline dokumen lampiran regulasi berformat PDF yang andal, jelas, dan memiliki mekanisme pemulihan kendala (*error recovery*) yang mudah dipahami agar pelaku usaha dapat mempelajari persyaratan hukum perizinan berusaha secara mandiri tanpa hambatan.

### **1.3 Target Pengguna**

Pelaku usaha mandiri (termasuk pelaku UMKM dan mahasiswa wirausaha) yang menggunakan aplikasi OSS Indonesia untuk mencari informasi regulasi dan mengurus perizinan berusaha (NIB) secara elektronik.

---

## **2\. User Problem**

Berdasarkan hasil observasi (*UX Detective*), wawancara pengguna (*User Interview* U1–U5), pemetaan empati (*Empathy Map*), dan *User Journey Map* pada **Worksheet 1–7**, ditemukan permasalahan utama:

1. Lampiran dokumen regulasi berformat PDF pada halaman detail regulasi tidak dapat dibuka dan hanya menampilkan pesan error teknis (`403 : Authentication failed`).  
2. Pengguna tidak dapat membaca rincian persyaratan perizinan dan standar KBLI yang tersimpan di dalam dokumen lampiran PDF tersebut (Responden **U5**: *"Aku mencoba membuka lampiran dokumen yang formatnya PDF ... kendalanya, lampiran PDF tersebut tidak bisa dibuka."*).  
3. Tidak tersedia pilihan alternatif yang jelas untuk mengunduh dokumen atau membukanya melalui aplikasi pembaca PDF lain ketika penampil internal mengalami kegagalan.  
4. Pesan kesalahan yang muncul menggunakan istilah teknis yang sulit dipahami pengguna awam dan tidak memberikan panduan tindakan selanjutnya.  
5. Informasi identitas nama dokumen, ukuran berkas, dan format file (`PDF`) pada daftar lampiran belum ditampilkan secara jelas sebelum pengguna memilih dokumen.

### **Problem Statement**

Pelaku usaha yang menggunakan aplikasi OSS Indonesia untuk mengakses layanan perizinan berusaha secara mandiri membutuhkan akses terhadap informasi regulasi yang tersedia pada aplikasi, tetapi mengalami hambatan ketika file lampiran regulasi berformat PDF tidak dapat dibuka atau ditampilkan setelah dipilih pada halaman detail regulasi, sehingga pengguna tidak dapat memperoleh informasi yang terdapat dalam dokumen dan proses pencarian maupun pemahaman informasi regulasi menjadi terganggu.

### **Design Challenge Terpilih (How Might We — Worksheet 2)**

> *"How might we membantu pengguna mengakses file lampiran regulasi so that pengguna dapat memperoleh informasi yang dibutuhkan tanpa mengalami hambatan?"*

---

## **3\. User Persona**

**Nama:** Yuda (nama samaran)  
**Usia:** 21 tahun  
**Pekerjaan:** Mahasiswa yang buka usaha di rumah

### **Karakteristik**

* Mengakses layanan OSS Indonesia melalui aplikasi mobile di ponsel pintar dan laptop di sela-sela mengelola operasional usaha.  
* Berdedikasi melegalkan izin usahanya (NIB) secara resmi dan mandiri demi memangkas birokrasi serta biaya.  
* Memiliki keterbatasan waktu luang dan pemahaman teknis terkait istilah sistem maupun regulasi hukum.  
* Mengandalkan dokumen lampiran regulasi di halaman detail regulasi untuk mencocokkan kode KBLI dan persyaratan teknis usaha.

### **Goals**

* Menyelesaikan penerbitan Nomor Induk Berusaha (NIB) secara mandiri, cepat, dan sesuai ketentuan hukum.  
* Membaca dan memahami dokumen regulasi resmi secara lengkap melalui berkas lampiran PDF yang tersedia di aplikasi.  
* Memperoleh kepastian legalitas hukum bagi usaha yang dirintis agar dapat mengakses fasilitas pembiayaan dan kemitraan resmi secara aman.

### **Pain Points**

* Berkas lampiran PDF regulasi tidak dapat terbuka sama sekali sehingga kehilangan informasi penting mengenai syarat perizinan.  
* Merasa tidak berdaya (*helpless*), bingung, dan jengkel ketika menekan tautan lampiran PDF berulang kali namun terus gagal terbuka.  
* Tidak mendapatkan petunjuk pemulihan atau alternatif unduh dokumen yang jelas ketika sistem mengalami kendala.

---

## **4\. Product Goals**

Produk memiliki tujuan sebagai berikut:

1. Memastikan pengguna dapat membuka dan membaca lampiran regulasi berformat PDF secara langsung pada halaman detail regulasi (**UX-01 / Prioritas P1**).  
2. Menyediakan alternatif akses bagi pengguna untuk mengunduh dokumen PDF valid, membukanya melalui aplikasi pembaca PDF lain, atau membaca ringkasan inti persyaratan (**UX-02 / Prioritas P2**).  
3. Menampilkan pesan kesalahan dengan bahasa sederhana yang mudah dipahami serta pilihan tindakan pemulihan berlapis ketika dokumen gagal dibuka (**UX-03 / Prioritas P2**).  
4. Memungkinkan pengguna mencoba kembali membuka lampiran PDF langsung dari halaman detail regulasi tanpa mengulangi pencarian dari awal (**UX-03 / Prioritas P2**).  
5. Menampilkan informasi nama dokumen, ukuran berkas, jumlah halaman, kategori KBLI, dan format file (`PDF`) secara jelas sebelum pengguna membuka lampiran regulasi (**UX-04 / Prioritas P3**).

### **Success Metrics**

| Indikator | Target Awal |
| :---- | :---- |
| Peserta pengujian dapat membuka dan membaca dokumen lampiran PDF secara langsung tanpa bantuan (**UX-01**) | Minimal 4 dari 5 peserta (≥ 80%) |
| Peserta pengujian dapat menemukan dan menggunakan pilihan unduh / alternatif akses dokumen tanpa bantuan (**UX-02**) | Minimal 4 dari 5 peserta (≥ 80%) |
| Peserta pengujian dapat memahami pesan kesalahan saat PDF gagal dibuka dan menentukan tindakan selanjutnya (**UX-03**) | Minimal 4 dari 5 peserta (≥ 80%) |
| Peserta pengujian dapat mengidentifikasi dokumen yang tepat berdasarkan nama dan format file tanpa bantuan (**UX-04**) | Minimal 4 dari 5 peserta (≥ 80%) |

Catatan: Target merupakan hipotesis awal berdasarkan perumusan kebutuhan UX pada Worksheet 8 dan perlu divalidasi melalui pengujian produk (*Usability Testing*).

---

## **5\. Functional Requirements**

### **FR-01: Penampil Dokumen PDF Terintegrasi / In-App PDF Viewer (UX-01 — Prioritas 1)**

* Menampilkan isi dokumen lampiran PDF di dalam antarmuka aplikasi (*In-App PDF Viewer*) tanpa mengalihkan pengguna keluar dari aplikasi.  
* Menampilkan judul lampiran, nama file, nomor halaman, dan keseluruhan isi pasal/ketentuan regulasi secara jelas.  
* Menyediakan kontrol pembacaan dokumen: pencarian kata kunci di dalam dokumen (*highlight* & jumlah kecocokan), *quick chips* (`NIB`, `KBLI`, `Risiko`, `5 (lima) hari`), pengatur ukuran teks/zoom (`85%`–`130%`) persisten, dan navigasi halaman.  
* Menyediakan penyimpanan otomatis ke *Offline Cache* (`localStorage`) agar dokumen dapat dibuka kembali dalam mode offline.

### **FR-02: Alternatif Unduh & Akses Pembaca PDF Eksternal (UX-02 — Prioritas 2)**

* Menyediakan tombol **Unduh** langsung pada setiap kartu lampiran, di dalam *In-App PDF Viewer*, dan pada dialog pemulihan kendala yang menghasilkan berkas biner **`.pdf` valid (`%PDF-1.4`)**.  
* Mencatat setiap unduhan ke halaman **Tersimpan Offline & Riwayat Unduhan** secara persisten di `localStorage`.  
* Menyediakan opsi **Buka di Aplikasi Pembaca PDF Lain** dan **Ringkasan Inti Persyaratan Regulasi** (HTML *fallback*) apabila dokumen PDF belum dapat ditampilkan secara langsung.

### **FR-03: Pesan Kesalahan & Mekanisme Pemulihan / Error Recovery (UX-03 — Prioritas 2)**

* Mengganti pesan error teknis mentah `403 : Authentication failed` dengan dialog **4-Tier Progressive Error Recovery** menggunakan bahasa Indonesia yang sederhana, sopan, dan solutif.  
* Menyediakan 4 tindakan aktif: **Coba Lagi via Server Cadangan (`US-04`)**, **Unduh Dokumen PDF (`US-02`)**, **Baca Ringkasan Inti Persyaratan Tanpa PDF**, dan **Buka Melalui Aplikasi Pembaca PDF Lain**.  
* Menyediakan *toggle* pembanding visual **Desain Solusi Baru (UX-03)** vs **Bug Asli (Worksheet 1)** langsung di dalam dialog.

### **FR-04: Identitas Nama & Format Dokumen Lampiran (UX-04 — Prioritas 3)**

* Setiap kartu lampiran wajib menampilkan nama resmi dokumen, nama berkas `.pdf`, badge format **`PDF`**, ukuran berkas, jumlah halaman, tag kategori KBLI, status ketersediaan (`Tersimpan Offline` / `Siap Dibuka`), serta tombol **Intip Ringkasan**.

### **FR-05: Daftar Regulasi, Manajemen Offline & Simulator Panel**

* Halaman Daftar Regulasi dengan pencarian (termasuk kode KBLI), filter sektor usaha, pengurutan, *bookmark*, dan *empty state*.  
* Halaman **Tersimpan Offline & Riwayat Unduhan** dilengkapi **Modal Konfirmasi Hapus**.  
* **Simulator Panel** 4 skenario (*Normal 200 OK*, *Error 403 Bug Asli WS 1*, *Timeout Server Lambat*, *Mode Offline*) + *Live Acceptance Criteria Tracker* + *Viewport Switcher* (`Responsif` / `Frame Mobile`).

---

## **6\. Non-Functional Requirements**

* **NFR-01 (Performance):** Transisi halaman instan (< 1 detik) dan pemuatan ulang (`Coba Lagi`) tidak memuat ulang keseluruhan aplikasi.  
* **NFR-02 (Usability):** Kepatuhan penuh terhadap *Nielsen's Heuristic #9* (*Help users recognize, diagnose, and recover from errors*) dan panduan `UX-SPEC.md` serta `INTERACTION-SPEC.md`.  
* **NFR-03 (Responsive):** Tata letak adaptif untuk Mobile (`< 640px`), Tablet (`640–1023px`), Desktop (`>= 1024px`, Sidebar `240px`), dan Wide Desktop (`>= 1440px`) berbasis `tokens.css` (`DESIGN-SYSTEM.md`).  
* **NFR-04 (Reliability):** Data cache offline, riwayat unduhan, bookmark, dan preferensi zoom tersimpan persisten di `localStorage` dan teruji melalui 6 *automated tests* (`npm test`).  
* **NFR-05 (Security & Integrity):** Bebas hambatan kedaluwarsa token `403` pada dokumen regulasi publik dan menjamin format berkas unduhan `.pdf` valid.

---

## **7\. Business Rules**

1. Setiap regulasi wajib memiliki judul, nomor peraturan, sektor/KBLI, tanggal pengundangan, dan minimal satu berkas lampiran PDF.  
2. Setiap dokumen lampiran wajib menampilkan identitas nama dokumen, ukuran berkas, jumlah halaman, dan badge format `PDF` sebelum dibuka.  
3. Seluruh lampiran regulasi publik dapat dibuka dan diunduh tanpa dihalangi error autentikasi `403`.  
4. Apabila penampil PDF gagal memuat dokumen (`403`, `Timeout`, `Offline` belum di-cache), sistem wajib otomatis menampilkan *4-Tier Error Recovery Modal*.  
5. Dialog pemulihan wajib menyediakan minimal tombol **Coba Lagi** dan **Unduh PDF**.  
6. Aksi **Coba Lagi** dieksekusi langsung pada dokumen terkait tanpa mengembalikan pengguna ke beranda.  
7. Dokumen yang dibuka/diunduh otomatis masuk *Offline Cache* (`localStorage`) dan tetap dapat dibuka saat *Mode Offline*; penghapusan cache wajib melalui modal konfirmasi.  
8. Prioritas fitur mengikuti matriks **Worksheet 8**: **P1 (`UX-01`)** → **P2 (`UX-02` & `UX-03`)** → **P3 (`UX-04`)**.

---

## **8\. User Stories**

* **US-01 (`UX-01` — P1):** Sebagai pengguna aplikasi OSS Indonesia yang membutuhkan informasi regulasi, saya ingin membuka lampiran PDF secara langsung dari halaman detail regulasi agar saya dapat membaca informasi yang dibutuhkan untuk memahami persyaratan perizinan usaha.  
* **US-02 (`UX-02` — P2):** Sebagai pengguna aplikasi OSS Indonesia, saya ingin mengunduh dokumen PDF atau membukanya melalui aplikasi pembaca PDF lain ketika dokumen tidak dapat ditampilkan secara langsung agar saya tetap dapat memperoleh informasi regulasi yang dibutuhkan.  
* **US-03 (`UX-03` — P2):** Sebagai pengguna aplikasi OSS Indonesia, saya ingin mendapatkan pesan yang jelas ketika lampiran PDF gagal dibuka agar saya dapat memahami kendala yang terjadi dan mengetahui tindakan selanjutnya.  
* **US-04 (`UX-03` — P2):** Sebagai pengguna aplikasi OSS Indonesia, saya ingin mencoba kembali membuka lampiran PDF dari halaman detail regulasi agar saya tidak perlu mengulangi proses pencarian dokumen dari awal.  
* **US-05 (`UX-04` — P3):** Sebagai pengguna aplikasi OSS Indonesia, saya ingin melihat nama dan format dokumen pada bagian lampiran regulasi agar saya dapat mengenali dokumen yang sesuai sebelum membukanya.

---

## **9\. Scope**

* **In Scope:** Beranda OSS, Daftar Regulasi + Filter/Sort/Bookmark, Detail Regulasi (*Permen ESDM No. 5/2021*, *PP No. 5/2021*, *PerBKPM No. 4/2021*), Identitas Lampiran PDF, *In-App PDF Viewer* (+ Search, Highlight, Zoom, Page Nav), Unduh `.pdf` valid & Pembaca Eksternal, Ringkasan Inti Darurat, *4-Tier Error Recovery* (+ Toggle Bug Asli 403), Halaman Tersimpan Offline & Riwayat Unduhan persisten (+ Modal Konfirmasi), *Simulator Panel*, *Automated Tests*, & *Deployment Web GitHub Pages*.  
* **Out of Scope:** Backend produksi Kementerian Investasi/BKPM, formulir pengajuan NIB lintas website eksternal, peta koordinat lokasi, dan *Floating Button* Tatap Muka.

---

## **10\. Assumptions & Dependencies**

* **Assumptions:** Pengguna mengakses menu Informasi Regulasi melalui perangkat terhubung internet (atau *Offline Cache* untuk berkas tersimpan); berkas regulasi berformat `PDF`; karakteristik persona dari Worksheet 3, 6, & 7 digunakan sebagai dasar perancangan dan divalidasi melalui pengujian.  
* **Dependencies:** React 18, Vite 6, Lucide Icons, Browser `localStorage` & Blob Download API, serta GitHub Actions & GitHub Pages untuk *CI/CD Web Deployment*.

---

## **11\. Expected Deliverables**

1. Paket Dokumentasi PRD + UX Skill lengkap (`README.md`, `PRD.md`, `AGENTS.md`, `UX-SPEC.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `ACCEPTANCE-CRITERIA.md`, `SKILL.md`, `CHANGELOG.md`).  
2. Halaman Beranda OSS (`HomeView.jsx`), Daftar Regulasi (`RegulationListView.jsx`), Detail Regulasi (`RegulationDetailView.jsx`), & Tersimpan Offline (`SavedDocsView.jsx`).  
3. Kartu Lampiran PDF (`AttachmentCard.jsx`), *In-App PDF Viewer* (`DocumentPreviewModal.jsx`), & Ringkasan Inti (`QuickSummaryModal.jsx`).  
4. Dialog Pemulihan Error 4 Lapis (`ErrorRecoveryModal.jsx`), Modal Konfirmasi (`ConfirmModal.jsx`), & *Simulator Panel* (`SimulatorPanel.jsx`).  
5. Layanan Persistensi & Generator PDF (`storageService.js`, `regulationService.js`) + *Automated Tests* (`ossApp.test.mjs` — **6/6 Pass**).  
6. *Live Web Deployment* melalui GitHub Pages (`.github/workflows/deploy.yml`).

---

## **12\. Product Acceptance Criteria**

Seluruh 15 kriteria penerimaan (`AC-001` s/d `AC-015`) telah didokumentasikan dan diverifikasi pada [ACCEPTANCE-CRITERIA.md](./ACCEPTANCE-CRITERIA.md) dengan hasil **6/6 Automated Tests Pass** dan **Production Build (`vite build`) Pass**.

---

## 🚀 Cara Menjalankan & Menguji Lokal

```powershell
cd oss-mobile
npm install
npm test       # Menjalankan 6 automated acceptance tests
npm run build  # Build produksi web app
npm run dev    # Menjalankan server lokal di http://localhost:5174/
```

**End of PRD + UX Skill README v2.1.0**
