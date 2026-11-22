import React, { useState } from 'react';
import { ChevronLeft, FileCheck2, Search } from 'lucide-react';
import AttachmentCard from './AttachmentCard';

export default function RegulationDetailView({
  regulation,
  cachedIds,
  onBack,
  onOpenAttachment,
  onDownloadAttachment,
  onQuickSummary
}) {
  const [filterText, setFilterText] = useState('');

  if (!regulation) return null;

  const filteredAttachments = regulation.attachments.filter(
    (att) =>
      att.name.toLowerCase().includes(filterText.toLowerCase()) ||
      att.category.toLowerCase().includes(filterText.toLowerCase()) ||
      att.description.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="subpage-view">
      <div className="oss-nav-header">
        <button type="button" className="icon-back-btn" onClick={onBack} aria-label="Kembali">
          <ChevronLeft size={22} />
        </button>
        <h3>Detail Regulasi</h3>
      </div>

      <div className="subpage-content">
        {/* Header Detail Regulasi sesuai Screenshot Worksheet 1 Halaman 2 */}
        <div className="reg-detail-box">
          <div className="reg-kbli-tags">
            <span className="kbli-chip">Sektor: {regulation.sector}</span>
            {regulation.kbliCodes.map((code) => (
              <span key={code} className="kbli-code-chip">
                KBLI {code}
              </span>
            ))}
          </div>

          <h2 className="reg-detail-title">{regulation.title}</h2>

          <div className="reg-field">
            <span className="reg-field-label">Nomor Peraturan</span>
            <p className="reg-field-value">{regulation.number}</p>
          </div>

          <div className="reg-field">
            <span className="reg-field-label">Tanggal Pengundangan</span>
            <p className="reg-field-value">{regulation.releaseDate}</p>
          </div>
        </div>

        {/* Bagian Lampiran Regulasi (UX-01, UX-02, UX-04 + Skill Rules) */}
        <div className="attachments-section">
          <div className="attachments-header">
            <div className="attachments-title-wrap">
              <FileCheck2 size={18} color="#1e3a8a" />
              <h3>Dokumen Lampiran Regulasi ({regulation.attachments.length})</h3>
            </div>
            <span className="ux-req-tag">PRD + SKILL</span>
          </div>

          <p className="attachments-subtitle">
            Setiap lampiran dilengkapi identitas format <strong>PDF</strong>, ukuran berkas, fitur <strong>Buka PDF Interaktif</strong>, <strong>Intip Ringkasan</strong>, dan <strong>Unduh Offline</strong>.
          </p>

          <div className="attachment-filter-bar">
            <Search size={14} color="#64748b" />
            <input
              type="text"
              placeholder="Cari lampiran (misal: Lampiran III, Abstrak, KBLI)..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
            />
          </div>

          <div className="attachments-list">
            {filteredAttachments.map((att) => (
              <AttachmentCard
                key={att.id}
                attachment={att}
                isCached={cachedIds.includes(att.id)}
                onOpenAttachment={onOpenAttachment}
                onDownloadAttachment={onDownloadAttachment}
                onQuickSummary={onQuickSummary}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
