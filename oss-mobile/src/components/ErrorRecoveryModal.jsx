import React, { useState } from 'react';
import {
  AlertCircle,
  RefreshCw,
  Download,
  ExternalLink,
  BookOpenCheck,
  X,
  Eye
} from 'lucide-react';

// Implementasi UX-03 (P2), UX-02, US-02, US-03, US-04 + Skill Rule 2:
// 1. 4-Tier Progressive Error Recovery (Retry, Download, Emergency HTML Summary, External Reader)
// 2. Toggle Perbandingan Visual Before (Bug Asli 403 Worksheet 1) vs After (Solusi UX-03)
export default function ErrorRecoveryModal({
  attachment,
  errorType,
  onRetry,
  onDownload,
  onOpenExternal,
  onOpenQuickSummary,
  onClose
}) {
  const [showOriginalBugView, setShowOriginalBugView] = useState(false);

  if (!attachment) return null;

  const isTimeout = errorType === 'timeout';

  return (
    <div className="error-modal-backdrop">
      <div className="error-modal-sheet">
        <div className="error-modal-top">
          <span className="ux-tag-error">4-Tier Error Recovery (UX-03 + Skill Rule 2)</span>
          <button type="button" className="error-close-btn" onClick={onClose} aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        {/* Toggle Perbandingan Before (Bug Asli Worksheet 1) vs After (Desain Baru) */}
        <div className="compare-toggle-bar">
          <button
            type="button"
            className={`compare-tab ${!showOriginalBugView ? 'active' : ''}`}
            onClick={() => setShowOriginalBugView(false)}
          >
            ✅ Desain Solusi Baru (UX-03)
          </button>
          <button
            type="button"
            className={`compare-tab ${showOriginalBugView ? 'active-bug' : ''}`}
            onClick={() => setShowOriginalBugView(true)}
          >
            <Eye size={12} /> Lihat Bug Asli (Worksheet 1)
          </button>
        </div>

        {showOriginalBugView ? (
          /* Replikasi Tampilan Bug Asli dari Screenshot Worksheet 1 Halaman 3 */
          <div className="original-bug-box">
            <div className="original-bug-icon">i</div>
            <p className="original-bug-text">
              Terjadi Kesalahan: 403 : Authentication failed
            </p>
            <button
              type="button"
              className="original-bug-btn"
              onClick={() => setShowOriginalBugView(false)}
            >
              Coba Lagi (Kembali ke Solusi Baru)
            </button>
            <p className="original-bug-note">
              ⚠️ <strong>Masalah pada Aplikasi Asli (Worksheet 1 & U5):</strong> Pesan teknis kaku, tidak menjelaskan penyebab kepada pelaku usaha, dan tidak menyediakan opsi unduh maupun alternatif membaca dokumen.
            </p>
          </div>
        ) : (
          <>
            <div className="error-icon-circle">
              <AlertCircle size={30} color="#dc2626" />
            </div>

            <h3 className="error-modal-title">
              {isTimeout
                ? 'Koneksi ke Server Dokumen Sedang Lambat'
                : 'Dokumen PDF Belum Dapat Ditampilkan Langsung'}
            </h3>

            <p className="error-modal-message">
              Lampiran <strong>{attachment.name}</strong> ({attachment.format}, {attachment.size})
              belum dapat dibuka langsung di layar ini karena kendala akses server dokumen.
            </p>

            <div className="error-guidance-box">
              <strong>Pilih salah satu tindakan agar Anda tetap mendapatkan informasi regulasi:</strong>
            </div>

            <div className="error-modal-actions">
              <button
                type="button"
                className="btn-error-retry"
                onClick={() => onRetry(attachment)}
              >
                <RefreshCw size={15} />
                <span>1. Coba Lagi via Server Cadangan (US-04)</span>
              </button>

              <button
                type="button"
                className="btn-error-download"
                onClick={() => onDownload(attachment)}
              >
                <Download size={15} />
                <span>2. Unduh Dokumen PDF ({attachment.size}) (US-02)</span>
              </button>

              <button
                type="button"
                className="btn-error-summary"
                onClick={() => onOpenQuickSummary(attachment)}
              >
                <BookOpenCheck size={15} />
                <span>3. Baca Ringkasan Inti Persyaratan (Tanpa PDF)</span>
              </button>

              <button
                type="button"
                className="btn-error-external"
                onClick={() => onOpenExternal(attachment)}
              >
                <ExternalLink size={14} />
                <span>4. Buka Melalui Aplikasi Pembaca PDF Lain</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
