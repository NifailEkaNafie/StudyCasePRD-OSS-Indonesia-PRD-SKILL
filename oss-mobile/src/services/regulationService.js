// Business Logic Service untuk Pencarian, Filter, Pengurutan, Akses PDF & Unduhan
// Dipisahkan dari presentational components sesuai AGENTS.md Section 6 & 7

export function getAvailableSectors(regulations) {
  const sectors = Array.from(new Set(regulations.map((r) => r.sector)));
  return ['Semua', ...sectors];
}

export function filterAndSortRegulations(regulations, { query = '', sector = 'Semua', sortBy = 'newest' } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = regulations.filter((reg) => {
    const matchesSector = sector === 'Semua' || reg.sector === sector;
    if (!matchesSector) return false;
    if (!normalizedQuery) return true;

    const inTitle = reg.title.toLowerCase().includes(normalizedQuery);
    const inNumber = reg.number.toLowerCase().includes(normalizedQuery);
    const inSector = reg.sector.toLowerCase().includes(normalizedQuery);
    const inKbli = (reg.kbliCodes || []).some((code) => code.toLowerCase().includes(normalizedQuery));
    return inTitle || inNumber || inSector || inKbli;
  });

  const sorted = [...filtered];
  if (sortBy === 'title-asc') {
    sorted.sort((a, b) => a.title.localeCompare(b.title, 'id'));
  } else if (sortBy === 'most-attachments') {
    sorted.sort((a, b) => b.attachments.length - a.attachments.length);
  } else {
    // newest default
    sorted.sort((a, b) => (b.releaseTimestamp || '').localeCompare(a.releaseTimestamp || ''));
  }

  return sorted;
}

export function filterAndSortAttachments(
  attachments,
  { query = '', onlyCached = false, cachedIds = [], sortBy = 'default' } = {}
) {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = attachments.filter((att) => {
    if (onlyCached && !cachedIds.includes(att.id)) return false;
    if (!normalizedQuery) return true;
    return (
      att.name.toLowerCase().includes(normalizedQuery) ||
      att.fileName.toLowerCase().includes(normalizedQuery) ||
      att.category.toLowerCase().includes(normalizedQuery) ||
      att.description.toLowerCase().includes(normalizedQuery)
    );
  });

  const sorted = [...filtered];
  if (sortBy === 'size-asc') {
    sorted.sort((a, b) => (a.sizeBytes || 0) - (b.sizeBytes || 0));
  } else if (sortBy === 'name-asc') {
    sorted.sort((a, b) => a.name.localeCompare(b.name, 'id'));
  }
  return sorted;
}

export function countKeywordMatches(pages, keyword) {
  const clean = (keyword || '').trim();
  if (!clean) return 0;
  const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(escaped, 'gi');
  let total = 0;

  pages.forEach((page) => {
    const texts = [page.heading, page.subheading, ...(page.clauses || [])];
    texts.forEach((text) => {
      const matches = text.match(regex);
      if (matches) total += matches.length;
    });
  });

  return total;
}

// Menentukan apakah pembukaan lampiran berhasil masuk In-App Viewer atau memicu 4-Tier Error Recovery
export function resolveAttachmentAccess(simulationMode, attachmentId, cachedIds = []) {
  const isCached = cachedIds.includes(attachmentId);

  if (simulationMode === 'normal') {
    return { ok: true, source: 'online', reason: null };
  }

  if (simulationMode === 'offline') {
    if (isCached) {
      return { ok: true, source: 'offline-cache', reason: null };
    }
    return {
      ok: false,
      source: 'error',
      reason: 'offline-uncached'
    };
  }

  if (simulationMode === 'timeout') {
    return { ok: false, source: 'error', reason: 'timeout' };
  }

  return { ok: false, source: 'error', reason: 'error403' };
}

export function findAllCachedAttachments(regulations, cachedIds) {
  const results = [];
  regulations.forEach((reg) => {
    reg.attachments.forEach((att) => {
      if (cachedIds.includes(att.id)) {
        results.push({ ...att, regulationTitle: reg.title, regulationShort: reg.shortNumber });
      }
    });
  });
  return results;
}

// Membuat file PDF valid minimal (%PDF-1.4) agar dapat dibuka di pembaca PDF perangkat
export function buildValidPdfBlob(attachment) {
  const sanitize = (str) =>
    String(str || '')
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/([()\\])/g, '\\$1');

  const lines = [
    sanitize(attachment.name),
    `File: ${sanitize(attachment.fileName)} | Format: ${attachment.format} (${attachment.size})`,
    `Kategori: ${sanitize(attachment.category)}`,
    '------------------------------------------------------------------------',
    sanitize(attachment.description),
    ''
  ];

  (attachment.pages || []).forEach((p) => {
    lines.push(`[Halaman ${p.pageNumber}] ${sanitize(p.heading)}`);
    lines.push(sanitize(p.subheading));
    (p.clauses || []).forEach((c) => lines.push(`- ${sanitize(c)}`));
    lines.push('');
  });

  // Potong tiap baris panjang agar rapi dalam halaman PDF
  const wrapped = [];
  lines.forEach((line) => {
    if (line.length <= 82) {
      wrapped.push(line);
    } else {
      let remaining = line;
      while (remaining.length > 82) {
        wrapped.push(remaining.slice(0, 82));
        remaining = remaining.slice(82);
      }
      if (remaining) wrapped.push(remaining);
    }
  });

  const textOps = ['BT', '/F1 10 Tf', '40 770 Td', '14 TL'];
  wrapped.slice(0, 48).forEach((line, idx) => {
    textOps.push(idx === 0 ? `(${line}) Tj` : `(${line}) '`);
  });
  textOps.push('ET');
  const streamContent = textOps.join('\n');

  const objects = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj',
    `4 0 obj << /Length ${streamContent.length} >> stream\n${streamContent}\nendstream endobj`,
    '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj'
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((obj) => {
    offsets.push(pdf.length);
    pdf += `${obj}\n`;
  });

  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerPdfDownload(attachment) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  const blob = buildValidPdfBlob(attachment);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = attachment.fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return true;
}
