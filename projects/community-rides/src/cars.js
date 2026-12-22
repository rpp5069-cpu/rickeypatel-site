/** Original side-view drawings of the cars. Each kind of body has its own outline. */
const BODY = {
  sedan: ['M8 47c0-8 3-11 12-13l16-3c8-8 15-12 28-12h12c11 0 18 4 27 12l18 3c8 2 11 5 11 12v5H8z', 'M42 31c6-6 12-8 22-8h4v9H40zM72 23h5c8 0 13 3 19 9H72z'],
  hatch: ['M12 47c0-8 2-12 10-14l12-3c8-9 16-13 30-13h22c12 0 20 6 25 16l9 3c5 2 6 5 6 11v5H12z', 'M42 29c6-6 12-8 22-8h3v10H40zM71 21h13c9 0 14 4 17 10H71z'],
  suv: ['M9 46c0-8 2-12 10-14l15-3c7-9 14-14 27-14h31c12 0 18 5 22 15l10 3c6 2 7 6 7 13v6H9z', 'M42 28c5-6 11-9 20-9h3v11H40zM69 19h12v11H69zM85 19h7c8 0 11 4 14 11H85z'],
  wagon: ['M8 47c0-8 3-12 11-14l16-3c8-8 15-12 27-12h38c9 0 13 3 17 13l8 3c6 2 7 6 7 12v5H8z', 'M43 30c6-6 11-8 20-8h3v9H41zM70 22h14v9H70zM88 22h11c6 0 8 3 10 9H88z'],
  van: ['M7 47c0-9 3-13 10-16l17-6C42 16 50 13 62 13h43c10 0 16 5 18 15l4 9c2 4 2 7 2 10v5H7z', 'M40 26c6-6 12-9 22-9h3v11H37zM69 17h16v11H69zM89 17h15c7 0 10 4 12 11H89z'],
};
const KIND = { Corolla: ['sedan', '#2f7fc1'], Fit: ['hatch', '#e2703a'], Outback: ['wagon', '#2f7d5b'], Pacifica: ['van', '#7b5ea7'], 'Kona Electric': ['suv', '#1f9aa0'] };
const wheel = x => `<circle cx="${x}" cy="52" r="10" fill="#1c2530"/><circle cx="${x}" cy="52" r="5" fill="#c9d3dd"/>`;
/** A car nobody has drawn yet, such as one a visitor lists, gets a plain sedan. */
export function carArt(model) {
  const [kind, paint] = KIND[model] || ['sedan', '#64748b'], [body, glass] = BODY[kind];
  return `<svg class="car" viewBox="0 0 140 66" aria-hidden="true"><ellipse cx="70" cy="60" rx="60" ry="4" fill="#0f1b2d" opacity=".14"/><path d="${body}" fill="${paint}"/><path d="M8 45h122v7H8z" fill="#0f1b2d" opacity=".16"/><path d="${glass}" fill="#dcebf5"/><path d="M8 40h9v5H8z" fill="#ffd98a"/><path d="M123 39h7v6h-7z" fill="#e4574c"/>${wheel(36)}${wheel(103)}</svg>`;
}
