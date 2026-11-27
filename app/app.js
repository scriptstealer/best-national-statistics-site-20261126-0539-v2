// app.js — Indonesia in Motion: a statistics site about change, 2020–2024.
// The figures live in data.js. This file loads that module by name first
// (dynamic import); if it is missing or broken, the site falls back to the
// small built-in set in fallback.js and shows a notice instead of crashing.
// Nothing here fetches from the network. All change figures are computed
// live from the stored values, so the ranking, the explorer and the table
// can never disagree with each other.

import { FALLBACK } from './fallback.js';

const state = {
  data: null,
  dataNotice: '',
  explorer: { indicator: 'exports', from: 2020, to: 2024 },
  moversMode: 'pct',
  compare: { a: 'exports', b: 'gdp' },
  table: { sortKey: 'pct', sortDir: 'desc', query: '' },
};

async function loadData() {
  try {
    const mod = await import('./data.js');
    if (!mod || !Array.isArray(mod.INDICATORS) || mod.INDICATORS.length === 0) {
      throw new Error('data module empty');
    }
    state.data = {
      indicators: mod.INDICATORS,
      years: mod.YEARS,
      acts: mod.ACTS || [],
      sourcesNote: mod.SOURCES_NOTE,
    };
    state.dataNotice = '';
  } catch (err) {
    // Named resource first, built-in fallback second: never an empty page.
    state.data = FALLBACK;
    state.dataNotice =
      'Showing the built-in figures set because the full data file could not be loaded.';
  }
}

const byId = (id) => (state.data.indicators || []).find((d) => d.id === id);
const years = () => state.data.years || [2020, 2021, 2022, 2023, 2024];

function fmt(ind, v) {
  if (v === null || v === undefined || Number.isNaN(v)) return '—';
  if (ind.format === 'int') return Math.round(v).toLocaleString('en-US');
  if (ind.format === 'one') return v.toFixed(1);
  return v.toFixed(2);
}

function signed(v, digits = 1) {
  const s = v >= 0 ? '+' : '−';
  return s + Math.abs(v).toFixed(digits).replace('-', '');
}

// Change between two years. `pct` is null when the start value is not
// positive (a % change off a negative base, e.g. 2020 GDP growth, is not
// a meaningful number, so we refuse to print one).
function change(ind, a, b) {
  const va = ind.values[a];
  const vb = ind.values[b];
  if (va === undefined || vb === undefined) return null;
  const abs = vb - va;
  const pct = va > 0 ? (abs / va) * 100 : null;
  return { va, vb, abs, pct };
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function yearOptions(selected) {
  return years().map((y) => `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('');
}

function indicatorOptions(selected) {
  return state.data.indicators
    .map((d) => `<option value="${esc(d.id)}"${d.id === selected ? ' selected' : ''}>${esc(d.name)}</option>`)
    .join('');
}

// ---------- canvas charts (the site's own drawing code) ----------
function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 960;
  const h = Math.round((w * 340) / 960);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function drawLineChart(canvas, points, opts) {
  // points: [{year, value, label}] — one series, raw values.
  if (!canvas) return;
  const { ctx, w, h } = setupCanvas(canvas);
  const padL = 64, padR = 16, padT = 18, padB = 30;
  const vals = points.map((p) => p.value);
  let min = Math.min(...vals), max = Math.max(...vals);
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  min -= span * 0.08; max += span * 0.08;
  const x = (i) => padL + (i * (w - padL - padR)) / (points.length - 1);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (h - padT - padB);
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = '#d8cdb4'; ctx.fillStyle = '#43536a';
  ctx.font = '12px sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  for (let g = 0; g <= 4; g++) {
    const gv = min + ((max - min) * g) / 4;
    ctx.beginPath(); ctx.moveTo(padL, y(gv)); ctx.lineTo(w - padR, y(gv)); ctx.stroke();
    ctx.fillText(gv.toLocaleString('en-US', { maximumFractionDigits: 1 }), padL - 8, y(gv));
  }
  ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  points.forEach((p, i) => ctx.fillText(String(p.year), x(i), h - padB + 8));
  // Line + area.
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(x(i), y(p.value)) : ctx.lineTo(x(i), y(p.value))));
  ctx.strokeStyle = opts.color || '#c2410c'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.lineTo(x(points.length - 1), h - padB); ctx.lineTo(x(0), h - padB); ctx.closePath();
  ctx.fillStyle = (opts.color || '#c2410c') + '22'; ctx.fill();
  // Dots; the from/to years get big markers with value labels.
  points.forEach((p, i) => {
    const hot = opts.hot && opts.hot.includes(p.year);
    ctx.beginPath(); ctx.arc(x(i), y(p.value), hot ? 6 : 3.5, 0, Math.PI * 2);
    ctx.fillStyle = hot ? '#16222e' : (opts.color || '#c2410c'); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x(i), y(p.value), hot ? 2.5 : 0, 0, Math.PI * 2); ctx.fill();
    if (hot) {
      ctx.fillStyle = '#16222e'; ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = i === 0 ? 'left' : 'right'; ctx.textBaseline = 'bottom';
      ctx.fillText(p.label, x(i) + (i === 0 ? 8 : -8), y(p.value) - 8);
      ctx.font = '12px sans-serif';
    }
  });
}

function drawIndexedChart(canvas, a, b) {
  // Both series indexed to 2020 = 100, so different scales share one chart.
  // If either series starts at or below zero, fall back to min–max scaling
  // per series and say so in the caption.
  if (!canvas) return;
  const { ctx, w, h } = setupCanvas(canvas);
  const padL = 54, padR = 16, padT = 18, padB = 30;
  const ys = years();
  const indexed = a.values[2020] > 0 && b.values[2020] > 0;
  const scale = (ind) => ys.map((y) => {
    if (indexed) return (ind.values[y] / ind.values[2020]) * 100;
    const vals = ys.map((yy) => ind.values[yy]);
    const lo = Math.min(...vals), hi = Math.max(...vals);
    return hi === lo ? 50 : ((ind.values[y] - lo) / (hi - lo)) * 100;
  });
  const sa = scale(a), sb = scale(b);
  const all = [...sa, ...sb];
  let min = Math.min(...all), max = Math.max(...all);
  if (min === max) { min -= 1; max += 1; }
  const span = max - min; min -= span * 0.1; max += span * 0.1;
  const x = (i) => padL + (i * (w - padL - padR)) / (ys.length - 1);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (h - padT - padB);
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = '#d8cdb4'; ctx.fillStyle = '#43536a';
  ctx.font = '12px sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  for (let g = 0; g <= 4; g++) {
    const gv = min + ((max - min) * g) / 4;
    ctx.beginPath(); ctx.moveTo(padL, y(gv)); ctx.lineTo(w - padR, y(gv)); ctx.stroke();
    ctx.fillText(indexed ? gv.toFixed(0) : gv.toFixed(0), padL - 8, y(gv));
  }
  ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  ys.forEach((yy, i) => ctx.fillText(String(yy), x(i), h - padB + 8));
  const line = (series, color) => {
    ctx.beginPath();
    series.forEach((v, i) => (i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v))));
    ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.stroke();
    series.forEach((v, i) => { ctx.beginPath(); ctx.arc(x(i), y(v), 4, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill(); });
  };
  line(sa, '#c2410c');
  line(sb, '#0f766e');
  // Legend.
  ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.fillStyle = '#c2410c'; ctx.fillText('● ' + a.name, padL, 6);
  const aw = ctx.measureText('● ' + a.name).width;
  ctx.fillStyle = '#0f766e'; ctx.fillText('● ' + b.name, padL + aw + 24, 6);
  return indexed;
}

// ---------- sections ----------
function renderHero() {
  const el = document.getElementById('hero-stats');
  if (!el) return;
  const rows = state.data.indicators
    .map((d) => ({ d, c: change(d, 2020, 2024) }))
    .filter((r) => r.c && r.c.pct !== null)
    .sort((x, y) => Math.abs(y.c.pct) - Math.abs(x.c.pct));
  const picks = [rows[0], rows[1], rows.find((r) => r.c.pct < 0)];
  el.innerHTML = picks.filter(Boolean).map(({ d, c }) => {
    const good = c.pct > 0 ? !d.lowerIsBetter : !!d.lowerIsBetter;
    const dir = c.pct > 0 ? 'rose' : 'fell';
    return `<div class="hero-card"><p class="label">${esc(d.name)} ${dir} 2020 → 2024</p>` +
      `<p class="big ${good ? 'up' : 'down'}">${signed(c.pct)}% <small>${dir === 'rose' ? '▲' : '▼'}</small></p>` +
      `<p class="label">${esc(fmt(d, c.va))} → ${esc(fmt(d, c.vb))} ${esc(d.unit)}</p></div>`;
  }).join('');
}

function renderExplorer() {
  const ind = byId(state.explorer.indicator) || state.data.indicators[0];
  state.explorer.indicator = ind.id;
  const from = state.explorer.from, to = state.explorer.to;
  const c = change(ind, from, to);
  const box = document.getElementById('explorer-result');
  const pts = years().map((y) => ({ year: y, value: ind.values[y], label: fmt(ind, ind.values[y]) }));
  if (!c) { box.innerHTML = '<p>No data for that window.</p>'; return; }
  const dirWord = c.abs > 0 ? 'rose' : c.abs < 0 ? 'fell' : 'did not move';
  const good = c.abs > 0 ? !ind.lowerIsBetter : c.abs < 0 ? !!ind.lowerIsBetter : true;
  const perYear = to > from ? c.abs / (to - from) : c.abs;
  // Rank this indicator's % change in this window against all others.
  const ranked = state.data.indicators
    .map((d) => ({ d, cc: change(d, from, to) }))
    .filter((r) => r.cc && r.cc.pct !== null)
    .sort((x, y) => Math.abs(y.cc.pct) - Math.abs(x.cc.pct));
  const rank = ranked.findIndex((r) => r.d.id === ind.id) + 1;
  const verdict = c.pct === null
    ? `${ind.name} ${dirWord} from ${fmt(ind, c.va)} to ${fmt(ind, c.vb)} ${ind.unit} between ${from} and ${to} — a swing off a negative base, so no % change is printed.`
    : `${ind.name} ${dirWord} from ${fmt(ind, c.va)} to ${fmt(ind, c.vb)} ${ind.unit} between ${from} and ${to} — that is ${signed(c.pct)}%, the ${rank === 1 ? 'biggest' : '#' + rank + ' biggest'} mover of the ${ranked.length} indicators in this window.`;
  box.innerHTML =
    `<div class="delta-grid">
       <div class="delta-card"><p>${from}</p><p class="num">${esc(fmt(ind, c.va))} <small>${esc(ind.unit)}</small></p></div>
       <div class="delta-card"><p>${to}</p><p class="num">${esc(fmt(ind, c.vb))} <small>${esc(ind.unit)}</small></p></div>
       <div class="delta-card highlight"><p>Change</p><p class="num">${c.abs >= 0 ? '+' : '−'}${esc(fmt(ind, Math.abs(c.abs)))} <small>${esc(ind.unit)}</small></p></div>
       <div class="delta-card highlight"><p>% change</p><p class="num ${good ? 'up' : 'down'}">${c.pct === null ? '—' : signed(c.pct) + '%'}</p></div>
       <div class="delta-card"><p>Average per year</p><p class="num">${c.abs >= 0 ? '+' : '−'}${esc(fmt(ind, Math.abs(perYear)))} <small>${esc(ind.unit)} / yr</small></p></div>
     </div>
     <p class="verdict">${esc(verdict)}</p>
     <p class="blurb">${esc(ind.blurb)}</p>`;
  const src = document.getElementById('explorer-source');
  if (src) src.textContent = 'Source: ' + ind.source + '.';
  drawLineChart(document.getElementById('explorer-chart'), pts, { color: '#c2410c', hot: [from, to] });
}

function renderMovers() {
  const list = document.getElementById('movers-list');
  if (!list) return;
  const mode = state.moversMode;
  const rows = state.data.indicators
    .map((d) => ({ d, c: change(d, 2020, 2024) }))
    .filter((r) => r.c && (mode === 'abs' || r.c.pct !== null));
  rows.sort((x, y) => mode === 'pct'
    ? Math.abs(y.c.pct) - Math.abs(x.c.pct)
    : Math.abs(y.c.abs) - Math.abs(x.c.abs));
  const max = Math.max(...rows.map((r) => mode === 'pct' ? Math.abs(r.c.pct) : Math.abs(r.c.abs)), 1);
  list.innerHTML = rows.map(({ d, c }) => {
    const v = mode === 'pct' ? c.pct : c.abs;
    const shown = mode === 'pct' ? signed(v) + '%' : (v >= 0 ? '+' : '−') + fmt(d, Math.abs(v));
    const good = v > 0 ? !d.lowerIsBetter : !!d.lowerIsBetter;
    return `<li data-indicator="${esc(d.id)}" class="${v < 0 ? 'fell' : ''}">
      <span class="m-name">${esc(d.name)}<span class="m-unit">${esc(fmt(d, c.va))} → ${esc(fmt(d, c.vb))} ${esc(d.unit)}</span></span>
      <span class="m-bar"><i style="width:${Math.round((Math.abs(v) / max) * 100)}%"></i></span>
      <span class="m-pct ${good ? 'up' : 'down'}">${shown}</span>
    </li>`;
  }).join('');
  document.querySelectorAll('[data-movers-mode]').forEach((b) => {
    b.classList.toggle('active', b.dataset.moversMode === mode);
  });
}

function renderActs() {
  const wrap = document.getElementById('acts');
  if (!wrap) return;
  const acts = state.data.acts || [];
  if (acts.length === 0) { wrap.innerHTML = '<p>The story chapters are unavailable in the built-in figures set.</p>'; return; }
  wrap.innerHTML = acts.map((act) => {
    const items = act.picks.map((id) => byId(id)).filter(Boolean).map((d) => {
      const c = change(d, 2020, act.year);
      const line = act.year === 2020
        ? `${act.year}: <b>${esc(fmt(d, c.vb))} ${esc(d.unit)}</b> — the low point of the five years`
        : `2020 → ${act.year}: <b>${c.pct === null ? (c.abs >= 0 ? '+' : '−') + esc(fmt(d, Math.abs(c.abs))) : signed(c.pct) + '%'}</b> (${esc(fmt(d, c.va))} → ${esc(fmt(d, c.vb))} ${esc(d.unit)})`;
      return `<li><b>${esc(d.name)}</b><span class="vals">${line}</span></li>`;
    }).join('');
    return `<article class="act"><h3><span>${esc(act.numeral)}</span> · ${act.year} — ${esc(act.title)}</h3><p>${esc(act.text)}</p><ul>${items}</ul></article>`;
  }).join('');
}

function renderCompare() {
  const a = byId(state.compare.a) || state.data.indicators[0];
  const b = byId(state.compare.b) || state.data.indicators[1];
  state.compare.a = a.id; state.compare.b = b.id;
  const indexed = drawIndexedChart(document.getElementById('compare-chart'), a, b);
  const tbl = document.getElementById('compare-table');
  if (tbl) {
    const head = `<tr><th>Year</th><th class="num">${esc(a.name)} (${esc(a.unit)})</th><th class="num">${esc(b.name)} (${esc(b.unit)})</th></tr>`;
    const body = years().map((y) => `<tr><td>${y}</td><td class="num">${esc(fmt(a, a.values[y]))}</td><td class="num">${esc(fmt(b, b.values[y]))}</td></tr>`).join('');
    tbl.innerHTML = `<div class="table-wrap"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>` +
      `<p class="chart-note">${indexed ? 'Both series indexed to 2020 = 100.' : 'One series starts at or below zero, so each line is scaled to its own range instead of 2020 = 100.'} Sources: ${esc(a.source)}; ${esc(b.source)}</p>`;
  }
}

function renderTable() {
  const body = document.getElementById('full-table-body');
  if (!body) return;
  const q = state.table.query.trim().toLowerCase();
  let rows = state.data.indicators
    .map((d) => ({ d, c: change(d, 2020, 2024) }))
    .filter((r) => r.c && (!q || r.d.name.toLowerCase().includes(q) || r.d.unit.toLowerCase().includes(q)));
  const key = state.table.sortKey, dir = state.table.sortDir === 'asc' ? 1 : -1;
  const val = (r) => key === 'name' ? r.d.name : key === 'v2020' ? r.c.va : key === 'v2024' ? r.c.vb : key === 'change' ? r.c.abs : (r.c.pct === null ? -Infinity : r.c.pct);
  rows.sort((x, y) => {
    const vx = val(x), vy = val(y);
    return (typeof vx === 'string' ? vx.localeCompare(vy) : vx - vy) * dir;
  });
  body.innerHTML = rows.length === 0
    ? '<tr><td colspan="5">No indicator matches that search.</td></tr>'
    : rows.map(({ d, c }) => {
      const good = c.pct !== null && (c.pct > 0 ? !d.lowerIsBetter : !!d.lowerIsBetter);
      return `<tr><td>${esc(d.name)}<span class="unit">${esc(d.unit)}</span></td>` +
        `<td class="num">${esc(fmt(d, c.va))}</td><td class="num">${esc(fmt(d, c.vb))}</td>` +
        `<td class="num">${c.abs >= 0 ? '+' : '−'}${esc(fmt(d, Math.abs(c.abs)))}</td>` +
        `<td class="num ${c.pct === null ? '' : good ? 'up' : 'down'}">${c.pct === null ? '—' : signed(c.pct) + '%'}</td></tr>`;
    }).join('');
}

function renderAll() {
  const main = document.getElementById('main');
  if (state.dataNotice && main && !document.querySelector('.notice')) {
    const n = document.createElement('p');
    n.className = 'notice'; n.setAttribute('role', 'status');
    n.textContent = state.dataNotice;
    main.prepend(n);
  }
  const src = document.getElementById('sources-note');
  if (src) src.textContent = state.data.sourcesNote || '';
  renderHero();
  renderExplorer();
  renderMovers();
  renderActs();
  renderCompare();
  renderTable();
}

function fillSelects() {
  const ei = document.getElementById('explorer-indicator');
  if (ei) ei.innerHTML = indicatorOptions(state.explorer.indicator);
  const fy = document.getElementById('from-year');
  if (fy) fy.innerHTML = yearOptions(state.explorer.from);
  const ty = document.getElementById('to-year');
  if (ty) ty.innerHTML = yearOptions(state.explorer.to);
  const ca = document.getElementById('compare-a');
  if (ca) ca.innerHTML = indicatorOptions(state.compare.a);
  const cb = document.getElementById('compare-b');
  if (cb) cb.innerHTML = indicatorOptions(state.compare.b);
}

function bindControls() {
  document.addEventListener('change', (ev) => {
    const t = ev.target;
    if (t.id === 'explorer-indicator') { state.explorer.indicator = t.value; renderExplorer(); }
    if (t.id === 'from-year') {
      state.explorer.from = Number(t.value);
      if (state.explorer.to <= state.explorer.from) state.explorer.to = Math.min(2024, state.explorer.from + 1);
      fillSelects(); renderExplorer();
    }
    if (t.id === 'to-year') {
      state.explorer.to = Number(t.value);
      if (state.explorer.from >= state.explorer.to) state.explorer.from = Math.max(2020, state.explorer.to - 1);
      fillSelects(); renderExplorer();
    }
    if (t.id === 'compare-a') { state.compare.a = t.value; renderCompare(); }
    if (t.id === 'compare-b') { state.compare.b = t.value; renderCompare(); }
  });
  document.addEventListener('input', (ev) => {
    if (ev.target.id === 'table-search') { state.table.query = ev.target.value; renderTable(); }
  });
  document.addEventListener('click', (ev) => {
    const modeBtn = ev.target.closest('[data-movers-mode]');
    if (modeBtn) { state.moversMode = modeBtn.dataset.moversMode; renderMovers(); return; }
    const row = ev.target.closest('.movers-list li[data-indicator]');
    if (row) {
      state.explorer.indicator = row.dataset.indicator;
      state.explorer.from = 2020; state.explorer.to = 2024;
      fillSelects(); renderExplorer();
      document.getElementById('explorer').scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const th = ev.target.closest('th[data-sort]');
    if (th) {
      const key = th.dataset.sort;
      if (state.table.sortKey === key) state.table.sortDir = state.table.sortDir === 'asc' ? 'desc' : 'asc';
      else { state.table.sortKey = key; state.table.sortDir = key === 'name' ? 'asc' : 'desc'; }
      renderTable();
    }
  });
  let timer = null;
  window.addEventListener('resize', () => {
    clearTimeout(timer);
    timer = setTimeout(() => { renderExplorer(); renderCompare(); }, 150);
  });
}

async function boot() {
  await loadData();
  // Keep the default compare pair valid even in the fallback set.
  if (!byId(state.compare.b)) state.compare.b = state.data.indicators[1] ? state.data.indicators[1].id : state.data.indicators[0].id;
  fillSelects();
  bindControls();
  renderAll();
}

boot();
