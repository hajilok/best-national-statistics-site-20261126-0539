// Core SVG chart primitives for initial paint: escapeHtml, renderSparkline, renderMacroChart, renderTileMap.

const RAMPS = {
  teal: ['#dceff1', '#a3d5db', '#57a9b4', '#187c87', '#0d4e57'],
  red: ['#fae6e2', '#f2beb4', '#e08270', '#c44634', '#8b2317'],
  ochre: ['#faefd5', '#f0d390', '#dda946', '#b87d14', '#7a5108'],
  green: ['#ddf1e6', '#a4d9bc', '#5bb182', '#237e50', '#134e30'],
  navy: ['#dde7f2', '#a8c2de', '#608cb8', '#265888', '#123252'],
};

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
}

export function renderSparkline(values, color = '#0E6F7A') {
  const min = Math.min(...values), span = Math.max(...values) - min || 1;
  const pts = values.map((v, i) => [3 + (i * 72) / Math.max(1, values.length - 1), 21 - ((v - min) / span) * 18]);
  const [lx, ly] = pts[pts.length - 1];
  return `<svg viewBox="0 0 78 24" width="78" height="24" role="img" aria-label="Trend sparkline"><polyline fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}"/><circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="2.7" fill="${color}"/></svg>`;
}

export function renderMacroChart({ labels, series, unit = '%', yMin, yMax, height = 192, zeroLine = false, targetBand = null }) {
  const w = 560, left = 38, right = 86, top = 20, bottom = 24;
  const plotW = w - left - right, plotH = height - top - bottom, span = yMax - yMin || 1;
  const xOf = (i) => left + (i / Math.max(1, labels.length - 1)) * plotW;
  const yOf = (v) => top + (1 - (v - yMin) / span) * plotH;

  const grid = Array.from({ length: 5 }, (_, i) => {
    const val = yMin + (span * i) / 4, y = yOf(val);
    const lbl = unit === 'Mt' ? `${Math.round(val)}` : `${val % 1 === 0 ? val.toFixed(0) : val.toFixed(1)}${unit}`;
    return `<line x1="${left}" y1="${y.toFixed(1)}" x2="${w - right}" y2="${y.toFixed(1)}" stroke="#e9e5dc"/><text x="${left - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10.5" fill="#61727f">${lbl}</text>`;
  }).join('');

  const zeroEl = zeroLine && yMin < 0 && yMax > 0
    ? `<line x1="${left}" y1="${yOf(0).toFixed(1)}" x2="${w - right}" y2="${yOf(0).toFixed(1)}" stroke="#7e8d99" stroke-dasharray="4 3"/>`
    : '';
  const bandEl = targetBand
    ? `<rect x="${left}" y="${yOf(targetBand.high).toFixed(1)}" width="${plotW}" height="${(yOf(targetBand.low) - yOf(targetBand.high)).toFixed(1)}" fill="#e3f3eb"/><line x1="${left}" y1="${yOf(targetBand.high).toFixed(1)}" x2="${w - right}" y2="${yOf(targetBand.high).toFixed(1)}" stroke="#1d7a4f" stroke-dasharray="5 3"/><text x="${w - right - 4}" y="${(yOf(targetBand.high) + 12).toFixed(1)}" text-anchor="end" font-size="10" font-weight="700" fill="#155c3b">${escapeHtml(targetBand.label)}</text>`
    : '';
  const xLabels = labels.map((l, i) => `<text x="${xOf(i).toFixed(1)}" y="${height - 5}" text-anchor="middle" font-size="10.5" fill="#4f606e">${escapeHtml(l)}</text>`).join('');

  const lines = series.map((s) => {
    const pts = s.values.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`);
    const lx = xOf(s.values.length - 1), ly = yOf(s.values[s.values.length - 1]);
    const area = s.area ? `<polygon points="${xOf(0).toFixed(1)},${(top + plotH).toFixed(1)} ${pts.join(' ')} ${lx.toFixed(1)},${(top + plotH).toFixed(1)}" fill="${s.color}" opacity="0.09"/>` : '';
    const dots = s.values.map((v, i) => `<circle cx="${xOf(i).toFixed(1)}" cy="${yOf(v).toFixed(1)}" r="3.3" fill="#fff" stroke="${s.color}" stroke-width="2"/>`).join('');
    const peak = s.peak ? `<text x="${xOf(s.peak.index).toFixed(1)}" y="${(yOf(s.values[s.peak.index]) - 8).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${s.color}">${escapeHtml(s.peak.text)}</text>` : '';
    return `${area}<polyline fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"${s.dashed ? ' stroke-dasharray="5 3"' : ''} points="${pts.join(' ')}"/>${dots}${peak}<text x="${(lx + 7).toFixed(1)}" y="${(ly + 4 + (s.dy || 0)).toFixed(1)}" font-size="11" font-weight="700" fill="${s.color}">${escapeHtml(s.endLabel)}</text>`;
  }).join('');

  return `<svg viewBox="0 0 ${w} ${height}" role="img" aria-label="Macroeconomic time series chart">${bandEl}${grid}${zeroEl}${xLabels}${lines}</svg>`;
}

export function renderTileMap(regions, metric, selectedCodes = []) {
  const tileW = 54, tileH = 48, gap = 6, padX = 4;
  const w = padX * 2 + 8 * tileW + 7 * gap, h = 2 * tileH + gap + 30;
  const vals = regions.map((r) => r[metric.key]);
  const min = Math.min(...vals), max = Math.max(...vals), span = max - min || 1;
  const ramp = RAMPS[metric.palette] || RAMPS.teal;

  const tiles = regions.map((r) => {
    const x = padX + (r.col - 1) * (tileW + gap), y = 3 + (r.row - 1) * (tileH + gap);
    const bin = Math.min(4, Math.max(0, Math.floor(((r[metric.key] - min) / span) * 4.99)));
    const dark = bin >= 3, sel = selectedCodes.includes(r.code);
    return `<g class="map-tile${sel ? ' selected' : ''}" data-region="${r.code}" tabindex="0" role="button" aria-label="${escapeHtml(r.name)} ${escapeHtml(metric.format(r[metric.key]))}"><rect x="${x}" y="${y}" width="${tileW}" height="${tileH}" rx="6" fill="${ramp[bin]}" stroke="${sel ? '#b83227' : '#fff'}" stroke-width="${sel ? '2.5' : '1.2'}"/><text x="${x + 27}" y="${y + 19}" text-anchor="middle" font-size="12.5" font-weight="800" fill="${dark ? '#fff' : '#10232d'}">${escapeHtml(r.code)}</text><text x="${x + 27}" y="${y + 36}" text-anchor="middle" font-size="11" font-weight="700" fill="${dark ? '#e8f4f6' : '#354856'}">${escapeHtml(metric.format(r[metric.key]))}</text></g>`;
  }).join('');

  const ly = h - 14;
  const swatches = ramp.map((c, i) => `<rect x="${padX + 74 + i * 46}" y="${ly - 5}" width="44" height="7" rx="2" fill="${c}"/>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Canada 13-jurisdiction choropleth tile map">${tiles}<text x="${padX}" y="${ly + 2}" font-size="10" font-weight="700" fill="#61727f">Low: ${escapeHtml(metric.format(min))}</text>${swatches}<text x="${w - padX}" y="${ly + 2}" text-anchor="end" font-size="10" font-weight="700" fill="#61727f">High: ${escapeHtml(metric.format(max))}</text></svg>`;
}
