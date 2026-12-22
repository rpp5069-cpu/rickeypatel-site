import { CATEGORIES } from './menu.js';
import { Cart, checkout, money } from './cart.js';

const cart = new Cart();
const app = document.getElementById('app');
const IDLE_MS = 60000; // a walk-away customer's cart clears after a minute
let idleTimer;

function resetIdle() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => { cart.clear(); showMenu(); }, IDLE_MS);
}
['pointerdown', 'keydown'].forEach(e => document.addEventListener(e, resetIdle));

function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v);
  }
  kids.flat().forEach(k => n.append(k));
  return n;
}
function bar(title, back) {
  return el('header', { class: 'bar' },
    back ? el('button', { class: 'back', onclick: back }, '← Back') : el('span'),
    el('h1', {}, title),
    el('button', { class: 'cart-btn', onclick: showCart, 'aria-label': `View cart, ${cart.count} item${cart.count === 1 ? '' : 's'}` }, `Cart (${cart.count})`, cart.count ? el('span', { class: 'sub' }, money(cart.totals().subtotal)) : ''));
}
function render(...nodes) { app.replaceChildren(...nodes); resetIdle(); }

export function showMenu() {
  render(bar('What would you like?'),
    el('div', { class: 'start' }, el('p', {}, el('b', {}, 'Hungry?'), 'Pick a category, tap what you want, then open your cart. Or let the kiosk choose a lunch and a drink. No real order is placed.'),
      el('button', { id: 'start', onclick: surprise }, 'Surprise me')),
    el('main', { class: 'grid five' }, CATEGORIES.map(c => el('button', { class: 'tile', onclick: () => showCategory(c) }, c.name))));
}
/** Adds one random lunch and one random drink, then opens the cart. */
function surprise() {
  for (const id of ['lunch', 'drinks']) {
    const { items } = CATEGORIES.find(c => c.id === id);
    cart.add(items[Math.floor(Math.random() * items.length)].id);
  }
  showCart();
}
function showCategory(c) {
  render(bar(c.name, showMenu),
    el('nav', { class: 'cats', 'aria-label': 'Categories' }, CATEGORIES.map(x => el('button', { 'aria-current': x === c ? 'page' : null, onclick: () => showCategory(x) }, x.name))),
    el('main', { class: 'grid six' }, c.items.map(it =>
      el('button', { class: 'tile item', onclick: () => { cart.add(it.id); showCategory(c); } },
        el('span', { class: 'name' }, it.name), el('span', { class: 'price' }, money(it.price)), el('span', { class: 'add' }, '+ Add')))));
}
function showCart() {
  const t = cart.totals();
  const rows = cart.items().map(it => el('li', {},
    el('span', {}, `${it.qty} × ${it.name}`), el('span', {}, money(it.lineTotal)),
    el('span', { class: 'qty' },
      el('button', { onclick: () => { cart.remove(it.id); showCart(); }, 'aria-label': `One less ${it.name}` }, '−'),
      el('button', { onclick: () => { cart.add(it.id); showCart(); }, 'aria-label': `One more ${it.name}` }, '+'))));
  const name = el('input', { id: 'name', placeholder: 'Name for your order (optional)', maxlength: '20' });
  render(bar('Your order', showMenu),
    el('main', { class: 'cart' },
      rows.length ? el('ul', {}, rows) : el('p', {}, 'Your cart is empty.'),
      el('p', { class: 'sum' }, `Subtotal ${money(t.subtotal)} · Tax ${money(t.tax)} · Total ${money(t.total)}`),
      name,
      el('button', { class: 'pay', disabled: cart.count === 0, onclick: () => { if (cart.count) showTicket(checkout(cart, name.value)); } }, 'Place order')));
}
function showTicket(o) {
  render(bar('Thank you!'),
    el('main', { class: 'ticket' },
      el('p', { class: 'num' }, `Order #${o.number}`), el('p', {}, `For ${o.name} · ${money(o.total)}`),
      el('p', {}, 'Please pay at the counter when your number is called.'),
      el('button', { class: 'pay', onclick: showMenu }, 'Start a new order')));
}
showMenu();
