// Small formatting helpers: money and discount percentages, kept exact so the percentage on a card
// always matches the two prices printed beside it.

export function money(value) {
  return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function pctOff(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function saved(deal) {
  return deal.usual - deal.sale;
}
