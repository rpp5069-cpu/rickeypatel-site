import { RULES, quote } from './fares.js';
import { FARE_CHECKS } from './checks.js';

/** The changes a visitor can push. Each starts from the last good version. */
export const CHANGES = {
  price: { title: r => (r.perMile === 1 ? 'Put the price per mile back to $1.25' : 'Lower the price per mile to $1.00'), about: 'A change that works.', rules: r => ({ ...r, perMile: r.perMile === 1 ? 1.25 : 1 }), starts: true },
  typo: { title: () => 'Add a group deal, with a typo', about: 'A minus sign slips in, so extra riders make the trip cheaper.', rules: r => ({ ...r, perExtraRider: -1 }), starts: true },
  renamed: { title: () => 'Rename the start file', about: 'The Dockerfile still points to the old name, so the site can\'t start.', rules: r => r, starts: false },
};
export const FIRST = { build: 1, rules: RULES, starts: true };

/**
 * Runs one change through the pipeline: install, test, build, smoke test, go live.
 * The tests really run. Whether the site starts comes from the change, because a browser can't run Docker.
 * @returns {{version: object, steps: {name: string, state: 'ok'|'bad'|'skipped'|'off', note: string, checks?: {name: string, error: string|null}[]}[], live: boolean}}
 */
export function runPipeline(change, good, build, skipChecks = false) {
  const version = { build, rules: change.rules(good.rules), starts: change.starts }, steps = []; let stopped = false;
  const step = (name, run) => { if (stopped) { steps.push({ name, state: 'off', note: 'Never reached' }); return; } const s = { name, ...run() }; steps.push(s); if (s.state === 'bad') stopped = true; };
  step('Install', () => ({ state: 'ok', note: 'npm ci gets the exact packages listed' }));
  step('Test', () => {
    if (skipChecks) return { state: 'skipped', note: 'Skipped, so nobody looked' };
    const checks = FARE_CHECKS.map(([name, check]) => { try { check((a, b, riders) => quote(a, b, riders, version.rules)); return { name, error: null }; } catch (e) { return { name, error: e.message }; } }), bad = checks.filter(c => c.error).length;
    return { state: bad ? 'bad' : 'ok', note: bad ? `${bad} of ${checks.length} fare tests failed` : `All ${checks.length} fare tests passed`, checks };
  });
  step('Build', () => ({ state: 'ok', note: `docker build makes image my-shuttle:${build}` }));
  step('Smoke test', () => (skipChecks ? { state: 'skipped', note: 'Skipped, so nobody looked' } : version.starts ? { state: 'ok', note: 'The new container started and answered /health' } : { state: 'bad', note: 'The new container stopped right away, so /health never answered' }));
  step('Go live', () => ({ state: 'ok', note: `Build ${build} replaced the old container` }));
  return { version, steps, live: !stopped };
}
/** Whether riders would get the right site from this version. */
export const healthy = v => v.starts && FARE_CHECKS.every(([, check]) => { try { check((a, b, n) => quote(a, b, n, v.rules)); return true; } catch { return false; } });
