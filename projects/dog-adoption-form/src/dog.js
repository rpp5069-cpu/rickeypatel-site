/** A drawn dog that follows the answers on the form. Every shape here is original. */
const LOOK = {
  '': { coat: '#b9c4cf', dark: '#9aa8b6', light: '#d9e0e7', ears: 'floppy' },
  Retrievers: { coat: '#e3b168', dark: '#c98f42', light: '#f4d7a4', ears: 'floppy' },
  'German Shepherd': { coat: '#c08a4e', dark: '#3b2f28', light: '#e2b57e', ears: 'up', saddle: true, mask: true },
  Boxers: { coat: '#c47f45', dark: '#3a2a23', light: '#fffaf2', ears: 'fold', mask: true, bib: true },
  Bulldogs: { coat: '#f3ebdf', dark: '#c49a6c', light: '#ffffff', ears: 'fold', jowls: true, patch: true },
  Beagles: { coat: '#b8703a', dark: '#6d3f22', light: '#fffaf2', ears: 'long', bib: true, blaze: true, saddle: true },
  Poodles: { coat: '#a98467', dark: '#8a6850', light: '#c4a288', ears: 'curl' },
};
const SIZE = { '': 0.88, small: 0.72, medium: 0.88, large: 1.02 };
const o = (cx, cy, rx, ry, fill, more = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`, p = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const curls = (list, fill) => list.map(([x, y, r]) => o(x, y, r, r, fill)).join('');

export function dogArt({ breed = '', weight = '' } = {}) {
  const c = LOOK[breed] || LOOK[''], poodle = c.ears === 'curl', s = SIZE[weight] ?? SIZE[''];
  const body = p('M88 104h64l6 48H82z', c.coat) + o(172, 196, 12, 30, c.dark, 'transform="rotate(38 172 196)"') + p('M78 236c-8-50 6-96 42-96s50 46 42 96z', c.coat) + (c.saddle ? p('M88 184c4-28 16-44 32-44s28 16 32 44c-20-12-44-12-64 0z', c.dark) : '') + (c.bib ? p('M104 148h32c6 26 4 56-16 78-20-22-22-52-16-78z', c.light) : '')
    + o(88, 222, 21, 19, c.coat) + o(152, 222, 21, 19, c.coat) + p('M97 176h18v58H97zM125 176h18v58h-18z', c.coat) + o(104, 236, 15, 8, c.bib || c.jowls ? c.light : c.dark) + o(136, 236, 15, 8, c.bib || c.jowls ? c.light : c.dark)
    + (poodle ? curls([[104, 216, 15], [136, 216, 15], [98, 160, 17], [120, 168, 20], [142, 160, 17]], c.light) : '');
  const ears = { floppy: p('M76 64c-20 4-24 44-10 62 14 2 20-26 20-44zM164 64c20 4 24 44 10 62-14 2-20-26-20-44z', c.dark), long: p('M76 60c-26 8-30 62-14 82 18 4 26-32 24-58zM164 60c26 8 30 62 14 82-18 4-26-32-24-58z', c.dark), up: p('M76 76 70 18l36 30zM164 76l6-58-36 30z', c.dark) + p('M82 60 79 34l17 15zM158 60l3-26-17 15z', '#e7a79a'), fold: p('M80 60c-18-10-24 4-22 28 12 2 22-6 28-20zM160 60c18-10 24 4 22 28-12 2-22-6-28-20z', c.dark), curl: curls([[70, 84, 17], [66, 104, 16], [72, 122, 13], [170, 84, 17], [174, 104, 16], [168, 122, 13]], c.dark) }[c.ears];
  const headShape = o(120, 86, c.jowls ? 52 : 46, 44, c.coat) + (c.patch ? o(142, 74, 21, 23, c.dark) : '') + (c.blaze ? p('M114 44h12l6 50h-24z', c.light) : '') + (poodle ? curls([[96, 48, 16], [120, 40, 20], [144, 48, 16]], c.coat) : '')
    + o(120, 108, c.jowls ? 36 : 25, c.jowls ? 22 : 20, c.mask ? c.dark : c.light) + (c.jowls ? p('M88 106c0 26 24 24 32 10 8 14 32 16 32-10z', c.light) : '');
  const ink = '#1c2530', line = c.mask ? '#d9c2ad' : ink;
  const face = o(101, 80, 6, 7, ink) + o(139, 80, 6, 7, ink) + o(103, 78, 2, 2, '#fff') + o(141, 78, 2, 2, '#fff') + (c.mask ? '' : '') + p('M109 97c2-6 20-6 22 0 0 7-7 11-11 11s-11-4-11-11z', c.mask ? '#0f151c' : ink) + `<path d="M120 108v7M120 115c-3 6-11 7-15 2M120 115c3 6 11 7 15 2" fill="none" stroke="${line}" stroke-width="2.6" stroke-linecap="round"/>` + p('M114 119h12v7a6 6 0 0 1-12 0z', '#e8788a');
  const collar = p('M86 134c20 12 48 12 68 0l2 11c-22 13-50 13-72 0z', '#c8332b') + o(120, 153, 9, 9, '#ffd05a');
  return `<svg class="dog" viewBox="0 0 240 256" aria-hidden="true"><ellipse cx="120" cy="244" rx="${84 * s}" ry="8" fill="#0f1b2d" opacity=".16"/><g transform="translate(${120 * (1 - s)} ${244 * (1 - s)}) scale(${s})">${c.ears === 'up' ? ears : ''}${body}${collar}${headShape}${c.ears === 'up' ? '' : ears}${face}</g></svg>`;
}
/** What the picture shows, in words. */
export function describe({ breed, weight, sex, dogName }) {
  const kind = { Retrievers: 'retriever', 'German Shepherd': 'German shepherd', Boxers: 'boxer', Bulldogs: 'bulldog', Beagles: 'beagle', Poodles: 'poodle' }[breed];
  if (!kind && !weight && !sex && !dogName) return 'Pick a breed and your dog shows up here.';
  return `${['A', weight, sex.toLowerCase(), kind || 'dog'].filter(Boolean).join(' ')}${dogName ? ` who might be called ${dogName}` : ''}.`;
}
