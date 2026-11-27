// Lazy-loaded stylesheet module for secondary views (calculators, regional comparator, data tables, catalog).

const DETAIL_CSS = `
.grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-bottom: 10px; }
.grid-atlas { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 10px; margin-bottom: 10px; }
.btn-sm { padding: 3px 7px; font-size: 11px; }
.calc-inputs { display: grid; grid-template-columns: .9fr 1.05fr 1.05fr; gap: 7px; margin-bottom: 7px; }
.field label { display: block; font-size: 10px; font-weight: 700; text-transform: uppercase; color: var(--muted); margin-bottom: 3px; }
.field input, .field select { width: 100%; padding: 5px 8px; border: 1px solid var(--rule-strong); border-radius: 5px; background: var(--bg); color: var(--ink); font: 600 12.5px var(--sans); }
.calc-banner { background: #edf5f6; border: 1px solid #c3dce0; border-left: 3.5px solid var(--teal); border-radius: 6px; padding: 7px 10px; margin-bottom: 7px; }
.calc-big { font: 700 18.5px/1.15 var(--sans); }
.calc-note { font-size: 11px; color: var(--ink-2); margin-top: 2px; }
.slider-grid { display: grid; gap: 4px; }
.slider-item { display: grid; grid-template-columns: 122px 1fr 42px 44px; align-items: center; gap: 7px; font-size: 11px; }
.slider-item input[type="range"] { width: 100%; margin: 0; accent-color: var(--teal); height: 14px; }
.metric-tabs { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 9px; }
.metric-tab { border: 1px solid var(--rule); background: var(--surface); color: var(--ink-2); border-radius: 6px; padding: 5px 9px; font: 600 11.5px var(--sans); cursor: pointer; }
.metric-tab[aria-pressed="true"] { background: var(--rail); color: #fff; border-color: var(--rail); }
.compare-head { display: grid; grid-template-columns: 1fr auto 1fr; gap: 6px; align-items: center; margin-bottom: 8px; }
.compare-bars { display: grid; gap: 7px; }
.cbar-item { border-bottom: 1px solid #f0ede5; padding-bottom: 6px; }
.cbar-item:last-child { border-bottom: 0; padding-bottom: 0; }
.cbar-meta { display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 3px; }
.cbar-vals { display: flex; justify-content: space-between; font-size: 11.5px; font-weight: 700; margin-bottom: 3px; }
.cbar-tracks { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.cbar-track { height: 6px; background: var(--tint); border-radius: 3px; overflow: hidden; }
.cbar-fill { height: 100%; border-radius: 3px; }
.code-chip { font: 600 10.5px var(--mono); background: var(--tint); border: 1px solid var(--rule); padding: 1px 5px; border-radius: 4px; color: var(--ink-2); white-space: nowrap; }
.table-wrap { width: 100%; max-width: 100%; overflow-x: auto; }
.data-table { width: 100%; border-collapse: collapse; font-size: 12px; }
.data-table th { text-align: left; padding: 6px 7px; font-size: 10.5px; font-weight: 700; text-transform: uppercase; color: var(--ink-2); background: var(--tint); border-bottom: 1.5px solid var(--rule-strong); white-space: nowrap; }
.data-table th.sortable { cursor: pointer; user-select: none; }
.data-table th.num, .data-table td.num { text-align: right; }
.data-table td { padding: 5.5px 7px; border-bottom: 1px solid #efece4; }
.data-table tbody tr:hover { background: #faf8f3; }
.data-table tbody tr.row-pinned { background: #edf5f6; font-weight: 700; }
.filter-bar { display: flex; flex-wrap: wrap; gap: 7px; align-items: center; margin-bottom: 8px; }
.filter-bar input { flex: 1 1 200px; padding: 6px 9px; border: 1px solid var(--rule-strong); border-radius: 6px; background: var(--bg); font: 12.5px var(--sans); }
@media (max-width: 820px) { .grid-2, .grid-atlas, .calc-inputs { grid-template-columns: 1fr; } .slider-item { grid-template-columns: 100px 1fr 38px 40px; gap: 5px; } .panel, .filter-bar, .table-wrap { max-width: 100%; min-width: 0; } }
`;

let mounted = false;

export function ensureDetailStyles() {
  if (mounted) return;
  mounted = true;
  const styleEl = document.createElement('style');
  styleEl.textContent = DETAIL_CSS;
  document.head.appendChild(styleEl);
}
