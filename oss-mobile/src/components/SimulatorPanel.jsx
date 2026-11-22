import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  WifiOff,
  Clock,
  CheckSquare
} from 'lucide-react';

export default function SimulatorPanel({
  simulationMode,
  setSimulationMode,
  verifiedMetrics,
  cachedCount,
  lastActionLog
}) {
  return (
    <div className="simulator-panel skill-edition">
      <div className="simulator-header">
        <div className="simulator-badge skill-badge">
          <Sparkles size={14} />
          <span>VIBE CODE: PRD + SKILL (`govtech-mobile-ux-resilience`)</span>
        </div>
        <span className="simulator-student">Nifail Eka Nafie • 202310370311344</span>
      </div>

      <p className="simulator-desc">
        <strong>Skill Rule 4 — 4-Scenario Moment of Truth Simulator:</strong> Uji ketahanan UX aplikasi OSS Indonesia terhadap berbagai kondisi kegagalan akses lampiran PDF:
      </p>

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
          <span>2. Error 403 (Bug Asli Worksheet 1)</span>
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
          <span>4. Mode Offline ({cachedCount} Tersimpan)</span>
        </button>
      </div>

      {/* Live Tracker Target Pengujian Worksheet 8 */}
      <div className="metrics-tracker-bar">
        <span className="metrics-label">Target Pengujian Worksheet 8:</span>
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
    </div>
  );
}
