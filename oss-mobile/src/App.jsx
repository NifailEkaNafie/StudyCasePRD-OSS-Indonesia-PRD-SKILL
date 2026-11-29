import React, { useState } from 'react';
import { REGULATIONS_DATA } from './data/regulationData';
import {
  loadCachedDocIds,
  addCachedDocId,
  removeCachedDocId,
  loadDownloadHistory,
  recordDownload,
  clearDownloadHistory,
  loadReaderZoom,
  saveReaderZoom,
  loadBookmarkedRegs,
  toggleBookmarkedReg
} from './services/storageService';
import {
  resolveAttachmentAccess,
  findAllCachedAttachments,
  triggerPdfDownload
} from './services/regulationService';
import AppShell from './components/layout/AppShell';
import SimulatorPanel from './components/feedback/SimulatorPanel';
import ToastBanner from './components/feedback/ToastBanner';
import ConfirmModal from './components/feedback/ConfirmModal';
import ErrorRecoveryModal from './components/feedback/ErrorRecoveryModal';
import HomeView from './components/regulations/HomeView';
import RegulationListView from './components/regulations/RegulationListView';
import RegulationDetailView from './components/regulations/RegulationDetailView';
import SavedDocsView from './components/regulations/SavedDocsView';
import DocumentPreviewModal from './components/viewer/DocumentPreviewModal';
import QuickSummaryModal from './components/viewer/QuickSummaryModal';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home'); // 'home' | 'list' | 'detail' | 'saved'
  const [viewMode, setViewMode] = useState('responsive'); // 'responsive' | 'mobile-frame'
  const [selectedRegulation, setSelectedRegulation] = useState(REGULATIONS_DATA[0]);
  const [simulationMode, setSimulationMode] = useState('normal'); // 'normal' | 'error403' | 'timeout' | 'offline'
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);

  // Persistent Data States (AGENTS.md Section 5.5)
  const [cachedIds, setCachedIds] = useState(() => loadCachedDocIds());
  const [downloadHistory, setDownloadHistory] = useState(() => loadDownloadHistory());
  const [zoomLevel, setZoomLevel] = useState(() => loadReaderZoom());
  const [bookmarkedRegs, setBookmarkedRegs] = useState(() => loadBookmarkedRegs());

  // Modal States
  const [activeViewer, setActiveViewer] = useState(null); // { attachment, source }
  const [errorState, setErrorState] = useState(null); // { attachment, reason }
  const [summaryAttachment, setSummaryAttachment] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState(null);

  // Feedback & Metrics Tracker
  const [toast, setToast] = useState(null);
  const [verifiedMetrics, setVerifiedMetrics] = useState({
    ux01: false,
    ux02: false,
    ux03: false,
    ux04: true
  });
  const [lastActionLog, setLastActionLog] = useState(
    'UX-04 aktif (Identitas PDF & kategori tampil). Klik "Buka Lampiran PDF" atau pilih mode simulasi di atas untuk menguji UX-01..UX-03.'
  );

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    window.clearTimeout(window.__ossToastTimer);
    window.__ossToastTimer = window.setTimeout(() => {
      setToast(null);
    }, 3800);
  };

  const handleNavigate = (navId) => {
    if (navId === 'home') {
      setCurrentScreen('home');
      setLastActionLog('Navigasi ke Beranda OSS Indonesia (PAGE-01).');
    } else if (navId === 'regulations') {
      setCurrentScreen('list');
      setLastActionLog('Navigasi ke Daftar Regulasi Perizinan (PAGE-02).');
    } else if (navId === 'saved') {
      setCurrentScreen('saved');
      setLastActionLog('Navigasi ke Dokumen Tersimpan Offline & Riwayat Unduhan (PAGE-06).');
    }
  };

  const handleToggleBookmark = (regId) => {
    const next = toggleBookmarkedReg(regId, bookmarkedRegs);
    setBookmarkedRegs(next);
    const added = next.includes(regId);
    showToast(added ? 'Regulasi ditandai ke daftar favorit.' : 'Tanda regulasi dihapus.');
  };

  const handleChangeZoom = (newZoom) => {
    const saved = saveReaderZoom(newZoom);
    setZoomLevel(saved);
  };

  const handleOpenAttachment = (attachment) => {
    const decision = resolveAttachmentAccess(simulationMode, attachment.id, cachedIds);

    if (!decision.ok) {
      setActiveViewer(null);
      setErrorState({ attachment, reason: decision.reason });
      setVerifiedMetrics((m) => ({ ...m, ux03: true }));
      setLastActionLog(
        `[MOT Worksheet 7 - ${decision.reason}] Menampilkan 4-Tier Error Recovery & toggle perbandingan Bug Asli 403 (UX-03).`
      );
      return;
    }

    setErrorState(null);
    setSummaryAttachment(null);
    setActiveViewer({ attachment, source: decision.source });
    const nextCache = addCachedDocId(attachment.id, cachedIds);
    setCachedIds(nextCache);
    setVerifiedMetrics((m) => ({ ...m, ux01: true }));
    setLastActionLog(
      decision.source === 'offline-cache'
        ? `[AC-013 Offline Cache Hit] Membuka "${attachment.fileName}" langsung dari penyimpanan offline lokal.`
        : `[UX-01 + Skill Rule 1] Membuka "${attachment.fileName}" di In-App PDF Viewer & otomatis disimpan ke cache.`
    );
  };

  const handleDownloadAttachment = (attachment) => {
    triggerPdfDownload(attachment);
    const nextCache = addCachedDocId(attachment.id, cachedIds);
    setCachedIds(nextCache);
    const nextHistory = recordDownload(attachment, downloadHistory);
    setDownloadHistory(nextHistory);
    setVerifiedMetrics((m) => ({ ...m, ux02: true }));
    showToast(`Berhasil mengunduh ${attachment.fileName} (${attachment.size}) & disimpan offline.`);
    setLastActionLog(
      `[UX-02 & AC-007] Berkas "${attachment.fileName}" berhasil diunduh, dicatat di Riwayat Unduhan, & masuk Cache Offline.`
    );
  };

  const handleOpenExternalReader = (attachment) => {
    setErrorState(null);
    setActiveViewer({ attachment, source: 'online' });
    const nextCache = addCachedDocId(attachment.id, cachedIds);
    setCachedIds(nextCache);
    setVerifiedMetrics((m) => ({ ...m, ux01: true, ux02: true }));
    showToast(`Membuka ${attachment.fileName} melalui Aplikasi Pembaca PDF Perangkat.`);
    setLastActionLog(
      `[UX-02 / US-02] Membuka "${attachment.fileName}" melalui alternatif aplikasi pembaca PDF perangkat.`
    );
  };

  const handleRetryOpen = (attachment) => {
    setSimulationMode('normal');
    setErrorState(null);
    setActiveViewer({ attachment, source: 'online' });
    const nextCache = addCachedDocId(attachment.id, cachedIds);
    setCachedIds(nextCache);
    setVerifiedMetrics((m) => ({ ...m, ux01: true, ux03: true }));
    showToast('Server cadangan terhubung! Dokumen PDF berhasil dimuat ulang.');
    setLastActionLog(
      `[US-04 & AC-011] Tombol "Coba Lagi" memuat ulang "${attachment.fileName}" langsung tanpa mengulang pencarian dari awal.`
    );
  };

  const handleOpenQuickSummary = (attachment) => {
    setErrorState(null);
    setSummaryAttachment(attachment);
    setVerifiedMetrics((m) => ({ ...m, ux02: true }));
    setLastActionLog(
      `[Skill Rule 2 & 3] Membuka Ringkasan Inti Persyaratan NIB/KBLI untuk "${attachment.fileName}".`
    );
  };

  const handleRequestRemoveCache = (attachment) => {
    setConfirmDialog({
      title: 'Hapus Dokumen dari Cache Offline?',
      message: `Dokumen "${attachment.name}" tidak lagi tersedia saat Mode Offline kecuali dibuka atau diunduh kembali.`,
      confirmLabel: 'Hapus dari Cache',
      onConfirm: () => {
        const nextCache = removeCachedDocId(attachment.id, cachedIds);
        setCachedIds(nextCache);
        setConfirmDialog(null);
        showToast(`"${attachment.fileName}" dihapus dari Cache Offline.`);
        setLastActionLog(`[AC-014] Menghapus "${attachment.fileName}" dari penyimpanan Cache Offline.`);
      }
    });
  };

  const handleRequestClearHistory = () => {
    setConfirmDialog({
      title: 'Bersihkan Seluruh Riwayat Unduhan?',
      message: 'Semua catatan riwayat unduhan PDF pada browser ini akan dihapus. Tindakan ini tidak dapat dibatalkan.',
      confirmLabel: 'Bersihkan Riwayat',
      onConfirm: () => {
        const empty = clearDownloadHistory();
        setDownloadHistory(empty);
        setConfirmDialog(null);
        showToast('Seluruh riwayat unduhan berhasil dibersihkan.');
        setLastActionLog('[AC-014] Riwayat unduhan PDF dibersihkan secara persisten.');
      }
    });
  };

  const cachedAttachments = findAllCachedAttachments(REGULATIONS_DATA, cachedIds);

  return (
    <div className="app-root-wrapper">
      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />

      <AppShell
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        cachedCount={cachedIds.length}
        downloadCount={downloadHistory.length}
        viewMode={viewMode}
      >
        {currentScreen === 'home' && (
          <HomeView
            regulations={REGULATIONS_DATA}
            cachedCount={cachedIds.length}
            downloadCount={downloadHistory.length}
            onOpenRegulations={() => setCurrentScreen('list')}
            onSelectRegulation={(reg) => {
              setSelectedRegulation(reg);
              setCurrentScreen('detail');
              setLastActionLog(`Membuka Detail Regulasi: ${reg.shortNumber}`);
            }}
            onOpenSaved={() => setCurrentScreen('saved')}
          />
        )}

        {currentScreen === 'list' && (
          <RegulationListView
            regulations={REGULATIONS_DATA}
            bookmarkedRegs={bookmarkedRegs}
            onToggleBookmark={handleToggleBookmark}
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
            isBookmarked={bookmarkedRegs.includes(selectedRegulation.id)}
            onToggleBookmark={handleToggleBookmark}
            onBack={() => setCurrentScreen('list')}
            onOpenAttachment={handleOpenAttachment}
            onDownloadAttachment={handleDownloadAttachment}
            onQuickSummary={handleOpenQuickSummary}
          />
        )}

        {currentScreen === 'saved' && (
          <SavedDocsView
            cachedAttachments={cachedAttachments}
            downloadHistory={downloadHistory}
            onOpenAttachment={handleOpenAttachment}
            onDownloadAttachment={handleDownloadAttachment}
            onRequestRemoveCache={handleRequestRemoveCache}
            onRequestClearHistory={handleRequestClearHistory}
            onExploreRegulations={() => setCurrentScreen('list')}
          />
        )}
      </AppShell>

      {/* Modals */}
      {activeViewer && (
        <DocumentPreviewModal
          attachment={activeViewer.attachment}
          isCached={cachedIds.includes(activeViewer.attachment.id)}
          accessSource={activeViewer.source}
          zoomLevel={zoomLevel}
          onChangeZoom={handleChangeZoom}
          onClose={() => setActiveViewer(null)}
          onDownload={handleDownloadAttachment}
          onOpenExternal={handleOpenExternalReader}
          onSaveOffline={(att) => {
            const nextCache = addCachedDocId(att.id, cachedIds);
            setCachedIds(nextCache);
            showToast(`${att.fileName} disimpan untuk akses Offline.`);
          }}
        />
      )}

      {errorState && (
        <ErrorRecoveryModal
          attachment={errorState.attachment}
          errorReason={errorState.reason}
          onRetry={handleRetryOpen}
          onDownload={handleDownloadAttachment}
          onOpenExternal={handleOpenExternalReader}
          onOpenQuickSummary={handleOpenQuickSummary}
          onClose={() => setErrorState(null)}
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

      <ConfirmModal
        isOpen={Boolean(confirmDialog)}
        title={confirmDialog?.title || ''}
        message={confirmDialog?.message || ''}
        confirmLabel={confirmDialog?.confirmLabel || 'Hapus'}
        onConfirm={() => confirmDialog?.onConfirm?.()}
        onCancel={() => setConfirmDialog(null)}
      />

      <SimulatorPanel
        isOpen={isSimulatorOpen}
        onToggle={() => setIsSimulatorOpen((open) => !open)}
        simulationMode={simulationMode}
        setSimulationMode={setSimulationMode}
        viewMode={viewMode}
        setViewMode={setViewMode}
        verifiedMetrics={verifiedMetrics}
        cachedCount={cachedIds.length}
        lastActionLog={lastActionLog}
      />
    </div>
  );
}
