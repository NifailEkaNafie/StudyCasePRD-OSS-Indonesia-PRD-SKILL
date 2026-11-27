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

// PAGE-05: 4-Tier Progressive Error Recovery + Before/After Bug 403 Toggle (UX-03 + Skill Rule 2)
export default function ErrorRecoveryModal({
  attachment,
  errorReason,
  onRetry,
  onDownload,
  onOpenExternal,
  onOpenQuickSummary,
  onClose
}) {
  const [showOriginalBugView, setShowOriginalBugView] = useState(false);

  if (!attachment) return null;

  const getTitleAndMessage = () => {
    if (errorReason === 'timeout') {
      return {
        title: 'Koneksi ke Server Dokumen Sedang Lambat',
        message: `Lampiran ${attachment.name} (${attachment.format}, ${attachment.size}) melewati batas waktu tunggu saat dimuat di dalam aplikasi.`
      };
    }
    if (errorReason === 'offline-uncached') {
      return {
        title: 'Perangkat Sedang Offline & Dokumen Belum Tersimpan',
        message: `Lampiran ${attachment.name} (${attachment.format}, ${attachment.size}) belum tersimpan di Cache Offline perangkat Anda.`
      };
    }
    return {
      title: 'Dokumen PDF Belum Dapat Ditampilkan Langsung',
      message: `Lampiran ${attachment.name} (${attachment.format}, ${attachment.size}) saat ini belum dapat dibuka langsung karena kendala akses server dokumen.`
    };
  };

  const { title, message } = getTitleAndMessage();

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Pemulihan Kendala Akses PDF">
      <div className="modal-card">
        <div className="modal-top-bar">
          <span className="ux-tag-error">4-Tier Error Recovery (UX-03 + Skill Rule 2)</span>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        {/* Toggle Perbandingan Visual Before (Bug Asli Worksheet 1) vs After (Desain Baru UX-03) */}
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
            <Eye size={13} /> Lihat Bug Asli (Worksheet 1)
          </button>
        </div>

        {showOriginalBugView ? (
          <div className="original-bug-box">
            <div className="original-bug-icon">i</div>
            <p className="original-bug-text">Terjadi Kesalahan: 403 : Authentication failed</p>
            <button
              type="button"
              className="original-bug-btn"
              onClick={() => setShowOriginalBugView(false)}
            >
              Coba Lagi (Kembali ke Solusi Baru)
            </button>
            <p className="original-bug-note">
              ⚠️ <strong>Masalah pada Aplikasi Asli (Worksheet 1 & U5):</strong> Pesan teknis
              kaku, tidak menjelaskan penyebab kepada pelaku usaha, dan tidak menyediakan opsi
              unduh maupun alternatif membaca dokumen.
            </p>
          </div>
        ) : (
          <>
            <div className="error-icon-circle">
              <AlertCircle size={30} color="#dc2626" />
            </div>

            <h3 className="error-modal-title">{title}</h3>
            <p className="error-modal-message">{message}</p>

            <div className="error-guidance-box">
              <strong>Pilih salah satu tindakan agar Anda tetap mendapatkan informasi regulasi:</strong>
            </div>

            <div className="modal-actions-stack">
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
