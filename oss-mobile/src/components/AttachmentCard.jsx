import React from 'react';
import { FileText, Download, Eye, BookOpenCheck, CheckCircle2, Sparkles } from 'lucide-react';

// Implementasi UX-04 (P3) & US-05 + Skill Rule 3 (Rich Document Identity & Quick Peek):
// Menampilkan nama dokumen, format file (PDF), ukuran berkas, jumlah halaman,
// kategori KBLI, status Offline Cache, serta tombol Intip Ringkasan
export default function AttachmentCard({
  attachment,
  isCached,
  onOpenAttachment,
  onDownloadAttachment,
  onQuickSummary
}) {
  return (
    <div className={`attachment-card ${attachment.isOriginalBugTarget ? 'featured-bug-card' : ''}`}>
      {attachment.isOriginalBugTarget && (
        <div className="case-study-ribbon">
          <Sparkles size={11} />
          <span>Kasus Uji Utama Worksheet 1 & Responden U5 (Worksheet 5)</span>
        </div>
      )}

      <div className="attachment-card-main">
        <div className="attachment-icon-box">
          <FileText size={20} color="#1d4ed8" />
          <span className="pdf-format-pill">{attachment.format}</span>
        </div>

        <div className="attachment-info">
          <div className="attachment-meta-row">
            <span className="format-badge">Format: {attachment.format}</span>
            <span className="size-badge">{attachment.size}</span>
            <span className="pages-badge">{attachment.pagesCount} Hal</span>
            <span className="category-badge">{attachment.category}</span>
            {isCached && (
              <span className="cached-badge">
                <CheckCircle2 size={10} /> Tersimpan Offline
              </span>
            )}
          </div>

          <h4 className="attachment-title">{attachment.name}</h4>
          <p className="attachment-filename">{attachment.fileName}</p>
          <p className="attachment-desc">{attachment.description}</p>
        </div>
      </div>

      <div className="attachment-actions-triple">
        <button
          type="button"
          className="btn-primary-open"
          onClick={() => onOpenAttachment(attachment)}
        >
          <Eye size={14} />
          <span>Buka PDF</span>
        </button>

        <button
          type="button"
          className="btn-peek-summary"
          onClick={() => onQuickSummary(attachment)}
          title="Intip Ringkasan Inti Persyaratan (Skill Rule 3)"
        >
          <BookOpenCheck size={14} />
          <span>Intip Ringkasan</span>
        </button>

        <button
          type="button"
          className="btn-secondary-download"
          onClick={() => onDownloadAttachment(attachment)}
          title="Unduh Dokumen PDF (UX-02)"
        >
          <Download size={14} />
          <span>Unduh</span>
        </button>
      </div>
    </div>
  );
}
