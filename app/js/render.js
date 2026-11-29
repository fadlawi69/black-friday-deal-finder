// Rendering: turns deal objects into cards and the summary strip. All text comes from the checked deal
// data; store links point at the store's own product page for the deal.

import { money, pctOff, saved } from './format.js';
import { VERDICTS, dealScore } from './score.js';

function scoreBand(score) {
  if (score >= 70) return 'high';
  if (score >= 50) return 'mid';
  if (score >= 35) return 'low';
  return 'poor';
}

export function cardHtml(deal) {
  const pct = pctOff(deal);
  const score = dealScore(deal, pct);
  const verdict = VERDICTS[deal.verdict];
  const also = deal.alsoAt ? `<p class="also"><span>Compare:</span> ${deal.alsoAt}</p>` : '';
  return `<article class="card">
    <div class="card-top"><span class="cat">${deal.category}</span><span class="store">${deal.store}</span></div>
    <h3 class="product">${deal.product}</h3>
    <div class="price-row">
      <span class="sale">${money(deal.sale)}</span>
      <span class="usual">${money(deal.usual)}</span>
      <span class="off">−${pct}%</span>
    </div>
    <div class="score-row">
      <span class="score band-${scoreBand(score)}">${score}</span>
      <span class="score-label">Deal Score</span>
      <span class="verdict v-${deal.verdict}">${verdict.label}</span>
    </div>
    <p class="evidence">${deal.evidence}</p>
    ${also}
    <div class="card-foot">
      <span class="meta">Checked ${deal.checked} · read at ${deal.source}</span>
      <a class="go" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} →</a>
    </div>
  </article>`;
}

export function statsHtml(deals) {
  const stores = new Set(deals.map((d) => d.store)).size;
  const categories = new Set(deals.map((d) => d.category)).size;
  const totalSaved = deals.reduce((sum, d) => sum + saved(d), 0);
  const trueLows = deals.filter((d) => d.verdict === 'true-low').length;
  return `<div class="stat"><strong>${deals.length}</strong><span>deals checked by hand</span></div>
    <div class="stat"><strong>${stores}</strong><span>stores</span></div>
    <div class="stat"><strong>${categories}</strong><span>categories</span></div>
    <div class="stat"><strong>${trueLows}</strong><span>at a true low</span></div>
    <div class="stat"><strong>${money(totalSaved)}</strong><span>total savings vs usual prices</span></div>`;
}
