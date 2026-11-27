import React, { useState } from 'react';
import { ChevronLeft, FileCheck2, Search, Bookmark, RotateCcw, BookmarkCheck } from 'lucide-react';
import AttachmentCard from './AttachmentCard';
import { filterAndSortAttachments } from '../../services/regulationService';

// PAGE-03: Detail Regulasi & Daftar Lampiran PDF (UX-01, UX-02, UX-04)
export default function RegulationDetailView({
  regulation,
  cachedIds,
  isBookmarked,
  onToggleBookmark,
  onBack,
  onOpenAttachment,
  onDownloadAttachment,
  onQuickSummary
}) {
  const [filterText, setFilterText] = useState('');
  const [onlyCached, setOnlyCached] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  if (!regulation) return null;

  const filteredAttachments = filterAndSortAttachments(regulation.attachments, {
    query: filterText,
    onlyCached,
    cachedIds,
    sortBy
  });

  const handleResetFilters = () => {
    setFilterText('');
    setOnlyCached(false);
    setSortBy('default');
  };

  return (
    <div className="page-container">
      <div className="page-top-bar">
        <button type="button" className="icon-back-btn" onClick={onBack} aria-label="Kembali ke Daftar Regulasi">
          <ChevronLeft size={20} />
        </button>
        <div className="page-top-title-group">
          <h1 className="page-title">Detail Regulasi</h1>
          <p className="page-subtitle">{regulation.shortNumber}</p>
        </div>
        <button
          type="button"
          className={`btn-bookmark-pill ${isBookmarked ? 'active' : ''}`}
          onClick={() => onToggleBookmark(regulation.id)}
        >
          <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
          <span>{isBookmarked ? 'Ditandai' : 'Tandai'}</span>
        </button>
      </div>

      {/* Metadata Detail Regulasi (Sesuai Screenshot Worksheet 1 Hal. 2) */}
      <section className="reg-detail-box">
        <div className="reg-kbli-tags">
          <span className="kbli-chip">Sektor: {regulation.sector}</span>
          {regulation.kbliCodes.map((code) => (
            <span key={code} className="kbli-code-chip">
              KBLI {code}
            </span>
          ))}
        </div>

        <h2 className="reg-detail-title">{regulation.title}</h2>
        <p className="reg-detail-summary">{regulation.summary}</p>

        <div className="reg-fields-grid">
          <div className="reg-field">
            <span className="reg-field-label">Nomor Peraturan</span>
            <p className="reg-field-value">{regulation.number}</p>
          </div>

          <div className="reg-field">
            <span className="reg-field-label">Tanggal Pengundangan</span>
            <p className="reg-field-value">{regulation.releaseDate}</p>
          </div>
        </div>
      </section>

      {/* Bagian Daftar Lampiran PDF */}
      <section className="attachments-section">
        <div className="attachments-header">
          <div className="attachments-title-wrap">
            <FileCheck2 size={19} color="#1e3a8a" />
            <h2>Dokumen Lampiran Regulasi ({regulation.attachments.length})</h2>
          </div>
          <span className="ux-req-tag">PRD + SKILL</span>
        </div>

        <p className="attachments-subtitle">
          Setiap lampiran menampilkan identitas nama dokumen, ukuran berkas, dan badge format{' '}
          <strong>PDF</strong> (UX-04). Klik <strong>Buka Lampiran PDF</strong> untuk membaca
          langsung (UX-01) atau <strong>Intip Ringkasan</strong> untuk melihat poin persyaratan.
        </p>

        {/* Filter & Sort Lampiran */}
        <div className="attachment-controls-bar">
          <div className="search-input-box">
            <Search size={15} color="#64748b" />
            <input
              type="text"
              aria-label="Filter dokumen lampiran"
              placeholder="Cari lampiran (misal: Lampiran III, Abstrak, KBLI)..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
            />
          </div>

          <select
            className="sort-select"
            aria-label="Urutkan lampiran"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Urutan Resmi</option>
            <option value="size-asc">Ukuran Terkecil</option>
            <option value="name-asc">Nama A–Z</option>
          </select>

          <button
            type="button"
            className={`filter-chip ${onlyCached ? 'active' : ''}`}
            onClick={() => setOnlyCached((v) => !v)}
          >
            <BookmarkCheck size={13} />
            <span>Hanya Tersimpan Offline</span>
          </button>
        </div>

        {filteredAttachments.length === 0 ? (
          <div className="empty-state-card compact">
            <p>Tidak ada dokumen lampiran yang sesuai dengan filter pencarian Anda.</p>
            <button type="button" className="btn-secondary-sm" onClick={handleResetFilters}>
              <RotateCcw size={14} />
              <span>Tampilkan Semua Lampiran</span>
            </button>
          </div>
        ) : (
          <div className="attachments-list">
            {filteredAttachments.map((att) => (
              <AttachmentCard
                key={att.id}
                attachment={att}
                isCached={cachedIds.includes(att.id)}
                onOpenAttachment={onOpenAttachment}
                onDownloadAttachment={onDownloadAttachment}
                onQuickSummary={onQuickSummary}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
