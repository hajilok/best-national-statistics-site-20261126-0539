// Client-side offline CSV and JSON dataset exporter using Blob URLs (zero network calls).

function csvCell(value) {
  const text = String(value ?? '');
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function toCsv(rows) {
  if (!rows || rows.length === 0) return '';
  const keys = Object.keys(rows[0]);
  const head = keys.map(csvCell).join(',');
  const body = rows.map((row) => keys.map((k) => csvCell(row[k])).join(','));
  return [head, ...body].join('\n') + '\n';
}

function triggerDownload(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadCsv(filename, rows, citationHeader = '') {
  const prefix = citationHeader ? `# ${citationHeader}\n` : '';
  triggerDownload(filename, prefix + toCsv(rows), 'text/csv;charset=utf-8');
}

export function downloadJson(filename, payload) {
  triggerDownload(filename, JSON.stringify(payload, null, 2) + '\n', 'application/json;charset=utf-8');
}
