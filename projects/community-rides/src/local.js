import { addRoutes } from './routes.js';

/**
 * The API with no server: the same routes, called directly. It does the small part of Express's job the routes rely on.
 * @param {{sample?: boolean}} [options]
 * @returns {(method: string, path: string, body?: object, token?: string) => {status: number, body: any}}
 */
export function createLocal(options) {
  const routes = [], add = method => (pattern, ...steps) => routes.push({ method, parts: pattern.split('/'), steps });
  addRoutes({ get: add('GET'), post: add('POST'), patch: add('PATCH') }, options);
  const copy = v => JSON.parse(JSON.stringify(v));       // as if it had gone over the wire, so nothing is shared by accident
  return (method, address, body, token) => {
    const [path, query = ''] = address.split('?'), parts = path.split('/');
    const route = routes.find(r => r.method === method && r.parts.length === parts.length && r.parts.every((p, i) => p.startsWith(':') || p === parts[i]));
    if (!route) return { status: 404, body: { error: 'No such endpoint' } };
    const req = { body: copy(body ?? {}), query: Object.fromEntries(new URLSearchParams(query)), get: name => (name === 'authorization' && token ? `Bearer ${token}` : undefined),
      params: Object.fromEntries(route.parts.flatMap((p, i) => (p.startsWith(':') ? [[p.slice(1), decodeURIComponent(parts[i])]] : []))) };
    const out = { status: 200, body: null }, res = { status(code) { out.status = code; return res; }, json(data) { out.body = copy(data); return res; } };
    const run = i => route.steps[i](req, res, () => run(i + 1));
    try { run(0); } catch { return { status: 500, body: { error: 'Something went wrong' } }; }
    return out;
  };
}
