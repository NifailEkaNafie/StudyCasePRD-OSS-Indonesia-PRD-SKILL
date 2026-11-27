import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  CheckCircle,
  Search,
  ZoomIn,
  ZoomOut,
  BookmarkCheck,
  X
} from 'lucide-react';
import { countKeywordMatches } from '../../services/regulationService';

// PAGE-04: In-App PDF Viewer (UX-01 + Skill Rule 1)
// Fitur: Pencarian Kata Kunci + Highlight + Match Count, Zoom Persisten, Navigasi Halaman, Offline Cache
export default function DocumentPreviewModal({
  attachment,
  isCached,
  accessSource,
  zoomLevel,
  onChangeZoom,
  onClose,
  onDownload,
  onOpenExternal,
  onSaveOffline
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPage, setSelectedPage] = useState('all');

  if (!attachment) return null;

  const quickKeywords = ['NIB', 'KBLI', 'Risiko', '5 (lima) hari', 'Sertifikat'];
  const pagesToShow =
    selectedPage === 'all'
      ? attachment.pages
      : attachment.pages.filter((p) => String(p.pageNumber) === String(selectedPage));

  const matchCount = countKeywordMatches(pagesToShow, searchTerm);

  const highlightText = (text, keyword) => {
    const clean = keyword.trim();
    if (!clean) return text;
    const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, idx) =>
      part.toLowerCase() === clean.toLowerCase() ? (
        <mark key={idx} className="pdf-highlight-mark">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  const handleStepPage = (dir) => {
    if (selectedPage === 'all') {
      setSelectedPage('1');
      return;
    }
    const curr = Number(selectedPage);
    const next = Math.max(1, Math.min(attachment.pagesCount, curr + dir));
    setSelectedPage(String(next));
  };

  return (
    <div className="modal-backdrop viewer-backdrop" role="dialog" aria-modal="true" aria-label={attachment.name}>
      <div className="pdf-viewer-dialog">
        {/* Header Viewer */}
        <div className="pdf-viewer-header">
          <button type="button" className="icon-back-btn" onClick={onClose} aria-label="Tutup Penampil PDF">
            <ChevronLeft size={22} />
          </button>

          <div className="pdf-header-title-wrap">
            <div className="pdf-header-badges">
              <span className="pdf-header-badge">
                {attachment.format} • {attachment.size}
              </span>
              {isCached && (
                <span className="pdf-offline-pill">
                  <BookmarkCheck size={11} /> Tersimpan Offline
                </span>
              )}
              {accessSource === 'offline-cache' && (
                <span className="pdf-cache-source-pill">Dibuka dari Cache Offline</span>
              )}
            </div>
            <h3 className="pdf-header-title">{attachment.name}</h3>
          </div>

          <button
            type="button"
            className="pdf-header-download-btn"
            onClick={() => onDownload(attachment)}
            title="Unduh Dokumen PDF"
            aria-label="Unduh Dokumen PDF"
          >
            <Download size={18} />
          </button>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Tutup"
          >
            <X size={18} />
          </button>
        </div>

        {/* Interactive Toolbar (Search + Match Count + Zoom + Page Nav) */}
        <div className="pdf-skill-toolbar">
          <div className="pdf-search-row">
            <div className="pdf-search-input-wrap">
              <Search size={14} color="#64748b" />
              <input
                type="text"
                aria-label="Cari kata kunci di dalam dokumen PDF"
                placeholder="Cari kata kunci di dalam PDF (misal: NIB, KBLI, Risiko)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  type="button"
                  className="clear-search-mini"
                  onClick={() => setSearchTerm('')}
                  aria-label="Hapus pencarian"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            <div className="pdf-zoom-controls" aria-label="Kontrol perbesaran dokumen">
              <button
                type="button"
                className="zoom-btn"
                onClick={() => onChangeZoom(zoomLevel - 15)}
                disabled={zoomLevel <= 85}
                aria-label="Perkecil Teks"
              >
                <ZoomOut size={14} />
              </button>
              <span className="zoom-label">{zoomLevel}%</span>
              <button
                type="button"
                className="zoom-btn"
                onClick={() => onChangeZoom(zoomLevel + 15)}
                disabled={zoomLevel >= 130}
                aria-label="Perbesar Teks"
              >
                <ZoomIn size={14} />
              </button>
            </div>
          </div>

          <div className="pdf-quick-chips-row">
            <span className="chip-label">Cari Cepat:</span>
            {quickKeywords.map((kw) => (
              <button
                key={kw}
                type="button"
                className={`kw-chip ${searchTerm.toLowerCase() === kw.toLowerCase() ? 'active' : ''}`}
                onClick={() => setSearchTerm(searchTerm === kw ? '' : kw)}
              >
                {kw}
              </button>
            ))}

            <div className="pdf-page-controls">
              <button
                type="button"
                className="page-step-btn"
                onClick={() => handleStepPage(-1)}
                aria-label="Halaman sebelumnya"
              >
                <ChevronLeft size={13} />
              </button>
              <select
                className="page-select-dropdown"
                aria-label="Pilih halaman dokumen"
                value={selectedPage}
                onChange={(e) => setSelectedPage(e.target.value)}
              >
                <option value="all">Semua Hal ({attachment.pagesCount})</option>
                {attachment.pages.map((p) => (
                  <option key={p.pageNumber} value={p.pageNumber}>
                    Hal. {p.pageNumber}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="page-step-btn"
                onClick={() => handleStepPage(1)}
                aria-label="Halaman berikutnya"
              >
                <ChevronRight size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="pdf-viewer-status-bar">
          <div className="status-left">
            <CheckCircle size={14} color="#16a34a" />
            <span>
              {searchTerm.trim()
                ? matchCount > 0
                  ? `Ditemukan ${matchCount} kecocokan untuk "${searchTerm}"`
                  : `Kata "${searchTerm}" tidak ditemukan pada halaman ini`
                : 'In-App PDF Viewer Aktif (UX-01 + Skill Rule 1)'}
            </span>
          </div>
          {!isCached && (
            <button
              type="button"
              className="save-offline-mini-btn"
              onClick={() => onSaveOffline(attachment)}
            >
              Simpan Offline
            </button>
          )}
        </div>

        {/* Area Lembar Dokumen PDF */}
        <div className="pdf-document-scroll">
          {pagesToShow.map((page) => (
            <div
              key={page.pageNumber}
              className="pdf-page-sheet"
              style={{ fontSize: `${zoomLevel}%` }}
            >
              <div className="pdf-page-watermark">REPUBLIK INDONESIA • OSS INDONESIA</div>
              <div className="pdf-page-header">
                <FileText size={15} color="#8b1e24" />
                <span>
                  {attachment.fileName} — Halaman {page.pageNumber} dari {attachment.pagesCount}
                </span>
              </div>

              <h4 className="pdf-page-heading">{highlightText(page.heading, searchTerm)}</h4>
              <h5 className="pdf-page-subheading">{highlightText(page.subheading, searchTerm)}</h5>

              <div className="pdf-page-clauses">
                {page.clauses.map((clause, idx) => (
                  <p key={idx} className="pdf-clause-item">
                    {highlightText(clause, searchTerm)}
                  </p>
                ))}
              </div>

              <div className="pdf-page-footer">
                <span>Dokumen Resmi Perizinan Berusaha Berbasis Risiko (OSS)</span>
                <span>Hal. {page.pageNumber}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Action Bar (UX-02) */}
        <div className="pdf-viewer-bottom-bar">
          <button
            type="button"
            className="btn-action-download"
            onClick={() => onDownload(attachment)}
          >
            <Download size={15} />
            <span>Unduh PDF Valid & Simpan Offline ({attachment.size})</span>
          </button>

          <button
            type="button"
            className="btn-action-external"
            onClick={() => onOpenExternal(attachment)}
          >
            <ExternalLink size={15} />
            <span>Buka di Aplikasi Pembaca PDF Lain</span>
          </button>
        </div>
      </div>
    </div>
  );
}
