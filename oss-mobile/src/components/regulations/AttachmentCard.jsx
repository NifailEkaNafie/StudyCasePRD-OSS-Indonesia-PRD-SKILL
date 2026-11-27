import React from 'react';
import { FileText, Download, Eye, BookOpenCheck, CheckCircle2, Sparkles } from 'lucide-react';

// Implementasi UX-04 (P3) & US-05 + Skill Rule 3 (Rich Document Identity & Quick Peek)
export default function AttachmentCard({
  attachment,
  isCached,
  onOpenAttachment,
  onDownloadAttachment,
  onQuickSummary
}) {
  return (
    <article className={`attachment-card ${attachment.isOriginalBugTarget ? 'featured-bug-card' : ''}`}>
      {attachment.isOriginalBugTarget && (
        <div className="case-study-ribbon">
          <Sparkles size={12} />
          <span>Kasus Uji Utama Worksheet 1 & Responden U5 (Worksheet 5)</span>
        </div>
      )}

      <div className="attachment-card-main">
        <div className="attachment-icon-box" aria-hidden="true">
          <FileText size={20} color="#1e3a8a" />
          <span className="pdf-format-pill">{attachment.format}</span>
        </div>

        <div className="attachment-info">
          <div className="attachment-meta-row">
            <span className="format-badge">Format: {attachment.format}</span>
            <span className="size-badge">{attachment.size}</span>
            <span className="pages-badge">{attachment.pagesCount} Halaman</span>
            <span className="category-badge">{attachment.category}</span>
            {isCached ? (
              <span className="cached-badge">
                <CheckCircle2 size={11} /> Tersimpan Offline
              </span>
            ) : (
              <span className="online-badge">Siap Dibuka</span>
            )}
          </div>

          <h3 className="attachment-title">{attachment.name}</h3>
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
          <Eye size={15} />
          <span>Buka Lampiran PDF</span>
        </button>

        <button
          type="button"
          className="btn-peek-summary"
          onClick={() => onQuickSummary(attachment)}
          title="Intip Ringkasan Inti Persyaratan (Skill Rule 3)"
        >
          <BookOpenCheck size={15} />
          <span>Intip Ringkasan</span>
        </button>

        <button
          type="button"
          className="btn-secondary-download"
          onClick={() => onDownloadAttachment(attachment)}
          title="Unduh Dokumen PDF (UX-02)"
        >
          <Download size={15} />
          <span>Unduh</span>
        </button>
      </div>
    </article>
  );
}
