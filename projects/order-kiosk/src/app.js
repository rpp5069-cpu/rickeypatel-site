import { CATEGORIES } from './menu.js';
import { Cart, checkout, money } from './cart.js';
import { art, COVER } from './art.js';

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
function drawing(markup, cls) { const n = el('span', { class: cls }); n.innerHTML = markup; return n; }
const icon = name => drawing(`<svg class="i" aria-hidden="true"><use href="#i-${name}"/></svg>`, 'ic');
const items = n => `${n} item${n === 1 ? '' : 's'}`;
/** Tells screen readers what just changed. An amount goes last, so there's no stray full stop for Google to translate. */
const say = (text, amount) => { const n = amount == null ? '' : price(amount); if (n) n.prepend(' '); document.getElementById('live')?.replaceChildren(text, n); };
/** A price that Google Translate leaves alone. It would turn $5.99 into 5,99 €. The words around it still get translated. */
const price = (n, cls = '') => el('span', { class: `${cls} notranslate`.trim(), translate: 'no' }, money(n));

function bar(title, back) {
  return el('header', { class: 'bar' },
    back ? el('button', { class: 'back', 'data-key': 'back', onclick: back }, icon('arrow-left'), 'Back') : el('span', { class: 'sample' }, 'Practice kiosk'),
    el('h1', { tabindex: '-1' }, title),
    el('button', { class: cart.count ? 'cart-btn full' : 'cart-btn', 'data-key': 'cart', onclick: showCart }, icon('shopping-bag'), el('span', {}, `Cart (${cart.count})`), cart.count ? price(cart.totals().subtotal, 'sub') : '', el('span', { class: 'sr' }, ' View your order')));
}
/** Draws a screen. The same button keeps focus when it's still there; a new screen starts at its title. */
function render(screen, ...nodes) {
  const key = document.activeElement?.dataset?.key, same = app.dataset.screen === screen, first = !app.dataset.screen;
  app.replaceChildren(...nodes); app.dataset.screen = screen; resetIdle();
  if (first) return;
  const again = same && key && [...app.querySelectorAll('[data-key]')].find(n => n.dataset.key === key && !n.disabled);
  (again || app.querySelector('h1')).focus({ preventScroll: true });
  if (!same && app.getBoundingClientRect().top < 0) app.scrollIntoView();
}

export function showMenu() {
  render('menu', bar('What would you like?'),
    el('main', { class: 'menu' },
      el('div', { class: 'grid five' }, CATEGORIES.map(c => el('button', { class: 'tile', 'data-key': c.id, onclick: () => showCategory(c) }, drawing(art(COVER[c.id]), 'pic'), el('span', { class: 'name' }, c.name)))),
      el('div', { class: 'start' }, el('p', {}, el('b', {}, 'Can\'t decide?'), 'The kiosk can pick a lunch and a drink for you. No real order is placed.'),
        el('button', { id: 'start', 'data-key': 'start', onclick: surprise }, icon('sparkles'), 'Surprise me'))));
}
/** Adds one random lunch and one random drink, then opens the cart. */
function surprise() {
  for (const id of ['lunch', 'drinks']) {
    const { items } = CATEGORIES.find(c => c.id === id);
    cart.add(items[Math.floor(Math.random() * items.length)].id);
  }
  showCart();
}
/** The order so far, beside the menu when the screen is wide enough. */
function tray() {
  const t = cart.totals();
  return el('aside', { class: 'tray', 'aria-label': 'Your order so far' }, el('h2', {}, 'Your order'),
    cart.count ? el('ul', {}, cart.items().map(it => el('li', {}, el('b', {}, `${it.qty}×`), el('span', {}, it.name), price(it.lineTotal, 'price')))) : el('p', { class: 'soft' }, 'Nothing yet. Tap something to add it.'),
    cart.count ? el('button', { class: 'pay', 'data-key': 'review', onclick: showCart }, 'Review order, ', price(t.subtotal)) : '');
}
function showCategory(c) {
  const qty = Object.fromEntries(cart.items().map(it => [it.id, it.qty]));
  render(`category ${c.id}`, bar(c.name, showMenu),
    el('div', { class: 'browse' },
      el('nav', { class: 'cats', 'aria-label': 'Categories' }, CATEGORIES.map(x => el('button', { 'aria-current': x === c ? 'page' : null, onclick: () => showCategory(x) }, drawing(art(COVER[x.id]), 'pic'), x.name))),
      el('main', { class: 'grid six' }, c.items.map(it =>
        el('button', { class: 'tile item', 'data-key': it.id, onclick: () => { cart.add(it.id); say(`Added ${it.name}. ${items(cart.count)} in your cart:`, cart.totals().subtotal); showCategory(c); } },
          drawing(art(it.name), 'pic'), el('span', { class: 'name' }, it.name), price(it.price, 'price'), el('span', { class: qty[it.id] ? 'add on' : 'add' }, qty[it.id] ? `${qty[it.id]} in cart` : '+ Add')))),
      tray()));
  const rail = app.querySelector('.cats'), here = rail.querySelector('[aria-current]');       // on a phone the categories scroll sideways
  rail.scrollLeft = here.offsetLeft - rail.offsetLeft - 24;
}
function showCart() {
  const t = cart.totals(), none = cart.count === 0;
  const rows = cart.items().map(it => el('li', {}, drawing(art(it.name), 'pic'),
    el('span', { class: 'what' }, el('b', {}, it.name), price(it.lineTotal, 'price')),
    el('span', { class: 'qty' },
      el('button', { 'data-key': `less ${it.id}`, onclick: () => { cart.remove(it.id); say(`${it.name} removed. Total:`, cart.totals().total); showCart(); }, 'aria-label': `One less ${it.name}` }, icon('minus')),
      el('output', {}, String(it.qty)),
      el('button', { 'data-key': `more ${it.id}`, onclick: () => { cart.add(it.id); say(`${it.name} added. Total:`, cart.totals().total); showCart(); }, 'aria-label': `One more ${it.name}` }, icon('plus')))));
  if (none) return render('cart', bar('Your order', showMenu), el('main', { class: 'cart nothing' }, drawing(art(''), 'pic'), el('h2', {}, 'Your cart is empty'), el('p', { class: 'soft' }, 'Go back to the menu and tap something you like.'), el('button', { class: 'pay', onclick: showMenu }, 'See the menu')));
  const name = el('input', { id: 'name', maxlength: '20', autocomplete: 'off', value: document.getElementById('name')?.value || '' }), row = (a, n) => el('p', {}, el('span', {}, a), price(n));
  render('cart', bar('Your order', showMenu),
    el('main', { class: 'cart' }, el('ul', {}, rows),
      el('div', { class: 'sums' }, row('Subtotal', t.subtotal), row('Tax', t.tax), row('Total', t.total),
        el('label', { for: 'name' }, 'Name to call out (optional)'), name,
        el('button', { class: 'pay', onclick: () => { if (cart.count) showTicket(checkout(cart, name.value)); } }, 'Place order'),
        el('button', { class: 'clear', onclick: () => { cart.clear(); say('Cart emptied.'); showCart(); } }, icon('trash-2'), 'Empty the cart'))));
}
function showTicket(o) {
  render('ticket', bar('Thank you!'),
    el('main', { class: 'ticket' }, el('div', { class: 'slip' },
      el('p', { class: 'num' }, `Order #${o.number}`), el('p', {}, `For ${o.name}`),
      el('ul', {}, o.items.map(it => el('li', {}, el('span', {}, `${it.qty} × ${it.name}`), price(it.lineTotal)))), el('p', { class: 'total' }, el('span', {}, 'Total with tax'), price(o.total))),
      el('p', {}, 'At a real counter, you\'d pay when your number is called. This one is only practice.'),
      el('button', { class: 'pay', onclick: showMenu }, 'Start a new order')));
}
showMenu();
