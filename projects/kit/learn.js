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
  }
  [].forEach.call(picks, function (p) { p.addEventListener('change', function () { show(p.value); keep('rp-guide', p.value); open(true); keep('rp-guide-open', 'yes'); }); });
  fold.addEventListener('click', function () { var yes = body.hidden; open(yes); keep('rp-guide-open', yes ? 'yes' : 'no'); });
  var was = read('rp-guide');
  show(box.querySelector('[data-mode="' + (was || '').replace(/\W/g, '') + '"]') ? was : 'beginner');
  open(read('rp-guide-open') !== 'no');
})();
