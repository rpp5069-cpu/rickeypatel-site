import { STOPS } from './fares.js';

const need = (ok, message) => { if (!ok) throw new Error(message); };
const refused = fn => { try { fn(); } catch { return true; } return false; };
const cents = v => Math.round(v * 100), usd = v => `$${Math.abs(v).toFixed(2)}`;

/** The fare tests. Each throws if quote gets it wrong. `npm test` runs them, and so does the pipeline on the demo page. */
export const FARE_CHECKS = [
  ['Each extra rider adds $1.00', quote => {
    const one = quote('abington-campus', 'willow-grove-mall', 1), three = quote('abington-campus', 'willow-grove-mall', 3), gap = three.fare - one.fare;
    need(cents(gap) === 200, `Three riders should cost $2.00 more than one, but cost ${usd(gap)} ${gap < 0 ? 'less' : 'more'}`);
  }],
  ['A short trip costs more than the base fare', quote => {
    const one = quote('abington-campus', 'willow-grove-mall', 1);
    need(one.miles > 1 && one.miles < 3, `Campus to the mall came out as ${one.miles} miles`); need(one.fare > 2.5, `Campus to the mall came out as ${usd(one.fare)}`);
  }],
  ['Unknown stops, the same stop twice and seven riders are refused', quote => {
    need(refused(() => quote('mars', 'fox-chase')), 'It took a stop that does not exist'); need(refused(() => quote('fox-chase', 'fox-chase')), 'It took the same stop twice'); need(refused(() => quote('fox-chase', 'abington-campus', 7)), 'It took seven riders');
  }],
  ['Every pair of stops has a fare', quote => {
    const ids = Object.keys(STOPS); for (const a of ids) for (const b of ids) if (a !== b) need(quote(a, b).fare > 0, `${STOPS[a].name} to ${STOPS[b].name} has no fare`);
  }],
];
