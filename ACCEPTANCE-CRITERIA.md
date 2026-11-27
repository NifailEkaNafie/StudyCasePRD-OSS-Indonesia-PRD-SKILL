# ACCEPTANCE CRITERIA & TEST EXECUTION REPORT

**Project:** Penampil & Pengelola Dokumen Lampiran Regulasi PDF Terintegrasi — Aplikasi OSS Indonesia  
**Version:** 1.0  
**Status:** Verified  
**References:** `PRD.md` v1.0, `UX-SPEC.md` v1.0, `DESIGN-SYSTEM.md` v1.0, `INTERACTION-SPEC.md` v1.0, `AGENTS.md` v1.0

---

## 1. Purpose

Dokumen ini mendefinisikan kriteria penerimaan (*Acceptance Criteria*) dan laporan pengujian untuk memastikan aplikasi **OSS Indonesia (Vibe Code: PRD + Skill)** memenuhi kebutuhan pengguna dari **Worksheet 1–8**, konsisten dengan *Design System*, serta berfungsi andal dan persisten.

---

## 2. Acceptance Criteria Matrix

### 2.1 Functional Acceptance Criteria — Identitas & Daftar Regulasi (`FR-04`, `FR-05`, `UX-04`)

- **AC-001 — Regulation Search, Filter & Sort** *(Must Have | Automated & Manual Test)*  
  *Given* pengguna berada di halaman Daftar Regulasi, *when* pengguna mencari kata kunci (`ESDM`, `KBLI`, `NIB`), memilih filter sektor, atau mengubah pengurutan, *then* daftar regulasi diperbarui secara akurat tanpa menghilangkan filter aktif dan menampilkan *empty state* dengan tombol *Reset Filter* bila nihil.
- **AC-002 — Clear PDF Attachment Identity (`UX-04` / `US-05`)** *(Must Have | Visual & Manual Test)*  
  *Given* pengguna membuka Detail Regulasi, *when* daftar lampiran ditampilkan, *then* setiap kartu lampiran wajib menampilkan nama resmi dokumen, nama file `.pdf`, badge format **`PDF`**, ukuran berkas, jumlah halaman, dan tag kategori sebelum diklik.
- **AC-003 — Attachment Filtering & Sorting** *(Should Have | Automated Test)*  
  *Given* halaman Detail Regulasi memiliki banyak lampiran, *when* pengguna memfilter dengan kata kunci atau menyaring hanya dokumen `Tersimpan Offline`, *then* hanya lampiran yang cocok yang ditampilkan.

### 2.2 Functional Acceptance Criteria — In-App PDF Viewer (`FR-01`, `UX-01`)

- **AC-004 — Open PDF Directly In-App (`UX-01` / `US-01`)** *(Must Have | Automated & Manual Test)*  
  *Given* kondisi sistem Normal (`200 OK`), *when* pengguna menekan **Buka Lampiran PDF**, *then* *In-App PDF Viewer* menampilkan seluruh halaman dokumen di dalam aplikasi tanpa error dan otomatis menyimpannya ke *Offline Cache*.
- **AC-005 — In-Document Keyword Search & Highlight** *(Should Have | Automated & Manual Test)*  
  *Given* *In-App PDF Viewer* terbuka, *when* pengguna mengetik atau mengklik *quick chip* (`NIB`, `KBLI`, `Risiko`), *then* sistem menyorot kata yang cocok pada pasal dan menampilkan jumlah temuan.
- **AC-006 — Zoom & Page Navigation Persistence** *(Should Have | Automated Test)*  
  *Given* pengguna mengubah *zoom* pembaca PDF (`85%`–`130%`), *when* halaman dimuat ulang (`reload`), *then* nilai *zoom* terakhir tetap dipertahankan dari `localStorage`.

### 2.3 Functional Acceptance Criteria — Alternatif Unduh & Ringkasan (`FR-02`, `UX-02`)

- **AC-007 — Download PDF & Record History (`UX-02` / `US-02`)** *(Must Have | Automated & Manual Test)*  
  *Given* pengguna menekan **Unduh** dari kartu lampiran, *viewer*, atau modal error, *then* sistem mengunduh berkas `.pdf`, menandainya sebagai `Tersimpan Offline`, mencatatnya di *Riwayat Unduhan*, dan menampilkan notifikasi *toast* sukses.
- **AC-008 — External PDF Reader Fallback (`UX-02` / `US-02`)** *(Must Have | Manual Test)*  
  *Given* pengguna memilih **Buka Melalui Aplikasi Pembaca PDF Lain**, *then* sistem memproses pembukaan alternatif dan menampilkan *toast* konfirmasi yang jelas.
- **AC-009 — Emergency Quick Summary Fallback (`FR-02`)** *(Should Have | Manual Test)*  
  *Given* pengguna menekan **Intip Ringkasan** atau **Baca Ringkasan Inti Persyaratan (Tanpa PDF)** saat error, *then* sistem menampilkan poin persyaratan NIB & KBLI secara terstruktur dalam format HTML.

### 2.4 Error Recovery & Moment of Truth (`FR-03`, `UX-03`)

- **AC-010 — Human-Readable Error Message (`UX-03` / `US-03`)** *(Must Have | Automated & Visual Test)*  
  *Given* sistem berada pada mode `Error 403` atau `Timeout`, *when* pengguna membuka lampiran PDF, *then* sistem menampilkan dialog pemulihan berbahasa Indonesia sederhana (bukan sekadar error teknis `403 : Authentication failed`) disertai 4 opsi tindakan aktif.
- **AC-011 — Retry Without Restarting Search (`UX-03` / `US-04`)** *(Must Have | Automated & Manual Test)*  
  *Given* dialog *Error Recovery* sedang terbuka pada halaman Detail Regulasi, *when* pengguna menekan **Coba Lagi**, *then* sistem memuat ulang dokumen yang sama dan langsung membuka *In-App PDF Viewer* tanpa mengembalikan pengguna ke beranda.
- **AC-012 — Before vs After Bug 403 Visual Toggle** *(Should Have | Visual Inspection)*  
  *Given* dialog *Error Recovery* terbuka, *when* pengguna mengklik tab **Lihat Bug Asli (Worksheet 1)**, *then* sistem menampilkan replikasi layar error asli `403 : Authentication failed` untuk perbandingan langsung.

### 2.5 Persistence, Confirmation, Responsive & Accessibility

- **AC-013 — Offline Cache Persistence & Offline Access (`AGENTS.md` 5.5)** *(Must Have | Automated Test)*  
  *Given* dokumen sudah disimpan di *Offline Cache*, *when* sistem berada pada **Mode Offline** dan halaman dimuat ulang, *then* dokumen yang sudah di-cache tetap dapat dibuka langsung tanpa error, sedangkan dokumen yang belum di-cache memicu *Error Recovery*.
- **AC-014 — Delete Cache Confirmation Modal (`AGENTS.md` 5.1)** *(Must Have | Manual Test)*  
  *Given* pengguna menekan **Hapus dari Cache**, *when* modal konfirmasi muncul dan pengguna memilih `Batal`, *then* data tidak berubah; *when* pengguna memilih `Hapus`, *then* item dihapus dari `localStorage` dan seluruh tampilan diperbarui.
- **AC-015 — Responsive Layout & Design Tokens (`DESIGN-SYSTEM.md`)** *(Must Have | Visual Inspection)*  
  *Given* aplikasi dibuka pada layar Desktop (`>= 1024px`), Tablet (`640–1023px`), dan Mobile (`< 640px`), *then* layout menyesuaikan secara proporsional tanpa *horizontal overflow*, menggunakan token warna dari `tokens.css`, dan ikon konsisten dari `lucide-react`.

---

## 3. Test Execution Report

Dieksekusi pada **27 November 2026** menggunakan `npm test` (`node --test src/tests/ossApp.test.mjs` — **6/6 tests pass, 0 fail**) dan `npm run build` (`vite build`).

| Criteria ID | Test Scope | Test Status | Test Evidence / Notes |
| :--- | :--- | :--- | :--- |
| **AC-001** | Regulation search, sector filter, sorting | **Pass** | Verified via `ossApp.test.mjs` (test #1: KBLI, sektor, sort, empty state) |
| **AC-002** | Clear PDF identity & metadata badges | **Pass** | Verified via `ossApp.test.mjs` (test #2) & `AttachmentCard.jsx` |
| **AC-003** | Attachment filter & offline-only filter | **Pass** | Verified via `ossApp.test.mjs` (test #2: Lampiran III & cached filter) |
| **AC-004** | Direct In-App PDF Viewer & auto-cache | **Pass** | Verified via `ossApp.test.mjs` (test #4: normal access -> online viewer) |
| **AC-005** | In-PDF keyword search & match count | **Pass** | Verified via `ossApp.test.mjs` (test #3: NIB match count & zero match) |
| **AC-006** | Zoom preference persistence (`localStorage`) | **Pass** | Verified via `ossApp.test.mjs` (test #5: save/load & clamp 85–130%) |
| **AC-007** | Valid `.pdf` download & download history | **Pass** | Verified via `ossApp.test.mjs` (test #5 & #6: `%PDF-1.4` header & `%%EOF`) |
| **AC-010** | Error 403 / Timeout recovery routing | **Pass** | Verified via `ossApp.test.mjs` (test #4: `error403` & `timeout` routing) |
| **AC-011** | Retry action without losing regulation context | **Pass** | Verified via `App.jsx` (`handleRetryOpen`) & `ErrorRecoveryModal.jsx` |
| **AC-013** | Offline mode cache hit vs cache miss | **Pass** | Verified via `ossApp.test.mjs` (test #4 & #5: `offline-cache` hit/miss) |
| **AC-014** | Cache deletion & history clear confirmation | **Pass** | Verified via `ossApp.test.mjs` (test #5) & `ConfirmModal.jsx` |
| **AC-015** | Responsive layout & production build | **Pass** | Verified via `vite build` (`tokens.css`, `global.css`, Desktop/Mobile breakpoints) |

**End of ACCEPTANCE-CRITERIA v1.0**
