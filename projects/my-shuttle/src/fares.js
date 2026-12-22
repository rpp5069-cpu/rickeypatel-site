/** Shuttle stops with map coordinates, and the fare rules. Sample values. */
export const STOPS = {
  'abington-campus': { name: 'Penn State Abington campus', lat: 40.1157, lon: -75.1110 },
  'willow-grove-mall': { name: 'Willow Grove Park mall', lat: 40.1415, lon: -75.1179 },
  'jenkintown-station': { name: 'Jenkintown-Wyncote station', lat: 40.0928, lon: -75.1374 },
  'fox-chase': { name: 'Fox Chase station', lat: 40.0759, lon: -75.0834 },
  'abington-hospital': { name: 'Abington Hospital', lat: 40.1206, lon: -75.1197 },
  'huntingdon-valley': { name: 'Huntingdon Valley shopping center', lat: 40.1323, lon: -75.0599 },
};
export const RULES = { base: 2.5, perMile: 1.25, perExtraRider: 1 };

export function miles(a, b) {
  const R = 3958.8, rad = d => d * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Fare for a trip between two stops, in dollars, rounded to cents. */
export function quote(fromId, toId, riders = 1, rules = RULES) {
  const from = STOPS[fromId], to = STOPS[toId];
  if (!from || !to) throw new Error('Pick a pickup and drop-off from the list');
  if (fromId === toId) throw new Error('Pickup and drop-off must be different');
  if (!Number.isInteger(riders) || riders < 1 || riders > 6) throw new Error('Riders must be 1 to 6');
  const dist = miles(from, to);
  const fare = rules.base + dist * rules.perMile + (riders - 1) * rules.perExtraRider;
  return { miles: Math.round(dist * 10) / 10, fare: Math.round(fare * 100) / 100 };
}
