// The verdicts and the Deal Score. A verdict grades how honest and how rare a discount is, judged from
// the deal's own price history and reporting — not from the size of the percentage alone. The score then
// blends that grade with the percentage off and the dollars saved, so a big real saving on a fairly priced
// product outranks a giant percentage off an anchor price nobody paid.

export const VERDICTS = {
  'true-low': { label: 'True low', points: 40, blurb: 'At or near the lowest price this product has ever sold for.' },
  strong: { label: 'Strong price', points: 30, blurb: 'A genuinely good price, well under what the product usually sells for.' },
  routine: { label: 'Routine sale', points: 16, blurb: 'A normal sale price that comes back around regularly.' },
  inflated: { label: 'Inflated anchor', points: 4, blurb: 'The "usual" price is padded, so the real saving is smaller than the headline.' },
};

export function dealScore(deal, pct) {
  const verdictPoints = VERDICTS[deal.verdict].points;
  const discountPoints = pct * 0.4;
  const savingsPoints = Math.min(20, (deal.usual - deal.sale) / 25);
  return Math.round(verdictPoints + discountPoints + savingsPoints);
}
