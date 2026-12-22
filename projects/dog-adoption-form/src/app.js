import { BREEDS, WEIGHTS, SEXES, NAME_IDEAS, validate, ApplicationStore, toCSV } from './form.js';
import { dogArt, describe } from './dog.js';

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
/** The dog follows the answers. It only redraws when one of them changes. */
let drawn = null;
function drawDog() {
  const v = read(), key = [v.breed, v.weight, v.sex, v.dogName].join('|'); if (key === drawn) return; drawn = key;
  $('#dog').innerHTML = dogArt(v); $('#dog-says').textContent = describe(v);
}
const NEEDED = { firstName: 'First name', lastName: 'Last name', breed: 'Breed type', weight: 'Weight class', sex: 'Sex' };
const touched = new Set();
/** Counts the required answers that would pass, so the bar matches what saving checks. */
function progress() {
  const { errors } = validate(read()), left = Object.keys(NEEDED).filter(k => errors[k]), all = Object.keys(NEEDED).length;
  $('#done').textContent = `${all - left.length} of ${all} required answers done`;
  $('#nextup').textContent = left.length ? `Next: ${NEEDED[left[0]].toLowerCase()}` : 'Ready to save';
  $('#fill').style.width = `${100 * (all - left.length) / all}%`;
  $('.progress').classList.toggle('all', !left.length);
  drawDog();
  return errors;
}
/** Shows the message for fields the person has already left, and clears it once it's fixed. */
function checkTouched() {
  const errors = progress();
  form.querySelectorAll('.err').forEach(e => { const k = e.dataset.for; if (!touched.has(k)) return; e.textContent = errors[k] || ''; form.querySelectorAll(`[name="${k}"]`).forEach(f => f.setAttribute('aria-invalid', String(!!errors[k]))); });
}
form.addEventListener('input', checkTouched);
form.addEventListener('focusout', e => { const k = e.target.name; if (!k || (e.relatedTarget && e.relatedTarget.name === k)) return; if (e.target.type !== 'radio' && !e.target.value && !touched.has(k)) return; touched.add(k); checkTouched(); });
function showErrors(errors) {
  form.querySelectorAll('.err').forEach(e => { const k = e.dataset.for; e.textContent = errors[k] || ''; if (errors[k]) touched.add(k); form.querySelectorAll(`[name="${k}"]`).forEach(f => f.setAttribute('aria-invalid', String(!!errors[k]))); });
  const first = Object.keys(errors)[0];
  if (first) (form.querySelector(`[name="${first}"]`))?.focus();
}
function renderList() {
  const apps = store.all();
  $('#count').textContent = apps.length;
  $('#list').replaceChildren(...apps.map(a => {
    const li = document.createElement('li');
    li.innerHTML = `<div><strong></strong> <small></small></div> <button type="button">Remove</button>`;
    li.querySelector('strong').textContent = `${a.firstName} ${a.lastName}`;
    li.querySelector('small').textContent = `${a.breed}, ${WEIGHTS[a.weight].toLowerCase()}, ${a.sex.toLowerCase()}${a.dogName ? `, would name it ${a.dogName}` : ''}. Entry ${a.id}`;
    li.querySelector('button').setAttribute('aria-label', `Remove the entry for ${a.firstName} ${a.lastName}`);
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
form.addEventListener('reset', () => { touched.clear(); showErrors({}); $('#status').textContent = ''; setTimeout(progress); });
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
  progress();
  $('#status').textContent = 'Example filled in. Change anything you like, then press Save demo entry.';
  form.querySelector('[type=submit]').focus();
});
fill(); renderList(); progress();
