// Detail SVG charts loaded lazily for secondary views: horizontal bars, stepped rate chart, age pyramid, donut mix.

import { escapeHtml } from './charts.js';

export function renderHorizontalBars({ items, maxVal, width = 460, labelWidth = 160, barHeight = 17, gap = 5, colorFn, valueFormat }) {
  const padRight = 84;
  const barArea = width - labelWidth - padRight;
  const max = maxVal || Math.max(...items.map((d) => Math.abs(d.value)), 1);
  const h = items.length * (barHeight + gap) + 4;

  const rows = items
    .map((item, idx) => {
      const y = idx * (barHeight + gap) + 2;
      const bw = Math.max(3, (Math.abs(item.value) / max) * barArea);
      const fill = colorFn ? colorFn(item, idx) : '#0E6F7A';
      const label = valueFormat ? valueFormat(item) : `${item.value}`;
      return `<g>
        <text x="${labelWidth - 8}" y="${y + barHeight * 0.72}" text-anchor="end" font-size="11" font-weight="${item.highlight ? '700' : '500'}" fill="${item.highlight ? '#10232d' : '#344754'}">${escapeHtml(item.label)}</text>
        <rect x="${labelWidth}" y="${y + 2}" width="${barArea}" height="${barHeight - 4}" rx="3" fill="#f0ede5"/>
        <rect x="${labelWidth}" y="${y + 2}" width="${bw.toFixed(1)}" height="${barHeight - 4}" rx="3" fill="${fill}"/>
        <text x="${(labelWidth + bw + 6).toFixed(1)}" y="${y + barHeight * 0.72}" font-size="11" font-weight="700" fill="#10232d">${escapeHtml(label)}</text>
      </g>`;
    })
    .join('');

  return `<svg viewBox="0 0 ${width} ${h}" role="img" aria-label="Horizontal comparison bar chart">${rows}</svg>`;
}

export function renderSteppedRateChart(points, height = 162) {
  const w = 492;
  const pad = { top: 20, right: 98, bottom: 24, left: 36 };
  const plotW = w - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const yMax = 6;
  const xOf = (i) => pad.left + (i / Math.max(1, points.length - 1)) * plotW;
  const yOf = (v) => pad.top + (1 - v / yMax) * plotH;

  const grid = [0, 1.5, 3, 4.5, 6]
    .map((v) => {
      const y = yOf(v);
      return `<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${w - pad.right}" y2="${y.toFixed(1)}" stroke="#e9e5dc"/>
        <text x="${pad.left - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#61727f">${v % 1 === 0 ? v : v.toFixed(1)}%</text>`;
    })
    .join('');

  let stepPath = `M ${xOf(0).toFixed(1)} ${yOf(points[0].rate).toFixed(1)}`;
  for (let i = 1; i < points.length; i++) {
    stepPath += ` H ${xOf(i).toFixed(1)} V ${yOf(points[i].rate).toFixed(1)}`;
  }
  const areaPath = `${stepPath} V ${(pad.top + plotH).toFixed(1)} H ${xOf(0).toFixed(1)} Z`;

  const xTickIndices = new Set([0, 2, 4, 6, points.length - 1]);
  const xLabels = points
    .map((p, i) => (xTickIndices.has(i) ? `<text x="${xOf(i).toFixed(1)}" y="${height - 5}" text-anchor="middle" font-size="10" fill="#4f606e">${escapeHtml(p.label)}</text>` : ''))
    .join('');

  const dots = points
    .map((p, i) => `<circle cx="${xOf(i).toFixed(1)}" cy="${yOf(p.rate).toFixed(1)}" r="2.8" fill="#fff" stroke="#0E6F7A" stroke-width="1.8"/>`)
    .join('');

  const peakIdx = points.findIndex((p) => p.rate === 5.0);
  const last = points[points.length - 1];
  const lx = xOf(points.length - 1);
  const ly = yOf(last.rate);

  return `<svg viewBox="0 0 ${w} ${height}" role="img" aria-label="Bank of Canada stepped policy rate chart">
    ${grid}${xLabels}
    <path d="${areaPath}" fill="#0E6F7A" opacity="0.11"/>
    <path d="${stepPath}" fill="none" stroke="#0E6F7A" stroke-width="2.4" stroke-linejoin="round"/>
    ${dots}
    ${peakIdx >= 0 ? `<text x="${xOf(peakIdx).toFixed(1)}" y="${(yOf(5.0) - 8).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0E6F7A">Peak 5.00%</text>` : ''}
    <text x="${(lx + 7).toFixed(1)}" y="${(ly + 4).toFixed(1)}" font-size="10.5" font-weight="700" fill="#B83227">Oct 26: 2.50%</text>
  </svg>`;
}

export function renderPopulationPyramid(cohorts, yearKey = 'total2025') {
  const w = 440;
  const rowH = 19;
  const gap = 5;
  const topPad = 22;
  const h = topPad + cohorts.length * (rowH + gap) + 6;
  const midX = w / 2;
  const centerGap = 48;
  const sidePad = 56;
  const halfMax = (w - centerGap - sidePad * 2) / 2;
  const maxSide = Math.max(...cohorts.map((c) => Math.max((c[yearKey] * c.menPct) / 100, (c[yearKey] * c.womenPct) / 100)));

  const header = `<text x="${midX - centerGap / 2 - 5}" y="13" text-anchor="end" font-size="11" font-weight="700" fill="#1A3B58">&larr; Men+</text>
    <text x="${midX}" y="13" text-anchor="middle" font-size="10.5" font-weight="700" fill="#61727f">AGE</text>
    <text x="${midX + centerGap / 2 + 5}" y="13" text-anchor="start" font-size="11" font-weight="700" fill="#0E6F7A">Women+ &rarr;</text>`;

  const rows = cohorts
    .map((c, idx) => {
      const y = topPad + idx * (rowH + gap);
      const men = (c[yearKey] * c.menPct) / 100;
      const women = (c[yearKey] * c.womenPct) / 100;
      const mw = (men / maxSide) * halfMax;
      const ww = (women / maxSide) * halfMax;
      return `<g>
        <rect x="${(midX - centerGap / 2 - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="${rowH - 3}" rx="2.5" fill="#1A3B58"/>
        <text x="${(midX - centerGap / 2 - mw - 5).toFixed(1)}" y="${y + 12}" text-anchor="end" font-size="10" fill="#3c4f5c">${(men / 1e6).toFixed(2)}M</text>
        <text x="${midX}" y="${y + 12}" text-anchor="middle" font-size="11" font-weight="700" fill="#10232d">${escapeHtml(c.group)}</text>
        <rect x="${(midX + centerGap / 2).toFixed(1)}" y="${y}" width="${ww.toFixed(1)}" height="${rowH - 3}" rx="2.5" fill="#0E6F7A"/>
        <text x="${(midX + centerGap / 2 + ww + 5).toFixed(1)}" y="${y + 12}" text-anchor="start" font-size="10" fill="#3c4f5c">${(women / 1e6).toFixed(2)}M</text>
      </g>`;
    })
    .join('');

  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Canada population age pyramid">${header}${rows}</svg>`;
}

export function renderDonutMix(segments, totalLabel = '625.2 TWh') {
  const size = 180;
  const cx = size / 2;
  const cy = size / 2;
  const r = 64;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  const arcs = segments
    .map((seg) => {
      const len = (seg.share / 100) * circ;
      const arc = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="22" stroke-dasharray="${Math.max(1, len - 1.5).toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
      offset += len;
      return arc;
    })
    .join('');

  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Electricity generation share donut">
    ${arcs}
    <text x="${cx}" y="${cy - 3}" text-anchor="middle" font-size="15" font-weight="800" fill="#10232d">${escapeHtml(totalLabel)}</text>
    <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="10.5" fill="#61727f">2025 Total</text>
  </svg>`;
}
