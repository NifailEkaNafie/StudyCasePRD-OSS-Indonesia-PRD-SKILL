import React from 'react';
import { BookOpenCheck, Download, Eye, X, CheckCircle2 } from 'lucide-react';

// Implementasi Skill Rule 2 & Rule 3 (Emergency HTML Summary Fallback & Quick Peek):
// Memungkinkan pelaku usaha (Persona Yuda) membaca intisari persyaratan NIB/KBLI
// secara instan sebelum atau saat dokumen PDF mengalami kendala teknis.
export default function QuickSummaryModal({
  attachment,
  onClose,
  onOpenFullPdf,
  onDownloadPdf
}) {
  if (!attachment) return null;

  return (
    <div className="error-modal-backdrop">
      <div className="error-modal-sheet summary-sheet">
        <div className="error-modal-top">
          <span className="ux-tag-summary">
            <BookOpenCheck size={12} /> Ringkasan Inti Regulasi (Skill Fallback UX-02)
          </span>
          <button type="button" className="error-close-btn" onClick={onClose} aria-label="Tutup">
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
                <CheckCircle2 size={14} color="#16a34a" className="point-icon" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="error-modal-actions">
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
