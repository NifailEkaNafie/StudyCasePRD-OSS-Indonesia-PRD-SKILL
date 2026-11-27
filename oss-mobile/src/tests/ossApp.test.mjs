import test from 'node:test';
import assert from 'node:assert/strict';
import { REGULATIONS_DATA } from '../data/regulationData.js';
import {
  getAvailableSectors,
  filterAndSortRegulations,
  filterAndSortAttachments,
  countKeywordMatches,
  resolveAttachmentAccess,
  findAllCachedAttachments,
  buildValidPdfBlob
} from '../services/regulationService.js';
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
} from '../services/storageService.js';

function createMockStorage() {
  const map = new Map();
  return {
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, val) {
      map.set(key, String(val));
    }
  };
}

test('AC-001: Filter regulasi berdasarkan kata kunci, kode KBLI, sektor, dan pengurutan', () => {
  const sectors = getAvailableSectors(REGULATIONS_DATA);
  assert.ok(sectors.includes('Semua'));
  assert.ok(sectors.includes('Energi dan Sumber Daya Mineral'));

  const byKbli = filterAndSortRegulations(REGULATIONS_DATA, { query: '49230' });
  assert.equal(byKbli.length, 1);
  assert.equal(byKbli[0].id, 'permen-esdm-5-2021');

  const byMostAttachments = filterAndSortRegulations(REGULATIONS_DATA, {
    sortBy: 'most-attachments'
  });
  assert.equal(byMostAttachments[0].id, 'permen-esdm-5-2021');
  assert.equal(byMostAttachments[0].attachments.length, 5);

  const emptyResult = filterAndSortRegulations(REGULATIONS_DATA, {
    query: 'tidak-ada-regulasi-xyz'
  });
  assert.equal(emptyResult.length, 0);
});

test('AC-002 & AC-003: Identitas lampiran PDF lengkap dan filter lampiran / offline-only bekerja', () => {
  const esdmAttachments = REGULATIONS_DATA[0].attachments;
  esdmAttachments.forEach((att) => {
    assert.ok(att.name.length > 0);
    assert.ok(att.fileName.endsWith('.pdf'));
    assert.equal(att.format, 'PDF');
    assert.ok(att.size.length > 0);
    assert.ok(att.pagesCount >= 1);
  });

  const onlyLampiranIII = filterAndSortAttachments(esdmAttachments, { query: 'Lampiran III' });
  assert.equal(onlyLampiranIII.length, 1);
  assert.equal(onlyLampiranIII[0].id, 'lampiran-iii-esdm-5-2021');

  const onlyCached = filterAndSortAttachments(esdmAttachments, {
    onlyCached: true,
    cachedIds: ['abstrak-esdm-5-2021']
  });
  assert.equal(onlyCached.length, 1);
  assert.equal(onlyCached[0].id, 'abstrak-esdm-5-2021');
});

test('AC-005: Pencarian kata kunci di dalam dokumen PDF menghitung kecocokan secara akurat', () => {
  const lampiranIII = REGULATIONS_DATA[0].attachments[0];
  const nibMatches = countKeywordMatches(lampiranIII.pages, 'NIB');
  assert.ok(nibMatches >= 3, `Expected >= 3 NIB matches, got ${nibMatches}`);

  const zeroMatches = countKeywordMatches(lampiranIII.pages, 'kata-yang-tidak-ada-999');
  assert.equal(zeroMatches, 0);
});

test('AC-004, AC-010, AC-013: Resolusi akses PDF (Normal, Error 403, Timeout, Offline Cache Hit & Miss)', () => {
  const cachedIds = ['abstrak-esdm-5-2021'];

  // Normal mode -> sukses online
  const normal = resolveAttachmentAccess('normal', 'lampiran-iii-esdm-5-2021', cachedIds);
  assert.deepEqual(normal, { ok: true, source: 'online', reason: null });

  // Error 403 mode -> trigger error recovery
  const err403 = resolveAttachmentAccess('error403', 'lampiran-iii-esdm-5-2021', cachedIds);
  assert.deepEqual(err403, { ok: false, source: 'error', reason: 'error403' });

  // Timeout mode -> trigger timeout recovery
  const timeout = resolveAttachmentAccess('timeout', 'lampiran-iii-esdm-5-2021', cachedIds);
  assert.deepEqual(timeout, { ok: false, source: 'error', reason: 'timeout' });

  // Offline mode + dokumen sudah dicache -> tetap sukses dari cache!
  const offlineHit = resolveAttachmentAccess('offline', 'abstrak-esdm-5-2021', cachedIds);
  assert.deepEqual(offlineHit, { ok: true, source: 'offline-cache', reason: null });

  // Offline mode + dokumen belum dicache -> error offline-uncached
  const offlineMiss = resolveAttachmentAccess('offline', 'lampiran-iii-esdm-5-2021', cachedIds);
  assert.deepEqual(offlineMiss, { ok: false, source: 'error', reason: 'offline-uncached' });
});

test('AC-006, AC-007, AC-013, AC-014: Persistensi Offline Cache, Riwayat Unduhan, Zoom, & Bookmark', () => {
  const mockStore = createMockStorage();

  // Cache persistence
  let cached = loadCachedDocIds(mockStore);
  assert.deepEqual(cached, ['abstrak-esdm-5-2021']);

  cached = addCachedDocId('lampiran-iii-esdm-5-2021', cached, mockStore);
  assert.deepEqual(loadCachedDocIds(mockStore), ['abstrak-esdm-5-2021', 'lampiran-iii-esdm-5-2021']);

  const cachedDocs = findAllCachedAttachments(REGULATIONS_DATA, cached);
  assert.equal(cachedDocs.length, 2);

  cached = removeCachedDocId('abstrak-esdm-5-2021', cached, mockStore);
  assert.deepEqual(loadCachedDocIds(mockStore), ['lampiran-iii-esdm-5-2021']);

  // Download history persistence
  let history = loadDownloadHistory(mockStore);
  assert.equal(history.length, 0);

  const lampiranIII = REGULATIONS_DATA[0].attachments[0];
  history = recordDownload(lampiranIII, history, mockStore);
  assert.equal(loadDownloadHistory(mockStore).length, 1);
  assert.equal(loadDownloadHistory(mockStore)[0].fileName, lampiranIII.fileName);

  history = clearDownloadHistory(mockStore);
  assert.equal(loadDownloadHistory(mockStore).length, 0);

  // Zoom persistence & clamping
  assert.equal(loadReaderZoom(mockStore), 100);
  saveReaderZoom(115, mockStore);
  assert.equal(loadReaderZoom(mockStore), 115);
  assert.equal(saveReaderZoom(200, mockStore), 130);

  // Bookmark persistence
  let bookmarks = loadBookmarkedRegs(mockStore);
  bookmarks = toggleBookmarkedReg('pp-5-2021', bookmarks, mockStore);
  assert.ok(loadBookmarkedRegs(mockStore).includes('pp-5-2021'));
});

test('AC-007: Generator berkas PDF menghasilkan header %PDF-1.4 dan footer %%EOF yang valid', async () => {
  const lampiranIII = REGULATIONS_DATA[0].attachments[0];
  const blob = buildValidPdfBlob(lampiranIII);
  assert.equal(blob.type, 'application/pdf');
  const content = await blob.text();
  assert.ok(content.startsWith('%PDF-1.4'));
  assert.ok(content.includes('%%EOF'));
  assert.ok(content.includes('Lampiran III'));
});
