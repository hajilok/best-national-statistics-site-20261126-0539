// Small dependency-free SVG chart builders for Boreal Ledger.
// Every chart is drawn from the data modules, with real axis labels and
// values — no placeholder shapes, no canvas that a screenshot cannot show.

export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// Line chart with a zero line when the series crosses it, value labels on
// the first, last and extreme points, and a light grid. Returns SVG markup.
export function lineChart({ labels, values, unit = '', width = 640, height = 260, color = '#2f6b4f', zeroLine = true }) {
  const padL = 46, padR = 14, padT = 18, padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);
  const span = max - min || 1;
  const x = (i) => padL + (i * innerW) / (labels.length - 1);
  const y = (v) => padT + innerH - ((v - min) / span) * innerH;
  const zeroY = y(0);

  const grid = [];
  const steps = 4;
  for (let s = 0; s <= steps; s += 1) {
    const v = min + (span * s) / steps;
    const gy = y(v);
    grid.push(`<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - padR}" y2="${gy.toFixed(1)}" stroke="#e3dcc4" stroke-width="1"/>`);
    grid.push(`<text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#7d8b83">${formatTick(v)}</text>`);
  }
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${padL},${zeroY.toFixed(1)} ${points} ${x(values.length - 1).toFixed(1)},${zeroY.toFixed(1)}`;
  const dots = values.map((v, i) => {
    const isExtreme = v === Math.max(...values) || v === Math.min(...values);
    const isEnd = i === 0 || i === values.length - 1;
    if (!isExtreme && !isEnd) return '';
    return `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.4" fill="${color}"/>` +
      `<text x="${x(i).toFixed(1)}" y="${(y(v) - 9).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${color}">${formatTick(v)}${unit}</text>`;
  }).join('');
  const yearLabels = labels.map((lab, i) => {
    if (i % 2 !== 0 && i !== labels.length - 1) return '';
    return `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#7d8b83">${escapeHtml(lab)}</text>`;
  }).join('');

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart, ${labels[0]} to ${labels[labels.length - 1]}">
    ${grid.join('')}
    ${zeroLine ? `<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${width - padR}" y2="${zeroY.toFixed(1)}" stroke="#b9ae8d" stroke-width="1.4"/>` : ''}
    <polygon points="${area}" fill="${color}" opacity="0.10"/>
    <polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}${yearLabels}
  </svg>`;
}

// Horizontal bar chart: label on the left, value on the right, bars scaled
// to the largest value. Negative values (rare here) grow left from zero.
export function barChart({ rows, width = 640, barHeight = 24, gap = 8, color = '#4c9a6d', format = (v) => String(v) }) {
  const padL = 150, padR = 16, padB = 6;
  const padT = 6, labelRoom = 118;
  const max = Math.max(...rows.map((r) => Math.abs(r.value)), 1);
  const height = padT + padB + rows.length * (barHeight + gap) - gap;
  const bars = rows.map((row, i) => {
    const top = padT + i * (barHeight + gap);
    // Bars scale to the width left after reserving room for the value label,
    // so the label never runs off the right edge of the chart.
    const w = (Math.abs(row.value) / max) * (width - padL - padR - labelRoom);
    const fill = row.color || color;
    return `<text x="${padL - 10}" y="${top + barHeight / 2 + 4}" text-anchor="end" font-size="12.5" fill="#1d2b24">${escapeHtml(row.label)}</text>` +
      `<rect x="${padL}" y="${top}" width="${Math.max(w, 2).toFixed(1)}" height="${barHeight}" rx="4" fill="${fill}"/>` +
      `<text x="${padL + w + 8}" y="${top + barHeight / 2 + 4}" font-size="12.5" font-weight="700" fill="#1d2b24">${escapeHtml(format(row.value))}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart of ${rows.length} values">
    ${bars}
  </svg>`;
}

// Compact donut for a two- or three-way split. Centre label is the headline.
export function donutChart({ parts, size = 190, centre, colours = ['#2f6b4f', '#d99a2b', '#2a7f8e', '#b4552d'] }) {
  const r = 78, cx = size / 2, cy = size / 2;
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  let angle = -90;
  const arcs = parts.map((part, i) => {
    const sweep = (part.value / total) * 360;
    const a0 = (angle * Math.PI) / 180;
    const a1 = ((angle + sweep) * Math.PI) / 180;
    angle += sweep;
    const large = sweep > 180 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const colour = part.color || colours[i % colours.length];
    if (sweep >= 359.9) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${colour}" stroke-width="26"/>`;
    return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${colour}" stroke-width="26"/>`;
  }).join('');
  const legend = parts.map((part, i) => {
    const colour = part.color || colours[i % colours.length];
    const pct = ((100 * part.value) / total).toFixed(1);
    return `<span style="display:inline-flex;align-items:center;gap:6px;margin-right:14px;font-size:13px;"><span style="width:11px;height:11px;border-radius:3px;background:${colour};display:inline-block;"></span>${escapeHtml(part.label)} ${pct}%</span>`;
  }).join('');
  return `<div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap;">
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Share chart">
      ${arcs}
      <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="19" font-weight="700" fill="#14352a" font-family="Georgia, serif">${escapeHtml(centre)}</text>
      <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11.5" fill="#7d8b83">of the total</text>
    </svg>
    <div>${legend}</div>
  </div>`;
}

// Compact sparkline: the decade's shape in one glance, no axes, with
// endpoint dots and values. Used under the overview stat cards.
export function sparkline({ values, width = 220, height = 40, color = '#2f6b4f' }) {
  const padX = 3, padT = 8, padB = 4;
  const innerW = width - padX * 2;
  const innerH = height - padT - padB;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const x = (i) => padX + (i * innerW) / (values.length - 1);
  const y = (v) => padT + innerH - ((v - min) / span) * innerH;
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const first = values[0], last = values[values.length - 1];
  // Value labels sit on the empty side of the line so they never clip:
  // below the dot when the endpoint is high, above it when low.
  const labelY = (v) => (y(v) < height / 2 ? y(v) + 14 : y(v) - 5);
  return `<svg class="spark" viewBox="0 0 ${width} ${height}" role="img" aria-label="Trend, ${formatTick(first)} to ${formatTick(last)}">
    <polyline points="${points}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${x(0).toFixed(1)}" cy="${y(first).toFixed(1)}" r="2.6" fill="${color}"/>
    <circle cx="${x(values.length - 1).toFixed(1)}" cy="${y(last).toFixed(1)}" r="2.6" fill="${color}"/>
    <text x="${x(0).toFixed(1)}" y="${labelY(first).toFixed(1)}" font-size="9.5" fill="#7d8b83">${formatTick(first)}</text>
    <text x="${x(values.length - 1).toFixed(1)}" y="${labelY(last).toFixed(1)}" text-anchor="end" font-size="9.5" font-weight="700" fill="${color}">${formatTick(last)}</text>
  </svg>`;
}

// Axis tick formatter: one decimal, no trailing ".0" on whole numbers.
export function formatTick(v) {
  const rounded = Math.round(v * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}
