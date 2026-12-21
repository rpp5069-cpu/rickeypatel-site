/* Small demos for the Graduate Coursework and Earlier Work sections. Everything runs in the browser; nothing is sent anywhere. */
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
  // My Shuttle: step through the CI pipeline
  document.querySelectorAll('[data-ew="ci"]').forEach(function (box) {
    var steps = JSON.parse(box.getAttribute('data-steps'));
    var list = box.querySelector('.ew-ci-list'), next = box.querySelector('.ew-ci-next');
    var label = { ok: 'Worked', bad: 'Broke', off: 'Not reached' };
    var shown = 0;
    function render() {
      list.innerHTML = '';
      steps.slice(0, shown).forEach(function (st) {
        var li = document.createElement('li'); li.className = 'ew-step ew-step-' + st[0];
        var b = document.createElement('strong'); b.textContent = st[1] + ' (' + label[st[0]] + '). ';
        li.appendChild(b); li.appendChild(document.createTextNode(st[2])); list.appendChild(li);
      });
      next.disabled = shown >= steps.length;
    }
    next.addEventListener('click', function () { if (shown < steps.length) { shown++; render(); } });
    box.querySelector('.ew-ci-reset').addEventListener('click', function () { shown = 0; render(); next.focus(); });
    render();
  });

  // Shopping list: add, cart, delete, sort, export
  document.querySelectorAll('[data-ew="shop"]').forEach(function (box) {
    var items = [{ name: 'Bread', cart: false }, { name: 'Apples', cart: true }];
    var input = box.querySelector('#ew-shop-in'), list = box.querySelector('.ew-shop-list'), out = box.querySelector('.ew-shop-out');
    function render() {
      list.innerHTML = '';
      items.forEach(function (it, i) {
        var li = document.createElement('li'); if (it.cart) li.className = 'ew-in-cart';
        var span = document.createElement('span'); span.textContent = it.name;
        var c = document.createElement('button'); c.type = 'button'; c.className = 'ew-btn ew-btn-quiet ew-mini';
        c.textContent = it.cart ? 'Uncart' : 'Cart';
        c.addEventListener('click', function () { it.cart = !it.cart; render(); });
        var d = document.createElement('button'); d.type = 'button'; d.className = 'ew-btn ew-btn-quiet ew-mini';
        d.textContent = 'Delete'; d.setAttribute('aria-label', 'Delete ' + it.name);
        d.addEventListener('click', function () { items.splice(i, 1); render(); });
        li.appendChild(span); li.appendChild(c); li.appendChild(d); list.appendChild(li);
      });
    }
    function add() { var v = input.value.trim().slice(0, 40); if (v) { items.push({ name: v, cart: false }); input.value = ''; render(); } input.focus(); }
    box.querySelector('.ew-shop-add').addEventListener('click', add);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); add(); } });
    function sortBy(dir) { items.sort(function (a, b) { return dir * a.name.localeCompare(b.name); }); render(); }
    box.querySelector('.ew-shop-asc').addEventListener('click', function () { sortBy(1); });
    box.querySelector('.ew-shop-desc').addEventListener('click', function () { sortBy(-1); });
    box.querySelector('.ew-shop-exp').addEventListener('click', function () {
      out.textContent = items.length ? items.map(function (it) { return (it.cart ? '[x] ' : '[ ] ') + it.name; }).join('\n') : '(empty list)';
    });
    render();
  });

  // Gym: path of a customer inquiry through the CRM process
  document.querySelectorAll('[data-ew="bpm"]').forEach(function (box) {
    var out = box.querySelector('.ew-bpm-out');
    function render() {
      var complex = box.querySelector('input[name="ew-bpm-c"]:checked').value === 'complex';
      var follow = box.querySelector('input[name="ew-bpm-f"]:checked').value === 'yes';
      var s = [['Member', 'Sends an inquiry to the CRM'], ['System', 'Acknowledges it automatically'], ['Customer support', 'Categorizes the request'], ['Customer support', 'Decides: simple or complex?']];
      if (complex) s.push(['Customer support', 'Escalates the request'], ['Technical support', 'Investigates and resolves the issue']);
      else s.push(['Customer support', 'Gives the first response']);
      s.push(['Member', 'Receives the response'], ['Customer support', 'Confirms the fix with the member'], ['Customer support', 'Decides: follow-up needed?']);
      if (follow) s.push(['Support team and manager', 'Review support requests for trends'], ['Support team and manager', 'Make changes based on the feedback']);
      s.push(['System', 'Documents the interaction'], ['Support team and manager', 'Train staff from what was logged'], ['Member', 'Inquiry resolved']);
      out.innerHTML = '';
      s.forEach(function (x) { var li = document.createElement('li'); var b = document.createElement('strong'); b.textContent = x[0] + ': '; li.appendChild(b); li.appendChild(document.createTextNode(x[1])); out.appendChild(li); });
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('change', render); });
    render();
  });

  // Oura class proposal: churn reduction what-if
  document.querySelectorAll('[data-ew="churn"]').forEach(function (box) {
    var r = box.querySelector('input'), pct = box.querySelector('.ew-churn-pct'), out = box.querySelector('.ew-churn-out');
    var SUBS = 100000, CHURN = 8, PER_YEAR = 71.88;
    function row(k, v) { var dt = document.createElement('dt'); dt.textContent = k; var dd = document.createElement('dd'); dd.textContent = v; out.appendChild(dt); out.appendChild(dd); }
    function render() {
      var cut = Number(r.value); pct.textContent = cut;
      var newChurn = CHURN * (1 - cut / 100);
      var kept = Math.round(SUBS * (CHURN - newChurn) / 100);
      out.innerHTML = '';
      row('Churn rate', CHURN + '% drops to ' + newChurn.toFixed(1) + '%');
      row('Subscribers kept', kept.toLocaleString('en-US'));
      row('Subscription revenue kept', '$' + Math.round(kept * PER_YEAR).toLocaleString('en-US') + ' a year');
    }
    r.addEventListener('input', render);
    render();
  });

  // CarMax BI deck: question to data and technique
  document.querySelectorAll('[data-ew="bi"]').forEach(function (box) {
    var rows = JSON.parse(box.getAttribute('data-rows'));
    var sel = box.querySelector('select'), out = box.querySelector('.ew-bi-out');
    function render() {
      var x = rows[Number(sel.value)]; out.innerHTML = '';
      [['Data to use', x[1]], ['Technique', x[2]]].forEach(function (p) { var dt = document.createElement('dt'); dt.textContent = p[0]; var dd = document.createElement('dd'); dd.textContent = p[1]; out.appendChild(dt); out.appendChild(dd); });
    }
    sel.addEventListener('change', render);
    render();
  });
  // Generic picker: choose an item, see its details
  document.querySelectorAll('[data-ew="pick"]').forEach(function (box) {
    var rows = JSON.parse(box.getAttribute('data-rows')), labels = JSON.parse(box.getAttribute('data-labels'));
    var sel = box.querySelector('select'), out = box.querySelector('.ew-pick-out');
    function render() {
      var x = rows[Number(sel.value)]; out.innerHTML = '';
      labels.forEach(function (l, i) { var dt = document.createElement('dt'); dt.textContent = l; var dd = document.createElement('dd'); dd.textContent = x[i + 1]; out.appendChild(dt); out.appendChild(dd); });
    }
    sel.addEventListener('change', render);
    render();
  });
  // Step-through list: each press reveals the next step
  document.querySelectorAll('[data-ew="walk"]').forEach(function (box) {
    var steps = JSON.parse(box.getAttribute('data-steps'));
    var list = box.querySelector('.ew-walk-list'), next = box.querySelector('.ew-walk-next');
    var shown = 1;
    function render() {
      list.innerHTML = '';
      steps.slice(0, shown).forEach(function (st) {
        var li = document.createElement('li'); li.className = 'ew-step';
        var b = document.createElement('strong'); b.textContent = st[0] + '. ';
        li.appendChild(b); li.appendChild(document.createTextNode(st[1])); list.appendChild(li);
      });
      next.disabled = shown >= steps.length;
    }
    next.addEventListener('click', function () { if (shown < steps.length) { shown++; render(); } });
    box.querySelector('.ew-walk-reset').addEventListener('click', function () { shown = 1; render(); next.focus(); });
    render();
  });

  // Seal tolerance: share of assemblies outside 0.40-0.60 mm compression
  document.querySelectorAll('[data-ew="tol"]').forEach(function (box) {
    var t = box.querySelector('.ew-tol-t'), g = box.querySelector('.ew-tol-g'), out = box.querySelector('.ew-tol-out');
    function erf(x) { var s = x < 0 ? -1 : 1; x = Math.abs(x); var k = 1 / (1 + 0.3275911 * x);
      var y = 1 - (((((1.061405429 * k - 1.453152027) * k) + 1.421413741) * k - 0.284496736) * k + 0.254829592) * k * Math.exp(-x * x); return s * y; }
    function cdf(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }
    function row(k, v) { var dt = document.createElement('dt'); dt.textContent = k; var dd = document.createElement('dd'); dd.textContent = v; out.appendChild(dt); out.appendChild(dd); }
    function render() {
      var st = Number(t.value), sg = Number(g.value), sd = Math.sqrt(st * st + sg * sg);
      box.querySelector('.ew-tol-tv').textContent = st.toFixed(3); box.querySelector('.ew-tol-gv').textContent = sg.toFixed(3);
      var out_ = cdf((0.40 - 0.50) / sd) + (1 - cdf((0.60 - 0.50) / sd));
      out.innerHTML = '';
      row('Compression spread', sd.toFixed(3) + ' mm (the two spreads add up as the square root of the sum of squares)');
      row('Outside tolerance', (100 * out_).toFixed(1) + '% of assemblies, about ' + Math.round(out_ * 1000) + ' in 1,000');
    }
    t.addEventListener('input', render); g.addEventListener('input', render);
    render();
  });

  // Threshold slider over a small lookup table
  document.querySelectorAll('[data-ew="thresh"]').forEach(function (box) {
    var rows = JSON.parse(box.getAttribute('data-rows')), r = box.querySelector('input'), out = box.querySelector('.ew-th-out');
    function render() {
      var x = rows[Number(r.value)]; box.querySelector('.ew-th-v').textContent = x[0] + 'th';
      out.innerHTML = '';
      [['Cutoff', x[2] + ' unique students over five years'], ['Electives kept', x[1] + ' of 47']].forEach(function (p) {
        var dt = document.createElement('dt'); dt.textContent = p[0]; var dd = document.createElement('dd'); dd.textContent = p[1]; out.appendChild(dt); out.appendChild(dd); });
    }
    r.addEventListener('input', render);
    render();
  });
})();
