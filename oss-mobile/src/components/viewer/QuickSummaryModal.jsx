import React from 'react';
import { BookOpenCheck, Download, Eye, X, CheckCircle2 } from 'lucide-react';

// Implementasi Skill Rule 2 & Rule 3 (Emergency HTML Summary Fallback & Quick Peek)
export default function QuickSummaryModal({
  attachment,
  onClose,
  onOpenFullPdf,
  onDownloadPdf
}) {
  if (!attachment) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Ringkasan Inti Regulasi">
      <div className="modal-card">
        <div className="modal-top-bar">
          <span className="ux-tag-summary">
            <BookOpenCheck size={13} /> Ringkasan Inti Regulasi (Fallback UX-02)
          </span>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        <h3 className="summary-modal-title">{attachment.name}</h3>
        <div className="summary-meta-badges">
          <span className="format-badge">Format: {attachment.format}</span>
          <span className="size-badge">{attachment.size}</span>
          <span className="category-badge">{attachment.category}</span>
        </div>

        <p className="summary-modal-desc">{attachment.description}</p>

        <div className="summary-points-box">
          <h4>Poin Penting Persyaratan Perizinan & NIB:</h4>
          <ul>
            {attachment.keyHighlights.map((point, idx) => (
              <li key={idx}>
                <CheckCircle2 size={15} color="#16a34a" className="point-icon" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-actions-stack">
          <button
            type="button"
            className="btn-error-retry"
            onClick={() => onOpenFullPdf(attachment)}
          >
            <Eye size={15} />
            <span>Buka Dokumen PDF Lengkap ({attachment.pagesCount} Halaman)</span>
          </button>

          <button
            type="button"
            className="btn-error-download"
            onClick={() => onDownloadPdf(attachment)}
          >
            <Download size={15} />
            <span>Unduh Berkas PDF ({attachment.size})</span>
          </button>
        </div>
      </div>
    </div>
  );
}
