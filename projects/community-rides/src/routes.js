import { milesBetween, isPoint } from './geo.js';
import { PLANS, estimate } from './pricing.js';
import { sampleCars } from './sample.js';

/** A random sign-in token. Works the same in Node and in a browser. */
const newToken = () => [...crypto.getRandomValues(new Uint8Array(24))].map(b => b.toString(16).padStart(2, '0')).join('');

/**
 * Every endpoint of the Community Rides REST API, for the three kinds of users in
 * our user stories: drivers (rent cars), lenders (provide cars) and the general
 * manager (runs the service). The server hands this an Express app (app.js) and the
 * page with no server hands it a small stand-in (local.js), so both run this same code.
 * @param {{get: Function, post: Function, patch: Function}} app
 * @param {{sample?: boolean}} [options] sample: start with a few made-up cars near campus
 */
export function addRoutes(app, { sample = false } = {}) {
  const db = { users: new Map(), vehicles: [], bookings: [], payments: [], alerts: [], tickets: [] };
  const nextId = list => list.length + 1;
  if (sample) {
    const owner = { id: 1, name: 'Sample lender', role: 'lender', plan: 'payg' };
    db.users.set(newToken(), owner);
    db.vehicles.push(...sampleCars(owner.id));
  }

  const fail = (res, status, message) => res.status(status).json({ error: message });
  const auth = (...roles) => (req, res, next) => {
    const token = (req.get('authorization') || '').replace(/^Bearer /, '');
    const user = db.users.get(token);
    if (!user) return fail(res, 401, 'Sign in first');
    if (roles.length && !roles.includes(user.role)) return fail(res, 403, `Only a ${roles.join(' or ')} can do that`);
    req.user = user;
    next();
  };
  const num = v => (v === undefined || v === null || v === '' ? NaN : Number(v));

  app.get('/api/health', (_req, res) => res.json({ ok: true }));

  /** POST /api/users {name, role} -> {user, token}. Demo sign-up: returns a bearer token. */
  app.post('/api/users', (req, res) => {
    const { name, role } = req.body || {};
    if (!['driver', 'lender', 'manager'].includes(role)) return fail(res, 400, 'role must be driver, lender or manager');
    if (typeof name !== 'string' || !name.trim() || name.length > 60) return fail(res, 400, 'name is required (up to 60 characters)');
    const token = newToken();
    const user = { id: db.users.size + 1, name: name.trim(), role, plan: 'payg' };
    db.users.set(token, user);
    res.status(201).json({ user, token });
  });

  // ---- Lenders -------------------------------------------------------------
  app.post('/api/vehicles', auth('lender'), (req, res) => {
    const b = req.body || {};
    const location = { lat: num(b.lat), lon: num(b.lon) };
    if (!b.make || !b.model) return fail(res, 400, 'make and model are required');
    if (!isPoint(location)) return fail(res, 400, 'lat and lon must be valid coordinates');
    const hourlyRate = num(b.hourlyRate);
    if (!(hourlyRate > 0 && hourlyRate <= 200)) return fail(res, 400, 'hourlyRate must be between 0 and 200');
    const seats = num(b.seats ?? 5);
    if (!(Number.isInteger(seats) && seats >= 2 && seats <= 9)) return fail(res, 400, 'seats must be 2 to 9');
    const v = { id: nextId(db.vehicles), lenderId: req.user.id, make: String(b.make), model: String(b.model), seats, hourlyRate, location,
      cameras: { front: Boolean(b.frontCamera), back: Boolean(b.backCamera) }, available: true };
    db.vehicles.push(v);
    res.status(201).json(v);
  });
  app.get('/api/vehicles/mine', auth('lender'), (req, res) => res.json(db.vehicles.filter(v => v.lenderId === req.user.id)));
  app.patch('/api/vehicles/:id', auth('lender'), (req, res) => {
    const v = db.vehicles.find(x => x.id === Number(req.params.id) && x.lenderId === req.user.id);
    if (!v) return fail(res, 404, 'No such vehicle of yours');
    if (typeof req.body.available === 'boolean') v.available = req.body.available;
    if (req.body.hourlyRate !== undefined) {
      const r = num(req.body.hourlyRate);
      if (!(r > 0 && r <= 200)) return fail(res, 400, 'hourlyRate must be between 0 and 200');
      v.hourlyRate = r;
    }
    res.json(v);
  });
  /** SOS button: the lender's car is in trouble. Opens an urgent alert for the manager. */
  app.post('/api/sos', auth('lender', 'driver'), (req, res) => {
    const location = { lat: num(req.body.lat), lon: num(req.body.lon) };
    if (!isPoint(location)) return fail(res, 400, 'lat and lon are required');
    const a = { id: nextId(db.alerts), type: req.body.type === 'roadside' ? 'roadside' : 'sos', from: req.user.id,
      vehicleId: req.body.vehicleId ? Number(req.body.vehicleId) : null, location, note: String(req.body.note || '').slice(0, 280),
      status: 'open', at: new Date().toISOString() };
    db.alerts.push(a);
    res.status(201).json(a);
  });

  // ---- Drivers -------------------------------------------------------------
  app.get('/api/plans', (_req, res) => res.json(Object.values(PLANS)));
  app.post('/api/membership', auth('driver'), (req, res) => {
    if (!PLANS[req.body.plan]) return fail(res, 400, `plan must be one of ${Object.keys(PLANS).join(', ')}`);
    req.user.plan = req.body.plan;
    res.json({ plan: PLANS[req.user.plan] });
  });
  /** Adds a payment method. Takes a label and a token from a payment provider, never card numbers. */
  app.post('/api/payment-methods', auth('driver'), (req, res) => {
    const { label, providerToken } = req.body || {};
    if (!label || !/^tok_[A-Za-z0-9]{6,}$/.test(String(providerToken || ''))) return fail(res, 400, 'label and a provider token (tok_...) are required');
    if (/\d{12,}/.test(String(label))) return fail(res, 400, "Don't put a card number in the label");
    const p = { id: nextId(db.payments), driverId: req.user.id, label: String(label).slice(0, 40), providerToken };
    db.payments.push(p);
    res.status(201).json({ id: p.id, label: p.label });
  });
  app.get('/api/vehicles/nearby', auth('driver'), (req, res) => {
    const here = { lat: num(req.query.lat), lon: num(req.query.lon) };
    if (!isPoint(here)) return fail(res, 400, 'lat and lon are required');
    const radius = Math.min(num(req.query.radius) || 5, 25);
    const now = new Date();
    const list = db.vehicles
      .filter(v => v.available && !isBooked(v.id, now, now))
      .map(v => ({ ...v, miles: Math.round(milesBetween(here, v.location) * 10) / 10 }))
      .filter(v => v.miles <= radius)
      .sort((a, b) => a.miles - b.miles);
    res.json(list);
  });
  const tripFrom = (b, v) => {
    const pickup = b.pickup || v.location, dropoff = b.dropoff;
    if (!isPoint(pickup) || !isPoint(dropoff)) throw new Error('pickup and dropoff need lat and lon');
    return { pickup, dropoff, miles: Math.round(milesBetween(pickup, dropoff) * 10) / 10 };
  };
  app.post('/api/estimate', auth('driver'), (req, res) => {
    const v = db.vehicles.find(x => x.id === Number(req.body.vehicleId));
    if (!v) return fail(res, 404, 'No such vehicle');
    try {
      const trip = tripFrom(req.body, v);
      res.json({ vehicleId: v.id, ...trip, cost: estimate(v, num(req.body.hours), trip.miles, req.user.plan) });
    } catch (e) { fail(res, 400, e.message); }
  });
  function isBooked(vehicleId, start, end) {
    return db.bookings.some(b => b.vehicleId === vehicleId && b.status === 'booked' && new Date(b.start) < end && start < new Date(b.end));
  }
  app.post('/api/bookings', auth('driver'), (req, res) => {
    const b = req.body || {};
    const v = db.vehicles.find(x => x.id === Number(b.vehicleId));
    if (!v || !v.available) return fail(res, 404, 'That car is not available');
    const pay = db.payments.find(p => p.id === Number(b.paymentMethodId) && p.driverId === req.user.id);
    if (!pay) return fail(res, 400, 'Add a payment method first');
    const start = new Date(b.start), hours = num(b.hours);
    if (Number.isNaN(start.getTime())) return fail(res, 400, 'start must be a date and time');
    try {
      const trip = tripFrom(b, v);
      const cost = estimate(v, hours, trip.miles, req.user.plan);
      const end = new Date(start.getTime() + hours * 3600e3);
      if (isBooked(v.id, start, end)) return fail(res, 409, 'That car is already booked for that time');
      const booking = { id: nextId(db.bookings), vehicleId: v.id, driverId: req.user.id, start: start.toISOString(), end: end.toISOString(),
        hours, ...trip, cost, paymentMethodId: pay.id, status: 'booked' };
      db.bookings.push(booking);
      res.status(201).json(booking);
    } catch (e) { fail(res, 400, e.message); }
  });
  app.get('/api/bookings', auth('driver'), (req, res) => res.json(db.bookings.filter(b => b.driverId === req.user.id)));
  app.post('/api/bookings/:id/cancel', auth('driver'), (req, res) => {
    const b = db.bookings.find(x => x.id === Number(req.params.id) && x.driverId === req.user.id);
    if (!b) return fail(res, 404, 'No such booking');
    if (b.status !== 'booked') return fail(res, 409, `Booking is already ${b.status}`);
    b.status = 'cancelled';
    res.json(b);
  });

  // ---- General manager -----------------------------------------------------
  app.get('/api/manager/summary', auth('manager'), (_req, res) => {
    const booked = db.bookings.filter(b => b.status === 'booked');
    res.json({
      users: { drivers: count('driver'), lenders: count('lender'), managers: count('manager') },
      vehicles: { total: db.vehicles.length, available: db.vehicles.filter(v => v.available).length },
      bookings: { active: booked.length, cancelled: db.bookings.filter(b => b.status === 'cancelled').length,
        revenue: Math.round(booked.reduce((s, b) => s + b.cost.total, 0) * 100) / 100 },
      openAlerts: db.alerts.filter(a => a.status === 'open'),
      openTickets: db.tickets.filter(t => t.status === 'open').length,
    });
  });
  const count = role => [...db.users.values()].filter(u => u.role === role).length;
  app.post('/api/alerts/:id/resolve', auth('manager'), (req, res) => {
    const a = db.alerts.find(x => x.id === Number(req.params.id));
    if (!a) return fail(res, 404, 'No such alert');
    a.status = 'resolved';
    res.json(a);
  });
  /** Call center: anyone can open a support ticket; the manager sees and closes them. */
  app.post('/api/support', auth(), (req, res) => {
    const subject = String(req.body.subject || '').trim();
    if (!subject) return fail(res, 400, 'subject is required');
    const t = { id: nextId(db.tickets), from: req.user.id, subject: subject.slice(0, 120), status: 'open', at: new Date().toISOString() };
    db.tickets.push(t);
    res.status(201).json(t);
  });
  app.get('/api/support', auth('manager'), (_req, res) => res.json(db.tickets));
}
