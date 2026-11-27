import React, { useState } from 'react';
import {
  ChevronLeft,
  Search,
  FileText,
  ChevronRight,
  Calendar,
  Bookmark,
  RotateCcw
} from 'lucide-react';
import { getAvailableSectors, filterAndSortRegulations } from '../../services/regulationService';

// PAGE-02: Daftar Regulasi Perizinan dengan Pencarian, Filter Sektor, Pengurutan & Empty State
export default function RegulationListView({
  regulations,
  bookmarkedRegs,
  onToggleBookmark,
  onBack,
  onSelectRegulation
}) {
  const [query, setQuery] = useState('');
  const [sector, setSector] = useState('Semua');
  const [sortBy, setSortBy] = useState('newest');

  const sectors = getAvailableSectors(regulations);
  const filtered = filterAndSortRegulations(regulations, { query, sector, sortBy });

  const handleReset = () => {
    setQuery('');
    setSector('Semua');
    setSortBy('newest');
  };

  return (
    <div className="page-container">
      <div className="page-top-bar">
        <button type="button" className="icon-back-btn" onClick={onBack} aria-label="Kembali ke Beranda">
          <ChevronLeft size={20} />
        </button>
        <div>
          <h1 className="page-title">Daftar Regulasi Perizinan</h1>
          <p className="page-subtitle">
            Cari peraturan berdasarkan judul, nomor, sektor usaha, atau kode KBLI.
          </p>
        </div>
      </div>

      {/* Filter & Sort Controls (INTERACTION-SPEC Section 3.1) */}
      <div className="filter-toolbar-card">
        <div className="search-sort-row">
          <div className="search-input-box">
            <Search size={16} color="#64748b" />
            <input
              type="text"
              aria-label="Cari regulasi"
              placeholder="Cari peraturan, sektor, atau kode KBLI (misal: 49230, ESDM, NIB)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <select
            className="sort-select"
            aria-label="Urutkan regulasi"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Urutkan: Terbaru</option>
            <option value="title-asc">Urutkan: Nama A–Z</option>
            <option value="most-attachments">Urutkan: Lampiran Terbanyak</option>
          </select>
        </div>

        <div className="sector-chips-row" role="group" aria-label="Filter sektor usaha">
          {sectors.map((sec) => (
            <button
              key={sec}
              type="button"
              className={`filter-chip ${sector === sec ? 'active' : ''}`}
              onClick={() => setSector(sec)}
            >
              {sec}
            </button>
          ))}
        </div>
      </div>

      {/* Results or Empty State (UX-SPEC Section 6) */}
      {filtered.length === 0 ? (
        <div className="empty-state-card">
          <FileText size={32} color="#94a3b8" />
          <h3>Tidak ada regulasi yang cocok</h3>
          <p>Tidak ditemukan regulasi untuk kata kunci atau filter sektor yang Anda pilih.</p>
          <button type="button" className="btn-primary-md" onClick={handleReset}>
            <RotateCcw size={15} />
            <span>Reset Filter</span>
          </button>
        </div>
      ) : (
        <div className="regulations-grid">
          {filtered.map((reg) => {
            const isBookmarked = bookmarkedRegs.includes(reg.id);
            return (
              <article key={reg.id} className="regulation-list-card">
                <div className="reg-card-top">
                  <span className="reg-sector-badge">{reg.sector}</span>
                  <div className="reg-card-top-right">
                    <span className="reg-count-badge">
                      <FileText size={12} /> {reg.attachments.length} Lampiran PDF
                    </span>
                    <button
                      type="button"
                      className={`bookmark-icon-btn ${isBookmarked ? 'active' : ''}`}
                      onClick={() => onToggleBookmark(reg.id)}
                      aria-label={isBookmarked ? 'Hapus tanda regulasi' : 'Tandai regulasi'}
                      title={isBookmarked ? 'Tersimpan di Favorit' : 'Tandai Regulasi'}
                    >
                      <Bookmark size={15} fill={isBookmarked ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>

                <h2 className="reg-card-title">{reg.title}</h2>
                <p className="reg-card-number">{reg.number}</p>

                <div className="reg-kbli-inline">
                  {reg.kbliCodes.map((code) => (
                    <span key={code} className="kbli-code-chip">
                      KBLI {code}
                    </span>
                  ))}
                </div>

                <div className="reg-card-footer">
                  <span className="reg-date">
                    <Calendar size={13} /> Diundangkan: {reg.releaseDate}
                  </span>
                  <button
                    type="button"
                    className="btn-open-detail"
                    onClick={() => onSelectRegulation(reg)}
                  >
                    <span>Lihat Detail & Lampiran</span>
                    <ChevronRight size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
