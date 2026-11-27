// Persistent Storage Service (AGENTS.md Section 5.5 — Data Persistence)
// Menggunakan localStorage (dengan adapter injectable untuk Automated Testing)

const STORAGE_KEYS = {
  CACHED_DOCS: 'oss_skill_cached_doc_ids',
  DOWNLOAD_HISTORY: 'oss_skill_download_history',
  READER_ZOOM: 'oss_skill_reader_zoom',
  BOOKMARKED_REGS: 'oss_skill_bookmarked_regs'
};

const DEFAULT_CACHED_IDS = ['abstrak-esdm-5-2021'];
const DEFAULT_ZOOM = 100;

function getStorage(customStorage) {
  if (customStorage) return customStorage;
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

export function loadCachedDocIds(customStorage) {
  const store = getStorage(customStorage);
  if (!store) return [...DEFAULT_CACHED_IDS];
  try {
    const raw = store.getItem(STORAGE_KEYS.CACHED_DOCS);
    if (!raw) return [...DEFAULT_CACHED_IDS];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_CACHED_IDS];
  } catch {
    return [...DEFAULT_CACHED_IDS];
  }
}

export function saveCachedDocIds(ids, customStorage) {
  const store = getStorage(customStorage);
  const unique = Array.from(new Set(ids));
  if (store) {
    store.setItem(STORAGE_KEYS.CACHED_DOCS, JSON.stringify(unique));
  }
  return unique;
}

export function addCachedDocId(id, currentIds, customStorage) {
  return saveCachedDocIds([...currentIds, id], customStorage);
}

export function removeCachedDocId(id, currentIds, customStorage) {
  const updated = currentIds.filter((item) => item !== id);
  return saveCachedDocIds(updated, customStorage);
}

export function loadDownloadHistory(customStorage) {
  const store = getStorage(customStorage);
  if (!store) return [];
  try {
    const raw = store.getItem(STORAGE_KEYS.DOWNLOAD_HISTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function recordDownload(attachment, currentHistory, customStorage) {
  const entry = {
    historyId: `dl-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    attachmentId: attachment.id,
    regulationId: attachment.regulationId || '',
    name: attachment.name,
    fileName: attachment.fileName,
    size: attachment.size,
    format: attachment.format,
    downloadedAt: new Date().toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  };
  const nextHistory = [entry, ...currentHistory].slice(0, 30);
  const store = getStorage(customStorage);
  if (store) {
    store.setItem(STORAGE_KEYS.DOWNLOAD_HISTORY, JSON.stringify(nextHistory));
  }
  return nextHistory;
}

export function clearDownloadHistory(customStorage) {
  const store = getStorage(customStorage);
  if (store) {
    store.setItem(STORAGE_KEYS.DOWNLOAD_HISTORY, JSON.stringify([]));
  }
  return [];
}

export function loadReaderZoom(customStorage) {
  const store = getStorage(customStorage);
  if (!store) return DEFAULT_ZOOM;
  try {
    const val = Number(store.getItem(STORAGE_KEYS.READER_ZOOM));
    if (val >= 85 && val <= 130) return val;
    return DEFAULT_ZOOM;
  } catch {
    return DEFAULT_ZOOM;
  }
}

export function saveReaderZoom(zoom, customStorage) {
  const clamped = Math.max(85, Math.min(130, Number(zoom) || DEFAULT_ZOOM));
  const store = getStorage(customStorage);
  if (store) {
    store.setItem(STORAGE_KEYS.READER_ZOOM, String(clamped));
  }
  return clamped;
}

export function loadBookmarkedRegs(customStorage) {
  const store = getStorage(customStorage);
  if (!store) return ['permen-esdm-5-2021'];
  try {
    const raw = store.getItem(STORAGE_KEYS.BOOKMARKED_REGS);
    if (!raw) return ['permen-esdm-5-2021'];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : ['permen-esdm-5-2021'];
  } catch {
    return ['permen-esdm-5-2021'];
  }
}

export function toggleBookmarkedReg(regId, currentIds, customStorage) {
  const exists = currentIds.includes(regId);
  const next = exists ? currentIds.filter((id) => id !== regId) : [...currentIds, regId];
  const store = getStorage(customStorage);
  if (store) {
    store.setItem(STORAGE_KEYS.BOOKMARKED_REGS, JSON.stringify(next));
  }
  return next;
}
