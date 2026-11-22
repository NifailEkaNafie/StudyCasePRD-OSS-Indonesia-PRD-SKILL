import React, { useState } from 'react';
import { Home, FileText, HelpCircle, Settings, Wifi, BatteryCharging } from 'lucide-react';
import { REGULATIONS_DATA, triggerPdfDownload } from './data/regulationData';
import SimulatorPanel from './components/SimulatorPanel';
import HomeView from './components/HomeView';
import RegulationListView from './components/RegulationListView';
import RegulationDetailView from './components/RegulationDetailView';
import DocumentPreviewModal from './components/DocumentPreviewModal';
import ErrorRecoveryModal from './components/ErrorRecoveryModal';
import QuickSummaryModal from './components/QuickSummaryModal';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('detail'); // 'home' | 'list' | 'detail'
  const [selectedRegulation, setSelectedRegulation] = useState(REGULATIONS_DATA[0]);
  const [simulationMode, setSimulationMode] = useState('normal'); // 'normal' | 'error403' | 'timeout' | 'offline'
  const [activeAttachment, setActiveAttachment] = useState(null);
  const [errorAttachment, setErrorAttachment] = useState(null);
  const [summaryAttachment, setSummaryAttachment] = useState(null);
  const [cachedIds, setCachedIds] = useState(['abstrak-esdm-5-2021']);
  const [verifiedMetrics, setVerifiedMetrics] = useState({
    ux01: false,
    ux02: false,
    ux03: false,
    ux04: true // Identitas nama, ukuran, dan format PDF sudah tampil sejak awal
  });
  const [toastMessage, setToastMessage] = useState('');
  const [lastActionLog, setLastActionLog] = useState(
    'UX-04 aktif (Identitas PDF & kategori tampil). Pilih "Buka PDF" atau "Intip Ringkasan" untuk menguji UX-01..UX-03.'
  );

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3800);
  };

  const addToCache = (id) => {
    setCachedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleOpenAttachment = (attachment) => {
    const isAlreadyCached = cachedIds.includes(attachment.id);

    // Jika mode offline tetapi berkas sudah tersimpan di cache, tetap berhasil dibuka!
    if (simulationMode === 'offline' && !isAlreadyCached) {
      setErrorAttachment(attachment);
      setActiveAttachment(null);
      setVerifiedMetrics((m) => ({ ...m, ux03: true }));
      setLastActionLog(
        `[Mode Offline] "${attachment.fileName}" belum disimpan offline. Menampilkan 4-Tier Error Recovery (UX-03).`
      );
      return;
    }

    if (simulationMode === 'error403' || simulationMode === 'timeout') {
      setErrorAttachment(attachment);
      setActiveAttachment(null);
      setVerifiedMetrics((m) => ({ ...m, ux03: true }));
      setLastActionLog(
        `[MOT Worksheet 7 - ${simulationMode.toUpperCase()}] Menampilkan dialog 4-Tier Error Recovery & perbandingan Bug Asli 403 (UX-03).`
      );
      return;
    }

    // Mode Normal atau Offline Cache Hit
    setErrorAttachment(null);
    setSummaryAttachment(null);
    setActiveAttachment(attachment);
    addToCache(attachment.id);
    setVerifiedMetrics((m) => ({ ...m, ux01: true }));
    setLastActionLog(
      `[UX-01 + Skill Rule 1 Terpenuhi] Membuka "${attachment.fileName}" di Interactive PDF Reader (Search, Zoom, & Offline Cache aktif).`
    );
  };

  const handleDownloadAttachment = (attachment) => {
    triggerPdfDownload(attachment);
    addToCache(attachment.id);
    setVerifiedMetrics((m) => ({ ...m, ux02: true }));
    showToast(`Berhasil mengunduh & menyimpan offline: ${attachment.fileName}`);
    setLastActionLog(
      `[UX-02 Terpenuhi] Berkas "${attachment.fileName}" berhasil diunduh dan ditandai "Tersimpan Offline".`
    );
  };

  const handleOpenExternalReader = (attachment) => {
    setErrorAttachment(null);
    setActiveAttachment(attachment);
    addToCache(attachment.id);
    setVerifiedMetrics((m) => ({ ...m, ux01: true, ux02: true }));
    showToast(`Membuka ${attachment.fileName} melalui Pembaca PDF Eksternal`);
    setLastActionLog(
      `[UX-02 Terpenuhi] Membuka "${attachment.fileName}" melalui alternatif aplikasi pembaca PDF perangkat.`
    );
  };

  const handleRetryOpen = (attachment) => {
    setSimulationMode('normal');
    setErrorAttachment(null);
    setActiveAttachment(attachment);
    addToCache(attachment.id);
    setVerifiedMetrics((m) => ({ ...m, ux01: true, ux03: true }));
    showToast('Server Cadangan terhubung! Dokumen PDF berhasil dimuat ulang.');
    setLastActionLog(
      `[US-04 & UX-03 Terpenuhi] Pengguna menekan "Coba Lagi via Server Cadangan" dan berhasil membuka "${attachment.fileName}" tanpa mengulang pencarian.`
    );
  };

  const handleOpenQuickSummary = (attachment) => {
    setErrorAttachment(null);
    setSummaryAttachment(attachment);
    setVerifiedMetrics((m) => ({ ...m, ux02: true, ux03: true }));
    setLastActionLog(
      `[Skill Rule 2 & 3 - Fallback UX-02] Menampilkan Ringkasan Inti Persyaratan untuk "${attachment.fileName}".`
    );
  };

  return (
    <div className="app-workspace">
      <SimulatorPanel
        simulationMode={simulationMode}
        setSimulationMode={setSimulationMode}
        verifiedMetrics={verifiedMetrics}
        cachedCount={cachedIds.length}
        lastActionLog={lastActionLog}
      />

      <div className="mobile-phone-frame">
        <div className="phone-status-bar">
          <span className="status-time">21.41</span>
          <div className="status-icons">
            <Wifi size={14} />
            <BatteryCharging size={15} />
            <span className="battery-pct">94%</span>
          </div>
        </div>

        {toastMessage && <div className="oss-toast-banner">{toastMessage}</div>}

        <div className="phone-screen-body">
          {currentScreen === 'home' && (
            <HomeView
              onOpenRegulations={() => {
                setCurrentScreen('list');
                setLastActionLog('Membuka daftar Regulasi OSS Indonesia.');
              }}
            />
          )}

          {currentScreen === 'list' && (
            <RegulationListView
              regulations={REGULATIONS_DATA}
              onBack={() => setCurrentScreen('home')}
              onSelectRegulation={(reg) => {
                setSelectedRegulation(reg);
                setCurrentScreen('detail');
                setLastActionLog(`Membuka Detail Regulasi: ${reg.shortNumber}`);
              }}
            />
          )}

          {currentScreen === 'detail' && (
            <RegulationDetailView
              regulation={selectedRegulation}
              cachedIds={cachedIds}
              onBack={() => setCurrentScreen('list')}
              onOpenAttachment={handleOpenAttachment}
              onDownloadAttachment={handleDownloadAttachment}
              onQuickSummary={handleOpenQuickSummary}
            />
          )}

          {activeAttachment && (
            <DocumentPreviewModal
              attachment={activeAttachment}
              isCached={cachedIds.includes(activeAttachment.id)}
              onClose={() => setActiveAttachment(null)}
              onDownload={handleDownloadAttachment}
              onOpenExternal={handleOpenExternalReader}
              onSaveOffline={(att) => {
                addToCache(att.id);
                showToast(`${att.fileName} disimpan untuk akses Offline`);
              }}
            />
          )}

          {errorAttachment && (
            <ErrorRecoveryModal
              attachment={errorAttachment}
              errorType={simulationMode}
              onRetry={handleRetryOpen}
              onDownload={handleDownloadAttachment}
              onOpenExternal={handleOpenExternalReader}
              onOpenQuickSummary={handleOpenQuickSummary}
              onClose={() => setErrorAttachment(null)}
            />
          )}

          {summaryAttachment && (
            <QuickSummaryModal
              attachment={summaryAttachment}
              onClose={() => setSummaryAttachment(null)}
              onOpenFullPdf={(att) => {
                setSummaryAttachment(null);
                handleRetryOpen(att);
              }}
              onDownloadPdf={handleDownloadAttachment}
            />
          )}
        </div>

        <div className="oss-bottom-nav">
          <button
            type="button"
            className={`nav-tab ${currentScreen === 'home' ? 'active' : ''}`}
            onClick={() => setCurrentScreen('home')}
          >
            <Home size={18} />
            <span>Beranda</span>
          </button>

          <button
            type="button"
            className={`nav-tab ${currentScreen === 'list' || currentScreen === 'detail' ? 'active' : ''}`}
            onClick={() => setCurrentScreen('detail')}
          >
            <FileText size={18} />
            <span>Informasi</span>
          </button>

          <button
            type="button"
            className="nav-tab"
            onClick={() =>
              showToast('Fokus studi kasus Worksheet 1-8 berada pada menu Informasi -> Regulasi')
            }
          >
            <HelpCircle size={18} />
            <span>Bantuan</span>
          </button>

          <button
            type="button"
            className="nav-tab"
            onClick={() =>
              showToast('Persona Aktif: Yuda (21 thn, Mahasiswa Pemilik Usaha Mandiri)')
            }
          >
            <Settings size={18} />
            <span>Pengaturan</span>
          </button>
        </div>
      </div>
    </div>
  );
}
