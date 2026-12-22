/** Choices from my January 2020 C#/WPF form, kept as they were. */
export const BREEDS = ['Retrievers', 'German Shepherd', 'Boxers', 'Bulldogs', 'Beagles', 'Poodles'];
export const WEIGHTS = { small: 'Small, 3 to 20 lb', medium: 'Medium, 20 to 40 lb', large: 'Large, 40 lb and up' };
export const SEXES = ['Female', 'Male'];
export const NAME_IDEAS = ['Charlie', 'Cooper', 'Rocky', 'Milo', 'Rani', 'Max'];

const NAME_RE = /^[A-Za-z][A-Za-z' .-]{0,39}$/;

/**
 * Checks one application. Returns { ok, errors, value } where errors maps a
 * field name to a plain message, and value is the cleaned-up application.
 */
export function validate(input) {
  const v = {
    firstName: (input.firstName || '').trim(),
    lastName: (input.lastName || '').trim(),
    parentName: (input.parentName || '').trim(),
    breed: input.breed || '',
    weight: input.weight || '',
    sex: input.sex || '',
    dogName: (input.dogName || '').trim(),
  };
  const errors = {};
  if (!NAME_RE.test(v.firstName)) errors.firstName = 'Enter a first name using letters.';
  if (!NAME_RE.test(v.lastName)) errors.lastName = 'Enter a last name using letters.';
  if (v.parentName && !NAME_RE.test(v.parentName)) errors.parentName = 'Use letters only, or leave it blank.';
  if (!BREEDS.includes(v.breed)) errors.breed = 'Pick a breed type.';
  if (!(v.weight in WEIGHTS)) errors.weight = 'Pick a weight class.';
  if (!SEXES.includes(v.sex)) errors.sex = "Pick the dog's sex.";
  if (v.dogName && !NAME_RE.test(v.dogName)) errors.dogName = 'Pick a suggestion or type a name using letters.';
  return { ok: Object.keys(errors).length === 0, errors, value: v };
}

/** Applications kept in the browser (localStorage), newest first. */
export class ApplicationStore {
  constructor(storage, key = 'dog-adoption-applications') { this.storage = storage; this.key = key; }
  all() { try { return JSON.parse(this.storage.getItem(this.key)) || []; } catch { return []; } }
  add(app) {
    const rec = { id: `A${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`.toUpperCase(), submittedAt: new Date().toISOString(), ...app };
    this.storage.setItem(this.key, JSON.stringify([rec, ...this.all()]));
    return rec;
  }
  remove(id) { this.storage.setItem(this.key, JSON.stringify(this.all().filter(a => a.id !== id))); }
  clear() { this.storage.removeItem(this.key); }
}

const CSV_COLS = ['id', 'submittedAt', 'firstName', 'lastName', 'parentName', 'breed', 'weight', 'sex', 'dogName'];
export function toCSV(apps) {
  const esc = s => /[",\n]/.test(String(s)) ? `"${String(s).replace(/"/g, '""')}"` : String(s ?? '');
  return [CSV_COLS.join(','), ...apps.map(a => CSV_COLS.map(c => esc(a[c] ?? '')).join(','))].join('\n');
}
