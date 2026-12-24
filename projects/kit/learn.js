// The guide on every project page: Beginner, Intermediate or Advanced.
// Changing it only shows and hides the guide's own text, so nothing in the app is reset.
(function () {
  var box = document.getElementById('learn'); if (!box) return;
  var picks = box.querySelectorAll('input[name=learn-mode]'), fold = document.getElementById('learn-fold'), body = document.getElementById('learn-body');
  // Kept for this visit only, so a new visit starts at Beginner
  function read(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function keep(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  function show(mode) {
    [].forEach.call(picks, function (p) { p.checked = p.value === mode; });
    [].forEach.call(box.querySelectorAll('[data-mode]'), function (d) { d.hidden = d.dataset.mode !== mode; });
  }
  function open(yes) {
    body.hidden = !yes; fold.setAttribute('aria-expanded', String(yes));
    fold.children[0].hidden = !yes; fold.children[1].hidden = yes;
    box.classList.toggle('is-folded', !yes);
  }
  // A page can ask for its guide to start folded on phones (data-phone="folded"). It keeps its own memory,
  // so opening the guide on another project doesn't push this app off the first screen.
  var folds = box.dataset.phone === 'folded' && matchMedia('(max-width: 820px)').matches;
  var KEY = 'rp-guide-open' + (folds ? ':' + location.pathname : '');
  [].forEach.call(picks, function (p) { p.addEventListener('change', function () { show(p.value); keep('rp-guide', p.value); open(true); keep(KEY, 'yes'); }); });
  fold.addEventListener('click', function () { var yes = body.hidden; open(yes); keep(KEY, yes ? 'yes' : 'no'); });
  var was = read('rp-guide');
  show(box.querySelector('[data-mode="' + (was || '').replace(/\W/g, '') + '"]') ? was : 'beginner');
  open(folds ? read(KEY) === 'yes' : read(KEY) !== 'no');
})();
