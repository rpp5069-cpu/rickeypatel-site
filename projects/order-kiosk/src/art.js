/** Original drawings for the menu, built from a few shared shapes. Each is a 120 by 90 SVG. */
const svg = inside => `<svg class="art" viewBox="0 0 120 90" aria-hidden="true">${inside}</svg>`;
const shape = (tag, fill, o) => `<${tag} fill="${fill}" ${Object.entries(o).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`;
const dot = (x, y, r, fill) => shape('circle', fill, { cx: x, cy: y, r }), oval = (x, y, rx, ry, fill) => shape('ellipse', fill, { cx: x, cy: y, rx, ry });
const box = (x, y, width, height, fill, rx = 3, turn = 0) => shape('rect', fill, { x, y, width, height, rx, ...(turn ? { transform: `rotate(${turn} ${x + width / 2} ${y + height / 2})` } : {}) });
const path = (d, fill) => shape('path', fill, { d }), line = (d, stroke, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

const BREAD = '#d99a4e', CRUST = '#b97732', CRUMB = '#f3d6a2', LEAF = '#5fa345', DARK = '#3f7f35', EGG = '#ffc93c', WHITE = '#fffaf0', TOMATO = '#dd4b39', CHEESE = '#ffb52e', MEAT = '#8a4b2d', HAM = '#e9a08f', ONION = '#b98bc4', PLATE = '#dfe6ec', RED = '#c8332b';
const shade = oval(60, 82, 42, 5, '#0f1b2d1f'), plate = oval(60, 72, 52, 11, PLATE) + oval(60, 70, 40, 7, '#f6f9fb');
const leaves = (list, fill = LEAF) => list.map(([x, y, s = 1]) => path(`M${x - 11 * s} ${y}c${2 * s}-${9 * s} ${18 * s}-${11 * s} ${23 * s}-${2 * s}c-${2 * s} ${10 * s}-${19 * s} ${11 * s}-${23 * s} ${2 * s}z`, fill)).join('');
const bowl = (color, food, tops = '') => svg(shade + path('M16 44h88c-1 24-19 38-44 38S17 68 16 44z', color) + path('M90 44h14c-1 24-19 38-44 38 20-3 30-17 30-38z', '#0f1b2d22') + oval(60, 44, 44, 13, PLATE) + oval(60, 44, 39, 10, food) + tops);
const greens = leaves([[34, 42], [48, 36, 1.1], [66, 35, 1.1], [84, 41]]) + leaves([[42, 47, .9], [60, 45, 1.1], [77, 48, .9]], DARK);
const steam = line('M46 27c-5-5 4-7 0-12M60 24c-5-5 4-7 0-12M74 27c-5-5 4-7 0-12', '#9aa9b8', 2.5);
const paperCup = (color, top) => svg(shade + path('M40 28h40l-6 54H46z', color) + path('M70 28h10l-6 54h-9z', '#0f1b2d1c') + box(36, 21, 48, 9, WHITE, 4) + box(42, 15, 36, 8, '#e8edf2', 4) + path('M42.300 44h35.400l-2.200 20H44.500z', '#a9713d') + top);
const glass = (drink, extra = '', straw = RED) => svg(shade + line('M66 40 76 6', straw, 5) + path('M38 20h44l-6 62H44z', '#cfdde8') + path('M40 29h40l-5 50H45z', drink) + extra + path('M44 24h5l4 52h-4z', '#ffffff66'));
const ice = box(47, 33, 13, 13, '#ffffff80', 3, 14) + box(62, 38, 12, 12, '#ffffff80', 3, -18) + box(52, 49, 12, 12, '#ffffff66', 3, 30);
const hoagie = fill => svg(shade + path('M10 62h100c2 12-6 18-16 18H26C16 80 8 74 10 62z', BREAD) + box(10, 59, 100, 6, CRUMB, 3) + fill + path('M10 46C10 28 28 20 60 20s50 8 50 26c0 5-4 6-8 6H18c-4 0-8-1-8-6z', BREAD) + line('M36 30l7 8M55 27l7 9M75 28l7 9', CRUST, 3));
const frill = (y, fill) => path(`M10 ${y}q6 8 12 0t12 0 12 0 13 0 13 0 12 0 13 0 13 0v-7H10z`, fill);
const bun = (fill, seeds = true) => svg(shade + path('M24 64h72c1 12-6 17-14 17H38c-8 0-15-5-14-17z', BREAD) + fill + path('M22 44c0-18 16-27 38-27s38 9 38 27c0 3-2 4-5 4H27c-3 0-5-1-5-4z', BREAD) + (seeds ? [[44, 30], [56, 25], [68, 29], [78, 35], [60, 35]].map(([x, y]) => oval(x, y, 3, 1.8, CRUMB)).join('') : ''));
const roll = (inside, wrap = CRUMB) => `<g transform="rotate(-14 60 50)">${box(12, 34, 74, 34, wrap, 17) + path('M28 34h16l-10 34H26zM58 34h12l-10 34H48z', '#0f1b2d12') + oval(86, 51, 13, 17, '#e6bd7c') + oval(86, 51, 9.5, 13, WHITE) + inside}</g>`;
const spots = (fill, list, r = 5) => list.map(([x, y, k = r]) => dot(x, y, k, fill)).join('');

const DRAW = {
  'Egg & Cheese Sandwich': () => bun(path('M19 57c4-9 16-6 24-7s28-3 38 0 20 2 20 7-8 8-41 8-43-2-41-8z', WHITE) + oval(60, 56, 13, 5, EGG) + path('M26 64h68l-14 9-13-9-14 8-12-8z', CHEESE), false),
  'Bacon, Egg & Cheese Bagel': () => bun(path('M22 60q10-8 38-8t38 8-8 6-38 6-38-6z', EGG) + line('M20 65q7-7 14 0t14 0 14 0 14 0 14 0 10-1', RED, 6) + line('M20 65q7-7 14 0t14 0 14 0 14 0 14 0 10-1', '#f3b7a4', 2)).replace('</svg>', oval(60, 30, 11, 5, CRUST) + oval(60, 31, 8, 3, '#8f5a24') + '</svg>'),
  'Sausage Breakfast Bowl': () => bowl('#2f6f8f', '#ffd76a', spots('#fff3c4', [[38, 41], [58, 47], [80, 45]], 6) + [[48, 38], [66, 37], [74, 46], [44, 48]].map(([x, y]) => oval(x, y, 8, 5, MEAT) + oval(x, y - 1, 5, 2.500, '#a9643e')).join('') + spots(DARK, [[56, 41], [84, 40], [34, 45]], 2.200)),
  'Pancake Platter': () => svg(plate + [66, 58, 50, 42].map(y => oval(60, y + 3, 35, 8, CRUST) + oval(60, y, 35, 8, '#eab766')).join('') + path('M34 41c8-6 44-7 52 0 4 4-1 5-1 12 0 5-6 5-6 0s-4-6-8-4-2 14-6 14-3-13-9-13-4 8-8 8-3-8-8-9-9-5-6-8z', '#8f4a12') + box(52, 33, 17, 9, '#ffe27a', 2, -8)),
  'Breakfast Burrito': () => svg(shade + roll(spots(EGG, [[83, 45], [89, 53]], 4) + spots(MEAT, [[88, 44], [83, 55]], 3.500) + dot(85, 50, 2.500, DARK))),
  'Oatmeal Cup': () => bowl('#b5533c', '#e5cfa6', spots('#f0e0c0', [[40, 42], [74, 47]], 6) + spots('#4a5fa8', [[52, 40], [62, 44], [57, 48], [70, 40]], 5) + spots(TOMATO, [[45, 47], [80, 43]], 5) + steam),
  'Hot Coffee': () => paperCup(WHITE, ''),
  'Iced Coffee': () => glass('#8a5a36', ice, '#3f7f35'),
  'Hot Chocolate': () => svg(shade + line('M82 40c18-3 18 26-3 25', RED, 7) + path('M30 32h54v34c0 9-6 15-15 15H45c-9 0-15-6-15-15z', RED) + oval(57, 32, 27, 8, '#f0f3f6') + oval(57, 33, 23, 6, '#5b3420') + box(44, 25, 11, 9, WHITE, 3, -12) + box(57, 24, 11, 9, WHITE, 3, 10) + box(50, 31, 10, 7, WHITE, 3)),
  'Iced Tea': () => glass('#d98a2b', ice + dot(82, 22, 12, '#ffd84d') + dot(82, 22, 8.500, '#fff1a8') + line('M82 14v16M74 22h16', '#ffd84d', 1.500), '#2f6f8f'),
  'Fruit Smoothie': () => glass('#e8708c', path('M38 22c2-14 42-14 44 0 2 8-46 8-44 0z', '#f6b3c2') + dot(50, 14, 6, RED) + dot(62, 11, 5, '#4a5fa8'), '#ffb52e'),
  'Bottled Water': () => svg(shade + box(52, 4, 16, 9, '#2f6f8f', 2) + path('M52 13h16c0 8 9 9 9 18v44c0 5-3 7-7 7H50c-4 0-7-2-7-7V31c0-9 9-10 9-18z', '#a9d4ec') + box(43, 40, 34, 20, '#2f6f8f', 0) + path('M52 50c4-5 8 5 16-1', 'none') + line('M50 51q5-6 10 0t10 0', WHITE, 3) + box(48, 26, 4, 12, '#ffffff99', 2)),
  'Turkey Hoagie': () => hoagie(frill(60, LEAF) + frill(54, '#efc9a4') + box(16, 47, 88, 5, CHEESE, 2)),
  'Italian Hoagie': () => hoagie(frill(61, LEAF) + frill(56, HAM) + spots(RED, [[24, 52], [42, 52], [60, 52], [78, 52], [96, 52]], 7)),
  'Chicken Quesadilla': () => svg(plate + path('M14 68 58 26l8 42z', '#edc27d') + path('M14 68h52v5H14z', CHEESE) + path('M54 70 78 24l30 46z', '#e2ad5f') + path('M54 70h54v5H54z', CHEESE) + spots(CRUST, [[42, 56, 3], [52, 46, 3], [78, 46, 3.500], [86, 60, 3], [70, 60, 2.500]]) + spots(DARK, [[30, 71, 2], [74, 73, 2], [92, 73, 2]])),
  'Cheeseburger': () => bun(path('M18 64q6 8 12 0t12 0 12 0 12 0 12 0 12 0 12 0v-7H18z', LEAF) + box(22, 55, 76, 10, MEAT, 5) + path('M22 52h76l-16 9-14-9-16 8-14-8z', CHEESE) + box(26, 46, 68, 6, TOMATO, 3)),
  'Grilled Chicken Wrap': () => svg(shade + roll(leaves([[85, 45, .55], [87, 56, .5]]) + oval(86, 50, 5, 4, '#e0a867') + dot(82, 57, 2.500, TOMATO), '#dfe3a8')),
  'Meatball Sub': () => hoagie(frill(62, RED) + spots(MEAT, [[24, 51], [42, 51], [60, 51], [78, 51], [96, 51]], 9.500) + line('M18 48q10 8 20 0t20 0 20 0 22 1', '#ffe08a', 4)),
  'Chicken Noodle Soup': () => bowl('#d98a2b', '#f6d57e', line('M30 44q6-7 12 0t12 0 12 0 12 0 12 0M36 49q6-6 12 0t12 0 12 0 12 0', '#fff1c2', 3) + spots('#f08c2e', [[44, 39], [72, 40], [62, 50]], 4) + spots(DARK, [[54, 38], [82, 46], [38, 47]], 2.200) + steam),
  'Tomato Soup': () => bowl('#2f6f8f', '#df4f36', path('M40 44c4-7 20-7 24-2s14 5 16-1c1 9-12 9-18 6s-18 4-22-3z', '#ffd9b8') + leaves([[62, 40, .5]], DARK) + steam),
  'Mac & Cheese': () => bowl('#3f7f35', CHEESE, [[34, 42], [46, 38], [58, 42], [70, 38], [82, 43], [44, 47], [57, 49], [70, 46]].map(([x, y]) => line(`M${x - 5} ${y + 2}q5-8 10 0`, '#ffdb70', 5)).join('')),
  'French Fries': () => svg(shade + [[34, 16, -10], [42, 9, -5], [50, 14, -2], [58, 6, 1], [66, 13, 3], [73, 8, 6], [80, 17, 11]].map(([x, y, t]) => box(x, y, 7, 46, '#ffce54', 2, t) + box(x, y, 2.500, 46, '#ffe08a', 1, t)).join('') + path('M30 40q30 13 60 0l-7 42H37z', RED) + path('M50 54h20l-3 16H53z', WHITE)),
  'Mozzarella Sticks': () => svg(plate + box(18, 52, 56, 13, BREAD, 6, -5) + box(22, 39, 56, 13, '#e2ad5f', 6, 6) + spots(CRUST, [[34, 58, 1.800], [48, 57, 1.800], [40, 44, 1.800], [56, 47, 1.800], [62, 55, 1.800]]) + oval(92, 66, 15, 7, '#fff') + oval(92, 65, 11, 4.500, RED)),
  'Side Salad': () => bowl('#f0f3f6', '#7dbb55', leaves([[44, 42], [62, 38], [78, 43]]) + leaves([[54, 47]], DARK) + dot(68, 45, 6, TOMATO)),
  'Garden Salad': () => bowl('#b5533c', DARK, greens + spots(TOMATO, [[46, 39], [74, 45]], 6) + spots('#d8efb8', [[60, 41], [36, 46]], 5) + line('M80 36l8 3M66 31l6-4', '#f08c2e', 4)),
  'Chicken Caesar Salad': () => bowl('#2f6f8f', DARK, greens + box(42, 34, 26, 7, '#e0a867', 3, -10) + box(56, 41, 26, 7, '#e0a867', 3, 8) + box(34, 42, 9, 8, CRUMB, 2, 20) + box(74, 32, 9, 8, CRUMB, 2, -15) + box(52, 28, 14, 3, WHITE, 1, 12)),
  'Chef Salad': () => bowl('#d98a2b', DARK, greens + oval(46, 38, 10, 7, WHITE) + dot(46, 38, 4, EGG) + box(62, 33, 24, 5, HAM, 2, 15) + box(60, 41, 22, 5, CHEESE, 2, -8) + dot(36, 46, 5, TOMATO)),
  'Burrito Bowl': () => bowl('#7a4b8a', '#f6f1e2', path('M22 42q14-12 32-7l2 9-28 6z', '#4b3327') + path('M56 34q20-3 34 6l-26 6z', TOMATO) + path('M44 47q20-6 40-1-14 10-40 7z', LEAF) + spots(EGG, [[60, 41], [66, 44], [54, 44], [62, 47]], 3) + oval(74, 37, 7, 4, WHITE)),
  'Grain Bowl': () => bowl('#3f7f35', '#dcb87a', spots('#b98a48', [[36, 42], [44, 47], [52, 40], [84, 46], [60, 50]], 2) + leaves([[78, 38], [68, 34, .8]]) + spots('#f08c2e', [[40, 38], [50, 36], [45, 43]], 5) + spots('#9d2f5c', [[66, 45], [76, 47], [70, 40]], 5)),
  'Greek Salad': () => bowl('#2f6f8f', DARK, greens + box(46, 33, 12, 9, WHITE, 2, -12) + box(64, 38, 12, 9, WHITE, 2, 16) + spots('#3c2b52', [[40, 44], [80, 40], [60, 48]], 4.500) + spots(TOMATO, [[54, 45], [72, 32]], 5) + line('M32 40q6-7 12-2', ONION, 3)),
};
export const COVER = { breakfast: 'Pancake Platter', drinks: 'Iced Coffee', lunch: 'Cheeseburger', soups: 'Tomato Soup', salads: 'Greek Salad' };
export const art = name => (DRAW[name] || (() => svg(plate)))();
export const drawn = Object.keys(DRAW);
