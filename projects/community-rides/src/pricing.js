/** Membership plans for drivers, and the cost estimate rules. Sample values. */
export const PLANS = {
  payg: { id: 'payg', name: 'Pay as you go', monthly: 0, discount: 0 },
  community: { id: 'community', name: 'Community', monthly: 9.99, discount: 0.1 },
  commuter: { id: 'commuter', name: 'Commuter', monthly: 24.99, discount: 0.2 },
};
export const PER_MILE_FEE = 0.3;
export const SERVICE_FEE = 1.5;

/**
 * Cost for renting a car: hourly rate x hours, plus a per-mile fee for the
 * planned pickup-to-drop-off distance, minus the plan discount, plus a flat fee.
 * @param {{hourlyRate:number}} vehicle
 * @param {number} hours
 * @param {number} tripMiles
 * @param {string} planId
 */
export function estimate(vehicle, hours, tripMiles, planId = 'payg') {
  if (!(hours > 0 && hours <= 72)) throw new Error('hours must be between 0 and 72');
  const plan = PLANS[planId] || PLANS.payg;
  const time = vehicle.hourlyRate * hours;
  const distance = tripMiles * PER_MILE_FEE;
  const discount = (time + distance) * plan.discount;
  const total = time + distance - discount + SERVICE_FEE;
  const r = n => Math.round(n * 100) / 100;
  return { time: r(time), distance: r(distance), discount: r(discount), serviceFee: SERVICE_FEE, total: r(total), plan: plan.id };
}
