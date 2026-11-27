import React from 'react';
import {
  FileText,
  BookmarkCheck,
  Download,
  ChevronRight,
  Sparkles,
  BookOpen,
  Layers,
  ShieldAlert
} from 'lucide-react';
import { PERSONA_DATA } from '../../data/regulationData';

// PAGE-01: Beranda OSS Indonesia (Sesuai UX-SPEC.md)
export default function HomeView({
  regulations,
  cachedCount,
  downloadCount,
  onOpenRegulations,
  onSelectRegulation,
  onOpenSaved
}) {
  const totalAttachments = regulations.reduce((acc, r) => acc + r.attachments.length, 0);
  const featuredReg = regulations[0];

  return (
    <div className="page-container">
      {/* Hero Banner OSS Indonesia */}
      <section className="oss-hero-banner">
        <div className="hero-top-row">
          <span className="hero-pill">Kementerian Investasi / BKPM</span>
          <span className="hero-pill subtle">PRD + Agent Skill v2.0</span>
        </div>
        <h1>Sistem Perizinan Berusaha Terintegrasi</h1>
        <p>
          Akses dokumen lampiran regulasi berformat <strong>PDF</strong> secara langsung, stabil,
          dan dilengkapi pemulihan kendala 4 lapis tanpa jalan buntu.
        </p>
        <div className="hero-actions">
          <button type="button" className="btn-hero-primary" onClick={onOpenRegulations}>
            <FileText size={16} />
            <span>Jelajahi Semua Regulasi</span>
          </button>
          <button
            type="button"
            className="btn-hero-secondary"
            onClick={() => onSelectRegulation(featuredReg)}
          >
            <span>Buka Kasus Uji Permen ESDM No. 5/2021</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </section>

      {/* Kartu Ringkasan (Summary Cards sesuai UX-SPEC & DESIGN-SYSTEM) */}
      <section className="summary-cards-grid" aria-label="Ringkasan Dokumen Regulasi">
        <button type="button" className="summary-stat-card" onClick={onOpenRegulations}>
          <div className="stat-icon blue">
            <FileText size={20} />
          </div>
          <div className="stat-body">
            <span className="stat-value">{regulations.length}</span>
            <span className="stat-label">Regulasi Aktif</span>
          </div>
        </button>

        <button type="button" className="summary-stat-card" onClick={() => onSelectRegulation(featuredReg)}>
          <div className="stat-icon red">
            <BookOpen size={20} />
          </div>
          <div className="stat-body">
            <span className="stat-value">{totalAttachments}</span>
            <span className="stat-label">Lampiran PDF</span>
          </div>
        </button>

        <button type="button" className="summary-stat-card" onClick={onOpenSaved}>
          <div className="stat-icon green">
            <BookmarkCheck size={20} />
          </div>
          <div className="stat-body">
            <span className="stat-value">{cachedCount}</span>
            <span className="stat-label">Tersimpan Offline</span>
          </div>
        </button>

        <button type="button" className="summary-stat-card" onClick={onOpenSaved}>
          <div className="stat-icon purple">
            <Download size={20} />
          </div>
          <div className="stat-body">
            <span className="stat-value">{downloadCount}</span>
            <span className="stat-label">Riwayat Unduhan</span>
          </div>
        </button>
      </section>

      {/* Persona & Skill Callout */}
      <section className="info-banner-grid">
        <div className="persona-brief-card">
          <div className="card-eyebrow">
            <ShieldAlert size={14} color="#8b1e24" />
            <span>Konteks Riset (Worksheet 1–8)</span>
          </div>
          <h3>Hai, {PERSONA_DATA.name} ({PERSONA_DATA.age} Tahun)</h3>
          <p className="persona-quote">“{PERSONA_DATA.quote}”</p>
          <p className="persona-goal">
            <strong>Tujuan:</strong> {PERSONA_DATA.goal}
          </p>
        </div>

        <div className="skill-brief-card">
          <div className="card-eyebrow purple">
            <Sparkles size={14} color="#6d28d9" />
            <span>Agent Skill Aktif: GovTech Mobile UX Resilience</span>
          </div>
          <ul>
            <li><strong>UX-01+:</strong> In-App PDF Viewer + Pencarian Kata Kunci, Zoom Persisten & Offline Cache.</li>
            <li><strong>UX-02+:</strong> Unduh berkas <code>.pdf</code> valid + Mode Darurat Ringkasan Inti Persyaratan.</li>
            <li><strong>UX-03+:</strong> 4-Tier Progressive Error Recovery + Toggle Perbandingan Bug Asli 403.</li>
            <li><strong>UX-04+:</strong> Identitas file PDF lengkap, filter sektor/offline, & konfirmasi hapus aman.</li>
          </ul>
        </div>
      </section>

      {/* Menu Layanan Informasi OSS */}
      <section className="section-block">
        <div className="section-header-row">
          <h2>Akses Cepat Layanan Informasi</h2>
          <button type="button" className="text-link-btn" onClick={onOpenRegulations}>
            Lihat Semua Regulasi <ChevronRight size={15} />
          </button>
        </div>

        <div className="quick-cards-grid">
          <button
            type="button"
            className="oss-service-card featured"
            onClick={() => onSelectRegulation(featuredReg)}
          >
            <div className="service-icon maroon">
              <FileText size={22} />
            </div>
            <div className="service-content">
              <div className="service-title-row">
                <h3>Regulasi & Lampiran PDF (Fokus Utama)</h3>
                <span className="badge-pill purple">Permen ESDM 5/2021</span>
              </div>
              <p>
                Buka halaman detail regulasi studi kasus Worksheet 1–8 beserta 5 berkas lampiran PDF
                (termasuk Lampiran III yang sebelumnya mengalami error 403).
              </p>
            </div>
            <ChevronRight size={18} color="#64748b" />
          </button>

          <button type="button" className="oss-service-card" onClick={onOpenRegulations}>
            <div className="service-icon navy">
              <Layers size={22} />
            </div>
            <div className="service-content">
              <h3>Pencarian Regulasi Berdasarkan KBLI & Sektor</h3>
              <p>
                Temukan aturan PP No. 5/2021 (UMKM & NIB) dan PerBKPM No. 4/2021 berdasarkan kode
                KBLI atau sektor usaha Anda.
              </p>
            </div>
            <ChevronRight size={18} color="#64748b" />
          </button>

          <button type="button" className="oss-service-card" onClick={onOpenSaved}>
            <div className="service-icon green">
              <BookmarkCheck size={22} />
            </div>
            <div className="service-content">
              <h3>Dokumen Tersimpan Offline & Riwayat Unduhan</h3>
              <p>
                Kelola dokumen PDF yang tersimpan di cache perangkat agar tetap bisa dibaca saat
                koneksi terputus atau server OSS gangguan.
              </p>
            </div>
            <ChevronRight size={18} color="#64748b" />
          </button>
        </div>
      </section>
    </div>
  );
}
