import React from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function ToastBanner({ toast, onDismiss }) {
  if (!toast || !toast.message) return null;
  const isError = toast.type === 'error';

  return (
    <div className={`oss-toast-banner ${isError ? 'error' : 'success'}`} role="status" aria-live="polite">
      <div className="toast-content">
        {isError ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
        <span>{toast.message}</span>
      </div>
      <button type="button" className="toast-close-btn" onClick={onDismiss} aria-label="Tutup notifikasi">
        <X size={14} />
      </button>
    </div>
  );
}
