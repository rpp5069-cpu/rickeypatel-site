/* Small demos for the Earlier Work section. Everything runs in the browser; nothing is sent anywhere. */
(function () {
  // Touchscreen kiosk screen flow
  document.querySelectorAll('[data-ew="kiosk"]').forEach(function (box) {
    var menu = JSON.parse(box.getAttribute('data-menu'));
    var home = box.querySelector('.ew-kiosk-home');
    var view = box.querySelector('.ew-kiosk-cat-view');
    var title = view.querySelector('.ew-kiosk-title');
    var list = view.querySelector('.ew-kiosk-items');
    var back = view.querySelector('.ew-kiosk-back');
    box.querySelectorAll('.ew-kiosk-cat').forEach(function (b) {
      b.addEventListener('click', function () {
        var cat = b.getAttribute('data-cat');
        title.textContent = cat;
        list.innerHTML = '';
        menu[cat].forEach(function (item) { var li = document.createElement('li'); li.textContent = item; list.appendChild(li); });
        home.hidden = true; view.hidden = false; back.focus();
      });
    });
    back.addEventListener('click', function () { view.hidden = true; home.hidden = false; box.querySelector('.ew-kiosk-cat').focus(); });
  });

  // RSA round trip with tiny textbook primes
  document.querySelectorAll('[data-ew="rsa"]').forEach(function (box) {
    var N = 3233n, E = 17n, D = 2753n;
    function modpow(b, e, m) { var r = 1n; b %= m; while (e > 0n) { if (e & 1n) r = (r * b) % m; b = (b * b) % m; e >>= 1n; } return r; }
    var input = box.querySelector('.ew-input'), out = box.querySelector('.ew-rsa-out');
    function row(k, v) { var dt = document.createElement('dt'); dt.textContent = k; var dd = document.createElement('dd'); dd.textContent = v; out.appendChild(dt); out.appendChild(dd); }
    function run() {
      var text = input.value.slice(0, 24);
      var codes = Array.from(text).map(function (c) { return BigInt(Math.min(c.codePointAt(0), 3232)); });
      var cipher = codes.map(function (m) { return modpow(m, E, N); });
      var back = cipher.map(function (c) { return modpow(c, D, N); });
      out.innerHTML = '';
      row('Character codes', codes.join(' ') || '(empty)');
      row('Encrypted (c = m^17 mod 3233)', cipher.join(' ') || '(empty)');
      row('Decrypted (m = c^2753 mod 3233)', back.join(' ') || '(empty)');
      row('Text again', back.map(function (m) { return String.fromCodePoint(Number(m)); }).join(''));
    }
    box.querySelector('.ew-rsa-go').addEventListener('click', run);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); run(); } });
  });

  // Dog adoption form: shows a summary, sends nothing
  document.querySelectorAll('[data-ew="dog"] form').forEach(function (f) {
    var out = f.querySelector('.ew-dog-out');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = f.querySelector('#ew-dog-first').value.trim();
      var last = f.querySelector('#ew-dog-last').value.trim();
      var who = (first + ' ' + last).trim() || 'You';
      var w = f.querySelector('input[name="ew-dog-w"]:checked').value;
      var s = f.querySelector('input[name="ew-dog-s"]:checked').value;
      out.textContent = who + ' picked: ' + f.querySelector('#ew-dog-breed').value + ', ' + s.toLowerCase() + ', ' + w.charAt(0).toLowerCase() + w.slice(1) + ', name idea ' + f.querySelector('#ew-dog-name').value + '.';
    });
    f.addEventListener('reset', function () { out.textContent = ''; });
  });
})();
