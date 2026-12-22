import { BREEDS, WEIGHTS, SEXES, NAME_IDEAS, validate, ApplicationStore, toCSV } from './form.js';

const store = new ApplicationStore(window.localStorage);
const form = document.getElementById('adopt');
const $ = s => document.querySelector(s);

function fill() {
  $('#breed').append(...BREEDS.map(b => new Option(b, b)));
  $('#dogName').append(...NAME_IDEAS.map(n => new Option(n, n)));
  $('#weights').append(...Object.entries(WEIGHTS).map(([k, label]) => radio('weight', k, label)));
  $('#sexes').append(...SEXES.map(s => radio('sex', s, s)));
}
function radio(name, value, label) {
  const l = document.createElement('label');
  const i = Object.assign(document.createElement('input'), { type: 'radio', name, value });
  l.append(i, ' ', label);
  return l;
}
function read() {
  const d = new FormData(form);
  return Object.fromEntries(['firstName', 'lastName', 'parentName', 'breed', 'weight', 'sex', 'dogName'].map(k => [k, d.get(k) || '']));
}
function showErrors(errors) {
  form.querySelectorAll('.err').forEach(e => { e.textContent = errors[e.dataset.for] || ''; });
  const first = Object.keys(errors)[0];
  if (first) (form.querySelector(`[name="${first}"]`))?.focus();
}
function renderList() {
  const apps = store.all();
  $('#count').textContent = apps.length;
  $('#list').replaceChildren(...apps.map(a => {
    const li = document.createElement('li');
    li.innerHTML = `<strong></strong> <span></span> <button type="button">Remove</button>`;
    li.querySelector('strong').textContent = `${a.firstName} ${a.lastName}`;
    li.querySelector('span').textContent = `${a.breed} · ${WEIGHTS[a.weight]} · ${a.sex}${a.dogName ? ` · would name it ${a.dogName}` : ''} · #${a.id}`;
    li.querySelector('button').onclick = () => { store.remove(a.id); renderList(); };
    return li;
  }));
  $('#export').disabled = apps.length === 0;
}
form.addEventListener('submit', e => {
  e.preventDefault();
  const r = validate(read());
  showErrors(r.errors);
  if (!r.ok) { $('#status').textContent = 'Please fix the highlighted fields.'; return; }
  const rec = store.add(r.value);
  form.reset(); renderList();
  $('#status').textContent = `Thanks, ${rec.firstName}. Demo entry #${rec.id} is saved in this browser. No application was sent.`;
});
form.addEventListener('reset', () => { showErrors({}); $('#status').textContent = ''; });
$('#export').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([toCSV(store.all())], { type: 'text/csv' }));
  Object.assign(document.createElement('a'), { href: url, download: 'adoption-applications.csv' }).click();
  URL.revokeObjectURL(url);
});
$('#start').addEventListener('click', () => {
  form.reset();
  const set = { firstName: 'Sam', lastName: 'Rivera', breed: 'Beagles', dogName: 'Milo' };
  for (const [k, v] of Object.entries(set)) form.elements.namedItem(k).value = v;
  for (const s of ['[name=weight][value=medium]', '[name=sex][value=Male]']) form.querySelector(s).checked = true;
  $('#status').textContent = 'Example filled in. Change anything you like, then press Save demo entry.';
  form.querySelector('[type=submit]').focus();
});
fill(); renderList();
