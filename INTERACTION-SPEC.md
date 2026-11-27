# INTERACTION SPECIFICATION (INTERACTION-SPEC)

**Project:** Penampil & Pengelola Dokumen Lampiran Regulasi PDF Terintegrasi — Aplikasi OSS Indonesia  
**Version:** 1.0  
**Status:** Approved for Implementation  
**References:** `PRD.md` v1.0, `UX-SPEC.md` v1.0, `DESIGN-SYSTEM.md` v1.0, `AGENTS.md` v1.0

---

## 1. Interaction Overview

### 1.1 Objective
Mendefinisikan seluruh perilaku interaksi pengguna pada fitur **Penampil & Pengelola Dokumen Lampiran Regulasi PDF Terintegrasi** agar aplikasi OSS Indonesia memiliki respons yang konsisten, dapat diprediksi, bebas jalan buntu, dan persisten.

### 1.2 Interaction Principles
- **Immediate Feedback:** Setiap aksi penting (buka PDF, unduh, simpan offline, hapus cache, retry) menghasilkan umpan balik langsung (*toast* & pembaruan status).
- **Predictability:** Tombol dengan fungsi serupa di seluruh halaman memiliki perilaku identik.
- **Error Prevention & Recovery:** Menghapus item cache memerlukan modal konfirmasi; error server selalu menampilkan opsi pemulihan aktif.
- **State Consistency & Persistence:** Perubahan status *Offline Cache*, riwayat unduhan, dan *zoom* pembaca PDF langsung tercermin di seluruh halaman dan bertahan setelah `reload`.

---

## 2. Global Navigation & Layout Interaction

| Action | Expected Behavior |
| :--- | :--- |
| Klik menu **Beranda** | Menampilkan Beranda OSS Indonesia beserta ringkasan regulasi & dokumen tersimpan |
| Klik menu **Regulasi** | Membuka Daftar Regulasi Perizinan dengan fitur cari, filter sektor, & urutkan |
| Klik menu **Tersimpan** | Membuka halaman Dokumen Tersimpan Offline & Riwayat Unduhan |
| Klik kartu Regulasi | Membuka halaman Detail Regulasi beserta daftar seluruh lampiran PDF |
| Klik tombol **Kembali** | Kembali ke halaman sebelumnya tanpa kehilangan state pencarian/cache |
| Toggle **Mode Tampilan** (`Responsif Full` / `Frame Mobile`) | Mengubah tata letak demo antara aplikasi web responsif penuh dan bingkai ponsel OSS `420px` |

---

## 3. Regulation Search, Filter & Sort Interaction

### 3.1 Filtering & Sorting Regulasi (`PAGE-02`)
- **Pencarian:** Mencocokkan kata kunci pada Judul Peraturan, Nomor Peraturan, Sektor, dan kode KBLI (case-insensitive).
- **Filter Sektor:** `Semua`, `Energi dan Sumber Daya Mineral`, `Lintas Sektor / UMK & Usaha Mandiri`, `Investasi & Perizinan`.
- **Pengurutan:** `Terbaru (Default)`, `Nama A–Z`, `Jumlah Lampiran Terbanyak`.
- **Empty State:** Jika tidak ada hasil cocok, tampilkan pesan kosong beserta tombol **Reset Filter**.

### 3.2 Filtering & Sorting Lampiran (`PAGE-03`)
- Pengguna dapat memfilter lampiran berdasarkan kata kunci (misal: `Lampiran III`, `Abstrak`, `KBLI`) dan menyaring hanya lampiran yang **`Tersimpan Offline`**.
- Pengguna dapat mengurutkan lampiran berdasarkan `Urutan Resmi`, `Ukuran Terkecil`, atau `Nama A–Z`.

---

## 4. In-App PDF Viewer Interaction (`FR-01` / `UX-01`)

### 4.1 Trigger
Pengguna menekan tombol **Buka Lampiran PDF** pada kartu lampiran.

### 4.2 Behavior Berdasarkan Kondisi Sistem
1. **Mode Normal (200 OK)** atau **Mode Offline dengan Berkas Sudah di Cache**:
   - Menampilkan transisi pemuatan singkat, lalu membuka `DocumentPreviewModal` (*In-App PDF Viewer*).
   - Otomatis menandai berkas sebagai **Tersimpan Offline** pada `localStorage` (*Business Rule 7*).
   - Memperbarui indikator `UX-01` pada *SimulatorPanel*.
2. **Mode Error 403**, **Mode Timeout**, atau **Mode Offline (Berkas Belum di Cache)**:
   - Otomatis membuka `ErrorRecoveryModal` (*4-Tier Progressive Error Recovery*).
   - Memperbarui indikator `UX-03` pada *SimulatorPanel*.

### 4.3 Kontrol di Dalam In-App PDF Viewer
- **In-Document Keyword Search:** Input teks + *quick chips* (`NIB`, `KBLI`, `Risiko`, `5 (lima) hari`, `Sertifikat`) menyorot kata yang cocok menggunakan tag `<mark>` dan menampilkan jumlah kecocokan (*match count*).
- **Zoom Control:** Tombol `-` dan `+` mengatur ukuran tampilan `85%`, `100%`, `115%`, `130%` dan menyimpan preferensi ke `localStorage`.
- **Page Navigation:** Dropdown pemilih halaman (`Semua Halaman` / `Halaman 1..N`) serta tombol navigasi *Sebelumnya* / *Berikutnya*.
- **Simpan / Hapus Offline & Unduh:** Tombol unduh berkas `.pdf` nyata, tombol *Simpan Offline*, dan tombol *Buka di Aplikasi Pembaca PDF Lain*.

---

## 5. Error Recovery Interaction (`FR-03` / `UX-03` & `UX-02`)

### 5.1 Before vs After Toggle
Pengguna/penguji dapat beralih langsung di dalam modal antara:
- **Desain Solusi Baru (UX-03):** Pesan kesalahan bahasa Indonesia yang sederhana, empatik, dan 4 tombol pemulihan.
- **Bug Asli (Worksheet 1):** Replikasi visual `Terjadi Kesalahan: 403 : Authentication failed` untuk verifikasi komparatif.

### 5.2 Empat Jalur Pemulihan (4-Tier Fallback)
1. **Coba Lagi via Server Cadangan (`US-04`):** Memulihkan koneksi ke mode `normal`, menutup modal error, langsung membuka *In-App PDF Viewer* untuk dokumen yang sama tanpa mengembalikan pengguna ke beranda atau mengulang pencarian, serta menampilkan *toast* sukses.
2. **Unduh Dokumen PDF (`US-02`):** Memicu unduhan berkas `.pdf` ke perangkat, menambahkan dokumen ke *Offline Cache* & *Riwayat Unduhan* (`localStorage`), dan menampilkan *toast* konfirmasi.
3. **Baca Ringkasan Inti Persyaratan Tanpa PDF (`FR-02`):** Menutup modal error dan langsung membuka `QuickSummaryModal` berisi poin persyaratan NIB/KBLI dalam format HTML terstruktur.
4. **Buka Melalui Aplikasi Pembaca PDF Lain (`US-02`):** Membuka dokumen melalui mode pembaca eksternal dan menampilkan *toast* konfirmasi.

---

## 6. Offline Cache & Deletion Confirmation Interaction (`PAGE-06`)

### 6.1 Persistence Rules (`AGENTS.md` 5.5)
Seluruh perubahan berikut disimpan ke `localStorage` melalui `storageService.js`:
- `oss_cached_doc_ids`: Array ID dokumen yang tersimpan *offline*.
- `oss_download_history`: Array riwayat unduhan (`id`, `attachmentId`, `name`, `fileName`, `size`, `downloadedAt`).
- `oss_reader_zoom`: Preferensi persentase *zoom* pembaca PDF (`85`–`130`).
- `oss_bookmarked_regs`: Array ID regulasi yang ditandai favorit.

### 6.2 Confirmation Modal untuk Hapus Cache
- **Trigger:** Pengguna menekan tombol **Hapus dari Cache** pada dokumen tersimpan atau **Bersihkan Riwayat Unduhan**.
- **Dialog:** Judul *"Hapus Dokumen dari Cache Offline?"*, pesan *"Dokumen ini tidak lagi tersedia saat Mode Offline kecuali dibuka atau diunduh kembali."*, tombol **`Batal`** dan **`Hapus`**.
- **Jika Batal:** Modal ditutup, data tidak berubah.
- **Jika Hapus:** Data dihapus dari `localStorage`, seluruh tampilan diperbarui, dan *toast* konfirmasi ditampilkan.

---

## 7. Data Consistency & Completion Rules
Perubahan *Offline Cache* atau *Riwayat Unduhan* harus langsung tercermin secara serempak pada:
- Kartu ringkasan di **Beranda**
- Badge **`Tersimpan Offline`** pada **Detail Regulasi (`AttachmentCard`)**
- Status di dalam **In-App PDF Viewer**
- Daftar pada halaman **Tersimpan & Unduhan**
- Penghitung pada **Simulator Panel**

**End of INTERACTION-SPEC v1.0**
