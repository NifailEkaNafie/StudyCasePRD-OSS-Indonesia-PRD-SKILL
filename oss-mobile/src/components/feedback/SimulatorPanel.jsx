import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  WifiOff,
  Clock,
  CheckSquare,
  Monitor,
  Smartphone,
  SlidersHorizontal,
  X
} from 'lucide-react';

export default function SimulatorPanel({
  isOpen,
  onToggle,
  simulationMode,
  setSimulationMode,
  viewMode,
  setViewMode,
  verifiedMetrics,
  cachedCount,
  lastActionLog
}) {
  const modeLabelMap = {
    normal: 'Normal',
    error403: 'Error 403',
    timeout: 'Timeout',
    offline: 'Offline'
  };

  const isSimulatingIssue = simulationMode !== 'normal';

  return (
    <>
      {/* Tombol Mengambang Kecil di Pojok Kanan Bawah — Halaman Awal Tetap Bersih */}
      {!isOpen && (
        <button
          type="button"
          className={`simulator-fab ${isSimulatingIssue ? 'has-warning' : ''}`}
          onClick={onToggle}
          aria-label="Buka Panel Pengujian UX"
          title="Buka Panel Simulasi Pengujian UX"
        >
          <SlidersHorizontal size={15} />
          <span>Pengujian UX</span>
          {isSimulatingIssue && (
            <span className="simulator-fab-badge">{modeLabelMap[simulationMode]}</span>
          )}
        </button>
      )}

      {/* Drawer Panel Pengujian UX (Hanya Tampil Saat Diklik) */}
      {isOpen && (
        <div
          className="simulator-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Panel Pengujian UX"
          onClick={(e) => {
            if (e.target === e.currentTarget) onToggle();
          }}
        >
          <section className="simulator-drawer-card">
            <div className="simulator-drawer-header">
              <div className="simulator-drawer-title">
                <SlidersHorizontal size={16} color="#6d28d9" />
                <div>
                  <h3>Panel Pengujian & Simulasi UX</h3>
                  <p>Nifail Eka Nafie • 202310370311344 (Worksheet 1–8)</p>
                </div>
              </div>
              <button
                type="button"
                className="icon-close-btn"
                onClick={onToggle}
                aria-label="Tutup Panel Pengujian UX"
              >
                <X size={18} />
              </button>
            </div>

            <div className="simulator-section">
              <div className="simulator-section-label">Mode Tampilan Aplikasi</div>
              <div className="viewport-switcher full" role="group" aria-label="Mode tampilan">
                <button
                  type="button"
                  className={`viewport-btn ${viewMode === 'responsive' ? 'active' : ''}`}
                  onClick={() => setViewMode('responsive')}
                >
                  <Monitor size={14} />
                  <span>Responsif Penuh</span>
                </button>
                <button
                  type="button"
                  className={`viewport-btn ${viewMode === 'mobile-frame' ? 'active' : ''}`}
                  onClick={() => setViewMode('mobile-frame')}
                >
                  <Smartphone size={14} />
                  <span>Frame Mobile (430px)</span>
                </button>
              </div>
            </div>

            <div className="simulator-section">
              <div className="simulator-section-label">
                Simulasi Skenario Moment of Truth (Saat Buka PDF)
              </div>
              <div className="simulator-controls-drawer">
                <button
                  type="button"
                  className={`sim-btn ${simulationMode === 'normal' ? 'active-success' : ''}`}
                  onClick={() => setSimulationMode('normal')}
                >
                  <CheckCircle2 size={14} />
                  <span>1. Normal (200 OK)</span>
                </button>

                <button
                  type="button"
                  className={`sim-btn ${simulationMode === 'error403' ? 'active-error' : ''}`}
                  onClick={() => setSimulationMode('error403')}
                >
                  <AlertTriangle size={14} />
                  <span>2. Error 403 (Bug WS 1)</span>
                </button>

                <button
                  type="button"
                  className={`sim-btn ${simulationMode === 'timeout' ? 'active-warn' : ''}`}
                  onClick={() => setSimulationMode('timeout')}
                >
                  <Clock size={14} />
                  <span>3. Timeout Lambat</span>
                </button>

                <button
                  type="button"
                  className={`sim-btn ${simulationMode === 'offline' ? 'active-info' : ''}`}
                  onClick={() => setSimulationMode('offline')}
                >
                  <WifiOff size={14} />
                  <span>4. Offline ({cachedCount} Cache)</span>
                </button>
              </div>
            </div>

            <div className="simulator-section">
              <div className="simulator-section-label">
                Checklist Target Pengujian (Worksheet 8 & AC)
              </div>
              <div className="metrics-pills">
                <span className={`metric-pill ${verifiedMetrics.ux01 ? 'done' : ''}`}>
                  <CheckSquare size={12} /> UX-01 (Buka PDF)
                </span>
                <span className={`metric-pill ${verifiedMetrics.ux02 ? 'done' : ''}`}>
                  <CheckSquare size={12} /> UX-02 (Unduh/Fallback)
                </span>
                <span className={`metric-pill ${verifiedMetrics.ux03 ? 'done' : ''}`}>
                  <CheckSquare size={12} /> UX-03 (Error & Retry)
                </span>
                <span className={`metric-pill ${verifiedMetrics.ux04 ? 'done' : ''}`}>
                  <CheckSquare size={12} /> UX-04 (Identitas PDF)
                </span>
              </div>
            </div>

            {lastActionLog && (
              <div className="simulator-log">
                <strong>Log Terakhir:</strong> {lastActionLog}
              </div>
            )}
          </section>
        </div>
      )}
    </>
  );
}
