import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  WifiOff,
  Clock,
  CheckSquare,
  Monitor,
  Smartphone
} from 'lucide-react';

export default function SimulatorPanel({
  simulationMode,
  setSimulationMode,
  viewMode,
  setViewMode,
  verifiedMetrics,
  cachedCount,
  lastActionLog
}) {
  return (
    <section className="simulator-panel skill-edition" aria-label="Panel Simulasi Pengujian UX">
      <div className="simulator-header">
        <div className="simulator-badge skill-badge">
          <Sparkles size={14} />
          <span>VIBE CODE: PRD + SKILL (AGENTS.md • UX-SPEC • DESIGN-SYSTEM • AC)</span>
        </div>

        <div className="simulator-right-controls">
          <span className="simulator-student">Nifail Eka Nafie • 202310370311344</span>
          <div className="viewport-switcher" role="group" aria-label="Mode tampilan">
            <button
              type="button"
              className={`viewport-btn ${viewMode === 'responsive' ? 'active' : ''}`}
              onClick={() => setViewMode('responsive')}
              title="Tampilan Responsif Penuh (Desktop Sidebar / Mobile)"
            >
              <Monitor size={13} />
              <span>Responsif</span>
            </button>
            <button
              type="button"
              className={`viewport-btn ${viewMode === 'mobile-frame' ? 'active' : ''}`}
              onClick={() => setViewMode('mobile-frame')}
              title="Pratinjau Bingkai Ponsel OSS Indonesia"
            >
              <Smartphone size={13} />
              <span>Frame Mobile</span>
            </button>
          </div>
        </div>
      </div>

      <div className="simulator-controls-grid">
        <button
          type="button"
          className={`sim-btn ${simulationMode === 'normal' ? 'active-success' : ''}`}
          onClick={() => setSimulationMode('normal')}
        >
          <CheckCircle2 size={14} />
          <span>1. Normal (200 OK — UX-01)</span>
        </button>

        <button
          type="button"
          className={`sim-btn ${simulationMode === 'error403' ? 'active-error' : ''}`}
          onClick={() => setSimulationMode('error403')}
        >
          <AlertTriangle size={14} />
          <span>2. Error 403 (Bug Asli WS 1)</span>
        </button>

        <button
          type="button"
          className={`sim-btn ${simulationMode === 'timeout' ? 'active-warn' : ''}`}
          onClick={() => setSimulationMode('timeout')}
        >
          <Clock size={14} />
          <span>3. Timeout Server Lambat</span>
        </button>

        <button
          type="button"
          className={`sim-btn ${simulationMode === 'offline' ? 'active-info' : ''}`}
          onClick={() => setSimulationMode('offline')}
        >
          <WifiOff size={14} />
          <span>4. Mode Offline ({cachedCount} Cache)</span>
        </button>
      </div>

      <div className="metrics-tracker-bar">
        <span className="metrics-label">Status Target Pengujian Worksheet 8 & AC:</span>
        <div className="metrics-pills">
          <span className={`metric-pill ${verifiedMetrics.ux01 ? 'done' : ''}`}>
            <CheckSquare size={12} /> UX-01 (P1: Buka PDF)
          </span>
          <span className={`metric-pill ${verifiedMetrics.ux02 ? 'done' : ''}`}>
            <CheckSquare size={12} /> UX-02 (P2: Unduh/Fallback)
          </span>
          <span className={`metric-pill ${verifiedMetrics.ux03 ? 'done' : ''}`}>
            <CheckSquare size={12} /> UX-03 (P2: Pesan & Retry)
          </span>
          <span className={`metric-pill ${verifiedMetrics.ux04 ? 'done' : ''}`}>
            <CheckSquare size={12} /> UX-04 (P3: Identitas PDF)
          </span>
        </div>
      </div>

      {lastActionLog && (
        <div className="simulator-log">
          <strong>Log Evaluasi UX:</strong> {lastActionLog}
        </div>
      )}
    </section>
  );
}
