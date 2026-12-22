import { findItem } from './menu.js';

export const TAX_RATE = 0.06; // Pennsylvania sales tax, used as a sample rate

/** A small cart: the part the original WPF kiosk never had. */
export class Cart {
  constructor() { this.lines = new Map(); }
  add(itemId, qty = 1) {
    const item = findItem(itemId);
    if (!item) throw new Error(`Unknown item: ${itemId}`);
    if (!Number.isInteger(qty) || qty < 1) throw new Error('Quantity must be a whole number of 1 or more');
    const line = this.lines.get(itemId) || { item, qty: 0 };
    line.qty = Math.min(line.qty + qty, 20);
    this.lines.set(itemId, line);
    return line.qty;
  }
  remove(itemId, qty = 1) {
    const line = this.lines.get(itemId);
    if (!line) return 0;
    line.qty -= qty;
    if (line.qty <= 0) { this.lines.delete(itemId); return 0; }
    return line.qty;
  }
  clear() { this.lines.clear(); }
  get count() { let n = 0; for (const l of this.lines.values()) n += l.qty; return n; }
  totals() {
    let cents = 0;
    for (const { item, qty } of this.lines.values()) cents += Math.round(item.price * 100) * qty;
    const tax = Math.round(cents * TAX_RATE);
    return { subtotal: cents / 100, tax: tax / 100, total: (cents + tax) / 100 };
  }
  items() { return [...this.lines.values()].map(({ item, qty }) => ({ ...item, qty, lineTotal: Math.round(item.price * 100 * qty) / 100 })); }
}

let lastOrder = 100;
/** Turns the cart into an order ticket with a short number to call out. */
export function checkout(cart, name = '') {
  if (cart.count === 0) throw new Error('Your cart is empty');
  const order = { number: ++lastOrder, name: name.trim().slice(0, 20) || 'Guest', items: cart.items(), ...cart.totals(), placedAt: new Date().toISOString() };
  cart.clear();
  return order;
}
export const money = n => `$${n.toFixed(2)}`;
