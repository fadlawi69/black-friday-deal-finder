// Search, filtering and sorting: pure functions over the deal list, driven by the state the page builds
// from its controls (and from the URL, so a filtered view can be shared or bookmarked).

export function filterDeals(deals, state, pctOf) {
  const q = state.q.trim().toLowerCase();
  return deals.filter((deal) => {
    if (q && !(deal.product + ' ' + deal.store + ' ' + deal.category).toLowerCase().includes(q)) return false;
    if (state.category !== 'all' && deal.category !== state.category) return false;
    if (state.store !== 'all' && deal.store !== state.store) return false;
    if (state.verdict !== 'all' && deal.verdict !== state.verdict) return false;
    if (pctOf(deal) < state.minDiscount) return false;
    return true;
  });
}

export function sortDeals(deals, key, pctOf, scoreOf) {
  const list = [...deals];
  if (key === 'discount') list.sort((a, b) => pctOf(b) - pctOf(a) || scoreOf(b) - scoreOf(a));
  else if (key === 'price') list.sort((a, b) => a.sale - b.sale);
  else if (key === 'savings') list.sort((a, b) => b.usual - b.sale - (a.usual - a.sale));
  else list.sort((a, b) => scoreOf(b) - scoreOf(a) || pctOf(b) - pctOf(a));
  return list;
}
