import { STOPS, quote } from './fares.js';
import { CHANGES, FIRST, healthy, runPipeline } from './pipeline.js';

const $ = q => document.querySelector(q);
const make = create => (tag, attrs = {}, ...kids) => { const e = create(tag); for (const [k, v] of Object.entries(attrs)) { if (k.startsWith('on')) e[k] = v; else if (v === true) e.setAttribute(k, ''); else if (v !== false && v != null) e.setAttribute(k, v); } e.append(...kids.filter(x => x != null)); return e; };
const h = make(t => document.createElement(t)), s = make(t => document.createElementNS('http://www.w3.org/2000/svg', t));
const usd = v => `${v < 0 ? '-' : ''}$${Math.abs(v).toFixed(2)}`, plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let live = FIRST, good = FIRST, build = 1, running = false, trips = [], next = 'from';

// ---- The live site: whatever version the pipeline let through sets the fares
const SHORT = { 'abington-campus': ['Campus', 1], 'willow-grove-mall': ['Mall', 1], 'jenkintown-station': ['Jenkintown', 1], 'fox-chase': ['Fox Chase', -1], 'abington-hospital': ['Hospital', -1], 'huntingdon-valley': ['Huntingdon Valley', -1] };
const MID = { lat: 40.1087, lon: -75.0987 };
const trip = () => ({ from: $('#from').value, to: $('#to').value, riders: Number($('#riders').value) });
function set(id, stop) { const t = trip(), other = id === 'from' ? 'to' : 'from'; if (t[other] === stop) $('#' + other).value = t[id]; $('#' + id).value = stop; drawSite(); }      // picking the other end swaps the two
function drawMap() {
  const t = trip(), W = Math.max(240, $('#map').clientWidth || 560), px = Math.min(W / 5, 66), H = Math.round(px * 4.9), lon = 69.09 * Math.cos(MID.lat * Math.PI / 180);
  const at = p => [W / 2 + (p.lon - MID.lon) * lon * px, H / 2 - (p.lat - MID.lat) * 69.09 * px], [x1, y1] = at(STOPS[t.from]), [x2, y2] = at(STOPS[t.to]);
  $('#map').setAttribute('viewBox', `0 0 ${W} ${H}`);
  $('#map').replaceChildren(s('line', { class: 'road', x1, y1, x2, y2 }), s('line', { class: 'way', x1, y1, x2, y2 }), ...Object.entries(STOPS).map(([id, p]) => { const [x, y] = at(p), [label, side] = SHORT[id], role = id === t.from ? 'from' : id === t.to ? 'to' : '';
    const pick = () => { const end = next; next = end === 'from' ? 'to' : 'from'; set(end, id); };
    return s('g', { class: `stop ${role}`, id: `stop-${id}`, tabindex: 0, role: 'button', transform: `translate(${x} ${y})`, 'aria-label': `${p.name}${role === 'from' ? ', pickup' : role === 'to' ? ', drop-off' : ''}`, onclick: pick, onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); $(`#stop-${id}`).focus(); } } },
      s('circle', { class: 'hit', r: 22 }), s('circle', { r: 10 }), s('text', { x: 15 * side, y: 5, 'text-anchor': side > 0 ? 'start' : 'end' }, label)); }));
  $('#hint').textContent = `Tap a stop to set your ${next === 'from' ? 'pickup' : 'drop-off'}. Distances are straight lines.`;
}
function drawSite() {
  const ok = healthy(live); $('#site').classList.toggle('bad', !ok); $('#badge').className = `badge${ok ? '' : ' no'}`; $('#badge').textContent = !live.starts ? `Build ${live.build} is down` : `Build ${live.build} is live${ok ? '' : ', with wrong fares'}`;
  $('#down').hidden = live.starts; $('#up').hidden = !live.starts; $('#riders-now').textContent = $('#riders').value; if (!live.starts) return;
  drawMap();
  const t = trip(), r = live.rules, q = quote(t.from, t.to, t.riders, r), extra = (t.riders - 1) * r.perExtraRider, row = (a, b) => h('tr', {}, h('td', {}, a), h('td', {}, b));
  $('#bill').replaceChildren(h('table', { class: 'bill' }, h('tbody', {}, row('Base fare', usd(r.base)), row(`${plural(q.miles, 'mile')} at ${usd(r.perMile)}`, usd(q.fare - r.base - extra)), extra ? row(`${plural(t.riders - 1, 'extra rider')} at ${usd(r.perExtraRider)}`, usd(extra)) : null, row('Fare', usd(q.fare)))));
  const right = quote(t.from, t.to, t.riders, good.rules).fare; $('#wrong').hidden = ok || q.fare === right; $('#wrong').textContent = `This fare is wrong. ${plural(t.riders, 'rider')} should pay ${usd(right)}.`;
  $('#history').replaceChildren(trips.length ? h('div', { class: 'scroll' }, h('table', {}, h('thead', {}, h('tr', {}, ...['When', 'Trip', 'Riders', 'Fare'].map(x => h('th', { scope: 'col' }, x)))), h('tbody', {}, ...trips.map(x => h('tr', {}, h('td', {}, new Date(x.when).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })), h('td', {}, `${SHORT[x.from][0]} to ${SHORT[x.to][0]}`), h('td', {}, String(x.riders)), h('td', {}, usd(x.fare)))))))
    : h('p', { class: 'soft' }, 'No trips yet. Request one and it shows up here.'), ...(trips.length ? [h('p', { class: 'note' }, `${usd(trips.reduce((a, x) => a + x.fare, 0))} across ${plural(trips.length, 'trip')}. A trip keeps the fare it was booked at.`)] : []));
}
for (const id of ['from', 'to']) { $('#' + id).replaceChildren(...Object.entries(STOPS).map(([v, p]) => h('option', { value: v }, p.name))); }
$('#from').value = 'abington-campus'; $('#to').value = 'willow-grove-mall';
let was = trip();
for (const id of ['from', 'to']) $('#' + id).onchange = () => { const other = id === 'from' ? 'to' : 'from'; if ($('#from').value === $('#to').value) $('#' + other).value = was[id]; drawSite(); };
$('#form').addEventListener('focusin', () => { was = trip(); });
const pad = n => String(n).padStart(2, '0'), day = new Date(Date.now() + 864e5); $('#when').value = `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}T09:00`;
$('#riders').oninput = drawSite;
$('#form').onsubmit = e => { e.preventDefault(); const t = trip(), q = quote(t.from, t.to, t.riders, live.rules); trips = [{ ...t, when: $('#when').value, fare: q.fare }, ...trips].slice(0, 8); drawSite(); say(`Shuttle requested: ${STOPS[t.from].name} to ${STOPS[t.to].name} for ${usd(q.fare)}`, '', 'yes'); };

// ---- The pipeline
function say(text, more = '', kind = '') { const m = $('#msg'); m.hidden = false; m.className = `msg ${kind}`; m.replaceChildren(h('span', {}, h('b', {}, text), more ? h('small', {}, more) : null)); }
const NAMES = ['Install', 'Test', 'Build', 'Smoke test', 'Go live'], MARK = { ok: '✓', bad: '✗', skipped: '!', off: '–' };
function drawChanges(chosen = $('[name=change]:checked')?.value || 'price') {
  $('#changes').replaceChildren($('#changes legend'), ...Object.entries(CHANGES).map(([id, c]) => h('label', { class: 'choice' }, h('input', { type: 'radio', name: 'change', value: id, checked: id === chosen }), h('span', {}, c.title(good.rules)), h('small', {}, c.about))));
  $('#back').hidden = healthy(live); $('#back').textContent = `Put build ${good.build} back`;
}
function drawSteps(steps = [], at = -1) {
  $('#steps').replaceChildren(...NAMES.map((name, i) => { const x = i <= at ? steps[i] : null, now = running && i === at + 1; const state = x ? x.state : now ? 'now' : '';
    return h('li', { class: state }, h('span', { class: 'dot', 'aria-hidden': 'true' }, x ? MARK[x.state] : String(i + 1)), h('b', {}, name), h('p', {}, x ? x.note : now ? 'Running' : 'Waiting'), x?.checks ? h('ul', { class: 'checks' }, ...x.checks.map(c => h('li', { class: c.error ? 'no' : null }, `${c.error ? '✗' : '✓'} ${c.name}${c.error ? `. ${c.error}.` : ''}`))) : null); }));
}
/** The bus carries the build along the route and stops where the pipeline stops it. */
let stop = 0;
function drive(to = stop, build_ = null, state = '') {
  stop = to; const dot = $('#steps').children[to].querySelector('.dot'), b = $('#bus'), box = $('.track').getBoundingClientRect(), d = dot.getBoundingClientRect();
  b.style.transform = `translate(${d.left - box.left + d.width / 2}px, ${d.top - box.top}px)`; if (build_) $('#bus-no').textContent = `Build ${build_}`; if (build_) b.className = `bus ${state}`.trim();
}
/** The result in terms of the people waiting for a shuttle, short enough to sit beside the buttons. */
const OUTCOME = {
  live: v => [`Riders see build ${v.build}, with the new fares`, 'Every check passed.', 'yes'],
  caught: (v, step) => ['Riders see the right fares, as before', `Build ${v.build} stopped at the ${step.toLowerCase()} step.`, 'yes'],
  broke: v => { if (!v.starts) return ['Riders see an error page', `Build ${v.build} took the site down.`, 'no']; const t = trip(), pay = r => usd(quote(t.from, t.to, t.riders, r).fare); return [`Riders see ${pay(v.rules)}, not ${pay(good.rules)}`, `Build ${v.build} went live with the wrong fares.`, 'no']; },
};
async function push(id, skip) {
  if (running) return; running = true; $('#push').disabled = $('#start').disabled = $('#try-skip').disabled = $('#back').disabled = true; 
  $(`[name=change][value=${id}]`).checked = true; $('#skip').checked = skip; build += 1; say(`Build ${build} is on its way`, 'Riders still see the build before it.');
  const r = runPipeline(CHANGES[id], good, build, skip);
  for (let i = -1; i < r.steps.length; i++) { drawSteps(r.steps, i); drive(Math.min(4, r.steps[i]?.state === 'bad' ? i : i + 1), build, r.steps[i]?.state === 'bad' ? 'stopped' : 'moving'); if (r.steps[i]?.state === 'bad') { i = r.steps.length - 1; drawSteps(r.steps, i); } else if (i < r.steps.length - 1) await new Promise(done => setTimeout(done, calm ? 0 : 550)); }
  running = false; if (r.live) { live = r.version; if (healthy(live)) good = live; }
  const bad = r.steps.find(x => x.state === 'bad'); if (r.live && !healthy(live) && live.starts) $('#riders').value = 3;       // enough riders to see the wrong fare
  $('#push').disabled = $('#start').disabled = $('#try-skip').disabled = $('#back').disabled = false; drawChanges(id); drawSteps(r.steps, 4); drive(bad ? r.steps.indexOf(bad) : 4, build, bad ? 'stopped' : healthy(r.version) ? 'arrived' : 'wrecked'); drawSite();
  say(...(bad ? OUTCOME.caught(r.version, bad.name) : healthy(live) ? OUTCOME.live(r.version) : OUTCOME.broke(r.version)));
}
const look = q => { const e = $(q).hidden ? $('#pipe') : $(q), r = e.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) e.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); };
$('#push').onclick = async () => { await push($('[name=change]:checked').value, $('#skip').checked); look('#msg'); };
$('#back').onclick = () => { live = good; drawChanges(); drawSite(); say('Riders see the right fares again', `Build ${good.build} is back.`, 'yes'); look('#msg'); };
$('#start').onclick = async () => { look('#msg'); await push('typo', false); look('#msg'); };
$('#try-skip').onclick = async () => { look('#msg'); await push('typo', true); look('#msg'); };
addEventListener('resize', () => { if (live.starts) drawMap(); drive(); });
document.fonts?.ready.then(() => drive());
$('#again').onclick = () => { if (running) return; live = good = FIRST; build = 1; trips = []; next = 'from'; $('#from').value = 'abington-campus'; $('#to').value = 'willow-grove-mall'; $('#riders').value = 1; $('#skip').checked = false; $('#msg').hidden = true; drawChanges('price'); drawSteps(); drive(0, 2); drawSite(); };
drawChanges(); drawSteps(); drive(0, 2); drawSite();
