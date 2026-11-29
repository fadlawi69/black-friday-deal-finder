// Page wiring: builds the filter state from the controls, keeps it in the URL so any view can be shared,
// and re-renders the grid whenever the state changes.

import { DEALS } from './deals.js';
import { pctOff } from './format.js';
import { dealScore } from './score.js';
import { filterDeals, sortDeals } from './finder.js';
import { cardHtml, statsHtml } from './render.js';

const pctOf = (deal) => pctOff(deal);
const scoreOf = (deal) => dealScore(deal, pctOff(deal));

const params = new URLSearchParams(location.search);
const state = {
  q: params.get('q') ?? '',
  category: params.get('cat') ?? 'all',
  store: params.get('store') ?? 'all',
  verdict: params.get('verdict') ?? 'all',
  minDiscount: Number(params.get('min') ?? 0) || 0,
  sort: params.get('sort') ?? 'score',
};

const els = {
  q: document.getElementById('q'),
  category: document.getElementById('category'),
  store: document.getElementById('store'),
  verdict: document.getElementById('verdict'),
  minDiscount: document.getElementById('min-discount'),
  sort: document.getElementById('sort'),
  grid: document.getElementById('grid'),
  count: document.getElementById('count'),
  stats: document.getElementById('stats'),
  empty: document.getElementById('empty'),
};

function fillSelect(select, values, allLabel) {
  select.innerHTML = `<option value="all">${allLabel}</option>` +
    values.map((v) => `<option value="${v}">${v}</option>`).join('');
}

fillSelect(els.category, [...new Set(DEALS.map((d) => d.category))].sort(), 'All categories');
fillSelect(els.store, [...new Set(DEALS.map((d) => d.store))].sort(), 'All stores');

els.q.value = state.q;
els.category.value = state.category;
els.store.value = state.store;
els.verdict.value = state.verdict;
els.minDiscount.value = String(state.minDiscount);
els.sort.value = state.sort;
els.stats.innerHTML = statsHtml(DEALS);

function syncUrl() {
  const p = new URLSearchParams();
  if (state.q) p.set('q', state.q);
  if (state.category !== 'all') p.set('cat', state.category);
  if (state.store !== 'all') p.set('store', state.store);
  if (state.verdict !== 'all') p.set('verdict', state.verdict);
  if (state.minDiscount > 0) p.set('min', String(state.minDiscount));
  if (state.sort !== 'score') p.set('sort', state.sort);
  history.replaceState(null, '', p.toString() ? `?${p}` : location.pathname);
}

function render() {
  const shown = sortDeals(filterDeals(DEALS, state, pctOf), state.sort, pctOf, scoreOf);
  els.grid.innerHTML = shown.map(cardHtml).join('');
  els.empty.hidden = shown.length > 0;
  els.count.textContent = shown.length === DEALS.length
    ? `Showing all ${DEALS.length} deals`
    : `Showing ${shown.length} of ${DEALS.length} deals`;
  syncUrl();
}

els.q.addEventListener('input', () => { state.q = els.q.value; render(); });
els.category.addEventListener('change', () => { state.category = els.category.value; render(); });
els.store.addEventListener('change', () => { state.store = els.store.value; render(); });
els.verdict.addEventListener('change', () => { state.verdict = els.verdict.value; render(); });
els.minDiscount.addEventListener('change', () => { state.minDiscount = Number(els.minDiscount.value) || 0; render(); });
els.sort.addEventListener('change', () => { state.sort = els.sort.value; render(); });
document.getElementById('reset').addEventListener('click', () => {
  Object.assign(state, { q: '', category: 'all', store: 'all', verdict: 'all', minDiscount: 0, sort: 'score' });
  els.q.value = ''; els.category.value = 'all'; els.store.value = 'all';
  els.verdict.value = 'all'; els.minDiscount.value = '0'; els.sort.value = 'score';
  render();
});

render();
