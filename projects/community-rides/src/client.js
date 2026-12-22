// The web client: the part the mobile app would play. It talks to the API over HTTP, or to the same routes
// running inside the page when the page is built to work without a server (see src/build.js).
import { carArt } from './cars.js';

const $ = s => document.querySelector(s);
const make = create => (tag, attrs = {}, ...kids) => {
  const e = create(tag);
  for (const [k, v] of Object.entries(attrs)) { if (k.startsWith('on')) e[k] = v; else if (v === true) e.setAttribute(k, ''); else if (v !== false && v != null) e.setAttribute(k, v); }
  e.append(...kids.filter(x => x != null)); return e;
};
const h = make(t => document.createElement(t)), s = make(t => document.createElementNS('http://www.w3.org/2000/svg', t));
const art = (model, cls = 'pic') => { const e = h('span', { class: cls }); e.innerHTML = carArt(model); return e; };       // a drawing of ours, never a visitor's text
const icon = name => s('svg', { class: 'i', 'aria-hidden': 'true' }, s('use', { href: `#i-${name}` }));
const HERE = { lat: 40.1157, lon: -75.111 };                                    // Penn State Abington
const local = document.documentElement.hasAttribute('data-local') ? (await import('./local.js')).createLocal({ sample: true }) : null;
const usd = v => `$${v.toFixed(2)}`, rate = c => (Number.isInteger(c.hourlyRate) ? `$${c.hourlyRate}` : usd(c.hourlyRate)), plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

// ---- Talking to the API. Each person signs up once and keeps their token.
const NAMES = { driver: ['Demo driver', 'driver'], other: ['Second driver', 'driver'], lender: ['Demo lender', 'lender'], manager: ['Demo manager', 'manager'] }, tokens = {}, calls = [];
async function send(method, path, body, token) {
  if (local) return local(method, `/api${path}`, body, token);
  const res = await fetch(`/api${path}`, { method, headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: body ? JSON.stringify(body) : undefined });
  return { status: res.status, body: await res.json() };
}
async function api(who, method, path, body) {
  if (!tokens[who]) { const [name, role] = NAMES[who]; tokens[who] = send('POST', '/users', { name, role }).then(r => r.body.token); }
  const { status, body: data } = await send(method, path, body, await tokens[who]);
  calls.unshift({ who: NAMES[who][0], request: `${method} /api${path.split('?')[0]}`, status }); calls.length = Math.min(calls.length, 8);
  $('#calls').replaceChildren(...calls.map(c => h('tr', {}, h('td', {}, c.who), h('td', {}, c.request), h('td', { class: c.status >= 400 ? 'code4' : null }, String(c.status)))));
  $('#latest').textContent = JSON.stringify(data, null, 2);
  if (status >= 400) throw Object.assign(new Error(data.error), { status });
  return data;
}
const say = (text, kind = '') => { const m = $('#msg'); m.hidden = false; m.className = `msg ${kind}`; m.textContent = text; };
/** Runs a tap, and shows the API's own words if it refuses. */
const attempt = fn => async e => { e?.preventDefault?.(); try { await fn(e); } catch (err) { say(err.status ? `The API said no: ${err.message}.` : `Something went wrong: ${err.message}`, 'no'); } };

// ---- The map: straight-line distances, drawn to scale
let PX, W, H, MID;                                   // pixels in a mile, the size of the drawing, and where campus sits
function fit() { W = Math.max(240, $('#map').clientWidth || 600); H = Math.max(260, $('#map').clientHeight || 560); PX = Math.min((W - 90) / 2.15, (H - 95) / 2.65); MID = { x: W / 2 - 0.3 * PX, y: 62 + 1.72 * PX }; $('#map').setAttribute('viewBox', `0 0 ${W} ${H}`); }
fit();
const LAT = 69.09, LON = LAT * Math.cos(HERE.lat * Math.PI / 180);
const spot = p => ({ x: MID.x + (p.lon - HERE.lon) * LON * PX, y: MID.y - (p.lat - HERE.lat) * LAT * PX });
const place = (x, y) => ({ lat: HERE.lat + (MID.y - y) / LAT / PX, lon: HERE.lon + (x - MID.x) / LON / PX });
let role = 'driver', cars = [], nearby = new Set(), chosen = null, dropoff = { lat: 40.129, lon: -75.086 }, listAt = { lat: 40.1027, lon: -75.0936 }, mine = [], alerts = [], plans = [], pay = null, last = null;
const car = id => cars.find(c => c.id === id), called = c => `${c.make} ${c.model}`;
const HELP = { driver: ['Where the cars are', 'Pick a car, then tap the map to set where you leave it.'], lender: ['Where your cars are', 'Tap the map to say where your next car is parked.'], manager: ['Where help is needed', 'Open alerts show up here.'] };

/** A price tag that points at the car, with the model above it. */
function pin(p, tag, label, cls, { off, on, ...rest } = {}) {
  const { x, y } = spot(p), w = tag.length * 9.5 + 20, side = w / 2 - 15;
  return s('g', { class: `pin ${cls}${on ? ' on' : ''}${off ? ' off' : ''}`, transform: `translate(${Math.min(W - w / 2 - 4, Math.max(w / 2 + 4, x))} ${y})`, ...rest },
    s('path', { class: 'tag', d: `M${8 - w / 2} -40h${w - 16}a8 8 0 0 1 8 8v14a8 8 0 0 1 -8 8h${-side}l-7 9l-7 -9h${-side}a8 8 0 0 1 -8 -8v-14a8 8 0 0 1 8 -8z` }), s('text', { class: 'cost', 'text-anchor': 'middle', y: -19 }, tag), ' ', s('text', { class: 'model', 'text-anchor': 'middle', y: -47 }, label));
}
/** The point a tap sets. The arrow keys move it too. */
function mark(p, label) {
  const { x, y } = spot(p), left = x > W - 130;
  return s('g', { class: 'pin goal', id: 'goal', tabindex: 0, role: 'button', 'aria-label': `${label}. Use the arrow keys to move it`, transform: `translate(${x} ${y})`, onkeydown: e => { const d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]; if (d) { e.preventDefault(); moveTo(x + d[0], y + d[1]); $('#goal').focus(); } } },
    s('circle', { class: 'halo', r: 20 }), s('circle', { class: 'dot', r: 9 }), s('text', { x: left ? -17 : 17, y: 5, 'text-anchor': left ? 'end' : 'start' }, label));
}
function moveTo(x, y) { const p = place(Math.min(W - 10, Math.max(10, x)), Math.min(H - 10, Math.max(10, y))); if (role === 'driver') { dropoff = p; price(); } else if (role === 'lender') { listAt = p; } drawMap(); }
function drawMap() {
  const c = car(chosen), parts = [3, 2, 1].map(m => s('circle', { class: `ring r${m}`, cx: MID.x, cy: MID.y, r: m * PX }));
  parts.push(s('text', { class: 'soft', x: MID.x, y: MID.y + PX - 7, 'text-anchor': 'middle' }, '1 mile'), s('text', { class: 'soft', x: MID.x + 1.29 * PX, y: MID.y - 1.4 * PX, 'text-anchor': 'middle' }, '2 miles'));
  parts.push(s('circle', { class: 'home', cx: MID.x, cy: MID.y, r: 7 }), s('text', { class: 'campus', x: MID.x + 13, y: MID.y + 14 }, 'Campus'));
  if (role === 'driver') {
    if (c) { const a = spot(c.location), b = spot(dropoff); parts.push(s('path', { class: 'way', d: `M${a.x} ${a.y}L${b.x} ${b.y}` })); }
    parts.push(mark(dropoff, 'Drop-off'));
    for (const x of [...cars].sort((a, b) => (a.id === chosen) - (b.id === chosen))) parts.push(pin(x.location, rate(x), x.model, '', { on: x.id === chosen, off: !nearby.has(x.id), id: `car-${x.id}`, tabindex: 0, role: 'button', 'aria-pressed': String(x.id === chosen), 'aria-label': `${rate(x)} ${x.model} by ${x.make}, price for an hour${nearby.has(x.id) ? '' : ', not free right now'}`,
      onclick: e => { e.stopPropagation(); choose(x.id); }, onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(x.id); $(`#car-${x.id}`).focus(); } } }));
  }
  if (role === 'lender') { for (const x of mine) parts.push(pin(x.location, rate(x), x.model, '', { off: !x.available })); parts.push(mark(listAt, 'New car')); }
  if (role === 'manager') for (const a of alerts) { const { x, y } = spot(a.location); parts.push(s('g', { class: 'pin alarm', transform: `translate(${x} ${y - 16})` }, s('circle', { class: 'dot', r: 13 }), s('text', { 'text-anchor': 'middle', y: 5, style: 'fill:#fff;font-weight:700' }, '!'))); }
  $('#map').replaceChildren(...parts); $('#map').style.cursor = role === 'manager' ? '' : 'crosshair';
  $('#map-title').textContent = HELP[role][0]; $('#map-help').textContent = role === 'manager' && alerts.length ? `${plural(alerts.length, 'alert')} open. Resolve one when it's handled.` : HELP[role][1];
}
$('#map').onclick = e => { if (role === 'manager') return; const r = $('#map').getBoundingClientRect(); moveTo((e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height); };

// ---- Driver
const HOUR = 3600e3, STARTS = [['Now', 0], ['In 1 hour', 1], ['In 3 hours', 3], ['This time tomorrow', 24]];
const clock = t => new Date(t).toLocaleString('en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit' });
const trip = () => ({ vehicleId: chosen, hours: Number($('#hours').value), dropoff });
async function loadCars() {
  const list = await api('driver', 'GET', `/vehicles/nearby?lat=${HERE.lat}&lon=${HERE.lon}&radius=5`); nearby = new Set(list.map(c => c.id));
  cars = [...list, ...cars.filter(c => !nearby.has(c.id))].sort((a, b) => a.miles - b.miles);       // a car that's out stays on the map in gray
  if (!car(chosen)) chosen = list[0]?.id ?? null;
  $('#cars').replaceChildren(...(cars.length ? cars.map(c => { const free = nearby.has(c.id), cams = [c.cameras.front && 'front', c.cameras.back && 'back'].filter(Boolean).join(', ');
    return h('li', {}, h('button', { type: 'button', class: free ? null : 'off', 'data-car': c.id, 'aria-pressed': String(c.id === chosen), onclick: () => { choose(c.id); $(`[data-car="${c.id}"]`).focus(); } }, art(c.model), h('span', { class: 'words' }, h('b', {}, called(c)), h('small', {}, `${free ? '' : 'Not free right now. '}${c.miles} mi from campus`)), h('span', { class: 'rate' }, rate(c), h('small', {}, 'an hour')), h('small', { class: 'more' }, icon('users'), `${c.seats} seats`, icon('camera'), h('span', { class: 'sr' }, 'Cameras: '), cams || 'none'))); }) : [h('li', { class: 'none' }, 'No cars nearby yet. Switch to Lender and list one.')]));
  drawMap(); quick();
}
async function choose(id) { chosen = id; document.querySelectorAll('[data-car]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.car) === id))); drawMap(); await price(); }
/** On a phone, the picked car sits right under the map with its rate and a way to book it. */
function quick(total) {
  const c = car(chosen), box = $('#quick'); box.hidden = role !== 'driver' || !c; if (box.hidden) return;
  const free = nearby.has(c.id), hours = plural(trip().hours, 'hour');
  box.replaceChildren(art(c.model), h('div', { class: 'words' }, h('b', {}, called(c)), h('span', {}, `${rate(c)} an hour`), h('small', {}, !free ? 'Not free right now' : total ? `${usd(total)} for ${hours}, with fees` : `${c.miles} mi from campus`)),
    h('button', { type: 'button', class: 'go', id: 'quick-book', disabled: !free, onclick: attempt(async () => { await addPay(); await bookMine(); }) }, free ? 'Book it' : 'Taken'));
}
let asked = 0;
const price = attempt(async () => {
  $('#hours-now').textContent = $('#hours').value; $('#book').disabled = !chosen; $('#trip-title').textContent = chosen ? `Your trip in the ${called(car(chosen))}` : 'Your trip'; $('#trip-car').replaceChildren(...(chosen ? [art(car(chosen).model)] : [])); quick(); if (!chosen) { $('#quote').replaceChildren(); return; }
  const me = ++asked, q = await api('driver', 'POST', '/estimate', trip()); if (me !== asked) return;
  quick(q.cost.total);
  const plan = plans.find(p => p.id === q.cost.plan), row = (a, b) => h('tr', {}, h('td', {}, a), h('td', {}, b)), k = q.cost;
  $('#quote').replaceChildren(h('table', { class: 'bill' }, h('tbody', {}, row(`${plural(trip().hours, 'hour')} at ${rate(car(chosen))}`, usd(k.time)), row(`${plural(q.miles, 'mile')} to the drop-off`, usd(k.distance)), k.discount ? row(`${plan.name} plan, ${plan.discount * 100}% off`, `-${usd(k.discount)}`) : null, row('Service fee', usd(k.serviceFee)), row('Total', usd(k.total)))),
    ...(k.discount ? [h('p', { class: 'save' }, `The plan costs ${usd(plan.monthly)} a month, so it pays for itself after ${plural(Math.ceil(plan.monthly / k.discount), 'trip')} like this.`)] : []));
});
async function addPay() { if (!pay) pay = await api('driver', 'POST', '/payment-methods', { label: 'Demo card', providerToken: 'tok_demo123' }); $('#addPay').disabled = true; $('#addPay').textContent = 'Demo card added'; }
async function book(who = 'driver', card = pay, order = { ...trip(), start: new Date(Date.now() + Number($('#when').value) * HOUR).toISOString() }) { return api(who, 'POST', '/bookings', { ...order, paymentMethodId: card?.id }); }
async function loadBookings() {
  const list = await api('driver', 'GET', '/bookings');
  $('#bookings').replaceChildren(...(list.length ? list.map(b => h('li', {}, h('span', {}, `${called(car(b.vehicleId))}, ${usd(b.cost.total)}`, h('small', {}, `${clock(b.start)} for ${plural(b.hours, 'hour')}${b.status === 'cancelled' ? ', canceled' : ''}`)),
    b.status === 'booked' ? h('button', { type: 'button', 'aria-label': `Cancel booking ${b.id}`, onclick: attempt(async () => { await api('driver', 'POST', `/bookings/${b.id}/cancel`); say(`Booking ${b.id} is canceled, so the car is free again.`); await loadBookings(); await loadCars(); }) }, 'Cancel') : null)) : [h('li', { class: 'none' }, 'None yet')]));
}
async function bookMine() {
  const c = car(chosen), b = await book(); last = b;
  say(`Booked: the ${called(c)}, ${clock(b.start)} to ${clock(b.end)}, for ${usd(b.cost.total)}.`, 'yes'); await loadBookings(); await loadCars();
}
$('#when').replaceChildren(...STARTS.map(([t, v]) => h('option', { value: v }, t)));
let wait; $('#hours').oninput = () => { $('#hours-now').textContent = $('#hours').value; clearTimeout(wait); wait = setTimeout(price, 120); }; $('#book').onclick = attempt(bookMine);
$('#addPay').onclick = attempt(async () => { await addPay(); say('Demo card added. The API only takes a token from a payment company, never a card number.'); });
$('#plan').onchange = attempt(async () => { await api('driver', 'POST', '/membership', { plan: $('#plan').value }); await price(); });
$('#roadside').onclick = attempt(async () => { await api('driver', 'POST', '/sos', { ...HERE, type: 'roadside', note: 'Flat tire', vehicleId: chosen }); say('Sent. Switch to General manager to see it come in.', 'yes'); });
$('#ticket').onsubmit = attempt(async e => { const f = e.target; await api('driver', 'POST', '/support', { subject: f.elements.namedItem('subject').value }); f.reset(); say('Sent. The general manager can read it now.', 'yes'); });

// ---- Lender
async function loadMine() {
  mine = await api('lender', 'GET', '/vehicles/mine');
  $('#myCars').replaceChildren(...(mine.length ? mine.map(c => h('li', {}, art(c.model), h('span', { class: 'words' }, `${called(c)}, ${rate(c)}/hr`, h('small', {}, c.available ? 'Drivers can book it' : 'Paused, so drivers can\'t book it')),
    h('button', { type: 'button', 'aria-label': `${c.available ? 'Pause' : 'Make available'}: ${called(c)}`, onclick: attempt(async () => { await api('lender', 'PATCH', `/vehicles/${c.id}`, { available: !c.available }); await loadMine(); }) }, c.available ? 'Pause' : 'Make available'))) : [h('li', { class: 'none' }, 'None yet')]));
  drawMap();
}
$('#carForm').onsubmit = attempt(async e => {
  const f = new FormData(e.target);
  const c = await api('lender', 'POST', '/vehicles', { make: f.get('make'), model: f.get('model'), hourlyRate: Number(f.get('hourlyRate')), ...listAt, frontCamera: f.has('frontCamera'), backCamera: f.has('backCamera') });
  say(`Your ${called(c)} is listed. Switch to Driver and you can book it.`, 'yes'); listAt = { lat: listAt.lat - 0.007, lon: listAt.lon + 0.004 }; await loadMine();
});
$('#sos').onclick = attempt(async () => { const c = mine[0]; await api('lender', 'POST', '/sos', { ...(c ? c.location : listAt), note: c ? `About the ${called(c)}` : 'No car listed yet', vehicleId: c?.id }); say('SOS sent. The general manager can see it now.', 'yes'); });

// ---- General manager
async function loadManager() {
  const m = await api('manager', 'GET', '/manager/summary'), list = await api('manager', 'GET', '/support'), kpi = (a, b) => h('div', { class: 'kpi' }, a, h('b', {}, b)); alerts = m.openAlerts;
  $('#summary').replaceChildren(kpi('Cars listed', String(m.vehicles.total)), kpi('Open to bookings', String(m.vehicles.available)), kpi('Active bookings', String(m.bookings.active)), kpi('Canceled', String(m.bookings.cancelled)), kpi('Booked so far', usd(m.bookings.revenue)), kpi('People signed up', String(m.users.drivers + m.users.lenders + m.users.managers)));
  $('#alerts').replaceChildren(...(alerts.length ? alerts.map(a => h('li', {}, h('span', {}, a.type === 'sos' ? 'SOS from a lender' : 'Roadside help for a driver', h('small', {}, `${a.note}, ${clock(a.at)}`)), h('button', { type: 'button', 'aria-label': `Resolve alert ${a.id}`, onclick: attempt(async () => { await api('manager', 'POST', `/alerts/${a.id}/resolve`); await loadManager(); }) }, 'Resolve'))) : [h('li', { class: 'none' }, 'None right now')]));
  $('#tickets').replaceChildren(...(list.length ? list.map(t => h('li', {}, h('span', {}, t.subject, h('small', {}, clock(t.at))))) : [h('li', { class: 'none' }, 'None yet')]));
  drawMap();
}

// ---- Switching sides
const LOAD = { driver: async () => { await loadCars(); await price(); await loadBookings(); }, lender: loadMine, manager: loadManager }, tabs = [...document.querySelectorAll('[data-role]')];
async function show(next) {
  role = next; for (const t of tabs) { const on = t.dataset.role === role; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; $(`#${t.dataset.role}`).hidden = !on; }
  quick(); drawMap(); await LOAD[role]();
}
tabs.forEach((t, i) => { t.onclick = attempt(() => show(t.dataset.role)); t.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.click(); n.focus(); } }; });
$('#peek').onclick = attempt(() => api('driver', 'GET', '/manager/summary'));

addEventListener('resize', () => { fit(); drawMap(); });
if (local) { $('#again').hidden = false; $('#again').onclick = () => location.reload(); }       // with no server, a fresh page is a fresh start

// ---- The two stories at the top of the page
const look = () => { const r = $('#msg').getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) $('#msg').scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
async function bookClosest() { if (role !== 'driver') await show('driver'); await addPay(); $('#when').value = 0; const free = cars.find(c => nearby.has(c.id)); if (!free) return say('Every car is out right now. Cancel a booking to free one up.'); await choose(free.id); await bookMine(); }
$('#start').onclick = attempt(async () => { await bookClosest(); look(); });
$('#try-twice').onclick = attempt(async () => {
  if (role !== 'driver') await show('driver');
  if (!last || !(await api('driver', 'GET', '/bookings')).some(b => b.id === last.id && b.status === 'booked')) await bookClosest();
  if (!last) return;
  await choose(last.vehicleId);
  const card = await api('other', 'POST', '/payment-methods', { label: 'Another card', providerToken: 'tok_demo456' }), name = called(car(last.vehicleId));
  try { await book('other', card, { vehicleId: last.vehicleId, hours: last.hours, dropoff: last.dropoff, start: last.start }); say(`Both drivers got the ${name}. That shouldn't happen.`, 'no'); }
  catch (e) { say(`You have the ${name}. A second driver asked for it at the same time, and the API said no: ${e.message}.`, 'yes'); }
  look();
});

plans = await api('driver', 'GET', '/plans');
$('#plan').replaceChildren(...plans.map(p => h('option', { value: p.id }, p.discount ? `${p.name}, ${p.discount * 100}% off` : p.name)));
await show('driver');
$('#trip-side').hidden = false;                       // nothing to fill in until the cars are here
fit(); drawMap();                                    // the layout has settled, so the map can take its real size
