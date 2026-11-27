import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

// Confirmation Modal (AGENTS.md Section 5.1 & INTERACTION-SPEC Section 6.2)
export default function ConfirmModal({
  isOpen,
  title,
  message,
  confirmLabel = 'Hapus',
  onConfirm,
  onCancel
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal-card confirm-modal-card">
        <div className="modal-top-bar">
          <div className="confirm-title-wrap">
            <AlertTriangle size={18} color="#dc2626" />
            <h3>{title}</h3>
          </div>
          <button type="button" className="icon-close-btn" onClick={onCancel} aria-label="Batal">
            <X size={18} />
          </button>
        </div>

        <p className="confirm-message">{message}</p>

        <div className="confirm-actions">
          <button type="button" className="btn-secondary-md" onClick={onCancel}>
            Batal
          </button>
          <button type="button" className="btn-danger-md" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
