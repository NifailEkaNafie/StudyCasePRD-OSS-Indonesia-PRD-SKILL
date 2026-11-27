import React from 'react';
import {
  BookmarkCheck,
  Download,
  Eye,
  Trash2,
  FileText,
  Clock,
  HardDriveDownload
} from 'lucide-react';

// PAGE-06: Tersimpan Offline & Riwayat Unduhan (Persisten di localStorage — AGENTS.md 5.5)
export default function SavedDocsView({
  cachedAttachments,
  downloadHistory,
  onOpenAttachment,
  onDownloadAttachment,
  onRequestRemoveCache,
  onRequestClearHistory,
  onExploreRegulations
}) {
  return (
    <div className="page-container">
      <div className="page-top-bar">
        <div>
          <h1 className="page-title">Tersimpan Offline & Riwayat Unduhan</h1>
          <p className="page-subtitle">
            Dokumen yang tersimpan di cache lokal tetap dapat dibuka meskipun sedang dalam Mode Offline.
          </p>
        </div>
      </div>

      {/* Section 1: Dokumen Tersimpan Offline */}
      <section className="section-card">
        <div className="section-card-header">
          <div className="attachments-title-wrap">
            <BookmarkCheck size={19} color="#16a34a" />
            <h2>Dokumen Tersimpan Offline ({cachedAttachments.length})</h2>
          </div>
          <span className="badge-pill green">Persisten di Browser</span>
        </div>

        {cachedAttachments.length === 0 ? (
          <div className="empty-state-card compact">
            <FileText size={28} color="#94a3b8" />
            <h3>Belum ada dokumen tersimpan offline</h3>
            <p>Buka atau unduh lampiran PDF pada halaman Detail Regulasi untuk menyimpannya di cache.</p>
            <button type="button" className="btn-primary-md" onClick={onExploreRegulations}>
              Jelajahi Regulasi
            </button>
          </div>
        ) : (
          <div className="saved-docs-list">
            {cachedAttachments.map((att) => (
              <div key={att.id} className="saved-doc-item">
                <div className="saved-doc-info">
                  <div className="attachment-meta-row">
                    <span className="format-badge">{att.format}</span>
                    <span className="size-badge">{att.size}</span>
                    <span className="category-badge">{att.regulationShort}</span>
                  </div>
                  <h4>{att.name}</h4>
                  <p className="attachment-filename">{att.fileName}</p>
                </div>

                <div className="saved-doc-actions">
                  <button
                    type="button"
                    className="btn-primary-sm"
                    onClick={() => onOpenAttachment(att)}
                  >
                    <Eye size={14} />
                    <span>Buka</span>
                  </button>
                  <button
                    type="button"
                    className="btn-secondary-sm"
                    onClick={() => onDownloadAttachment(att)}
                    aria-label={`Unduh ulang ${att.name}`}
                  >
                    <Download size={14} />
                  </button>
                  <button
                    type="button"
                    className="btn-danger-outline-sm"
                    onClick={() => onRequestRemoveCache(att)}
                    aria-label={`Hapus ${att.name} dari cache`}
                    title="Hapus dari Cache Offline"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Section 2: Riwayat Unduhan */}
      <section className="section-card">
        <div className="section-card-header">
          <div className="attachments-title-wrap">
            <HardDriveDownload size={19} color="#1e3a8a" />
            <h2>Riwayat Unduhan PDF ({downloadHistory.length})</h2>
          </div>

          {downloadHistory.length > 0 && (
            <button
              type="button"
              className="btn-danger-outline-sm"
              onClick={onRequestClearHistory}
            >
              <Trash2 size={13} />
              <span>Bersihkan Riwayat</span>
            </button>
          )}
        </div>

        {downloadHistory.length === 0 ? (
          <div className="empty-state-card compact">
            <Download size={26} color="#94a3b8" />
            <p>Belum ada berkas PDF yang diunduh. Tekan tombol Unduh pada lampiran regulasi mana saja.</p>
          </div>
        ) : (
          <div className="history-list">
            {downloadHistory.map((item) => (
              <div key={item.historyId} className="history-item">
                <div className="history-item-main">
                  <span className="format-badge">{item.format}</span>
                  <div>
                    <div className="history-title">{item.name}</div>
                    <div className="history-sub">
                      {item.fileName} • {item.size}
                    </div>
                  </div>
                </div>
                <span className="history-time">
                  <Clock size={12} /> {item.downloadedAt}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
