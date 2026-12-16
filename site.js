// ── Demo modal ────────────────────────────────────────────────────────────
(function () {
  var LABELS = {
    gcp:  'JOB POSTINGS PIPELINE  ·  GCP / DATAFLOW / BIGQUERY',
    rjld: 'RELIGIOUS JOB LISTINGS  ·  ROBERTA / VERTEX AI',
    roar: 'HEALTHCARE AI CAPSTONE  ·  ROAR HPC / DUCKDB'
  };
  window.rpOpenDemo = function (btn) {
    var tab   = btn.dataset.tab;
    var label = LABELS[tab] || 'RESEARCH DASHBOARD';
    var overlay = document.getElementById('rp-demo-overlay');
    if (!overlay) return;
    document.getElementById('rp-demo-label').textContent = 'D.ENG. RESEARCH DASHBOARD  ·  ' + label;
    document.getElementById('rp-demo-frame').src = 'research-demo.html#' + tab;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  window.rpCloseDemo = function () {
    var overlay = document.getElementById('rp-demo-overlay');
    if (!overlay) return;
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(function () {
      var frame = document.getElementById('rp-demo-frame');
      if (frame) frame.src = '';
    }, 300);
  };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { rpCloseDemo(); return; }
    /* Focus trap inside modal */
    var overlay = document.getElementById('rp-demo-overlay');
    if (!overlay || !overlay.classList.contains('open')) return;
    if (e.key !== 'Tab') return;
    var modal = document.getElementById('rp-demo-modal');
    if (!modal) return;
    var focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    var first = focusable[0], last = focusable[focusable.length - 1];
    if (!first) return;
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  /* Move focus into modal when opened */
  var _rpDemoOrigFocus = null;
  var _rpOpenOrig = window.rpOpenDemo;
  window.rpOpenDemo = function (btn) {
    _rpDemoOrigFocus = document.activeElement;
    _rpOpenOrig(btn);
    setTimeout(function () {
      var closeBtn = document.getElementById('rp-demo-close');
      if (closeBtn) closeBtn.focus();
    }, 50);
  };
  var _rpCloseOrig = window.rpCloseDemo;
  window.rpCloseDemo = function () {
    _rpCloseOrig();
    if (_rpDemoOrigFocus) { setTimeout(function () { _rpDemoOrigFocus.focus(); _rpDemoOrigFocus = null; }, 50); }
  };
})();

function rpReady(fn) {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
  else fn();
}

// ── Theme toggle ──────────────────────────────────────────────────────────
(function () {
  var saved = null; try { saved = localStorage.getItem('rp-theme'); } catch (e) {}
  if (saved) document.documentElement.setAttribute('data-theme', saved);

  function isDark() {
    var t = document.documentElement.getAttribute('data-theme');
    return t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
  function syncIcon() {
    var moon = document.getElementById('icon-moon');
    var sun  = document.getElementById('icon-sun');
    var dark = isDark();
    if (moon) { if (dark) moon.setAttribute('hidden',''); else moon.removeAttribute('hidden'); }
    if (sun)  { if (!dark) sun.setAttribute('hidden',''); else sun.removeAttribute('hidden'); }
    var btn = document.getElementById('theme-btn');
    if (btn) btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  window.toggleTheme = function () {
    var next = isDark() ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('rp-theme', next); } catch (e) {}
    syncIcon();
  };
  rpReady(syncIcon);
})();

// ── Stack tag filtering (home page) ───────────────────────────────────────
(function () {
  rpReady(function () {
    var filterTags = document.querySelectorAll('.stack-tag[data-filter]');
    var allTag = document.querySelector('.stack-tag-all');
    if (!filterTags.length && !allTag) return;

    var featGrid = document.querySelector('.feat-grid');

    function showAll() {
      filterTags.forEach(function (t) { t.classList.remove('active'); });
      if (allTag) allTag.classList.add('active');
      document.querySelectorAll('.feat-card').forEach(function (card) {
        card.style.display = '';
        card.removeAttribute('data-hidden');
      });
      if (featGrid) featGrid.removeAttribute('data-filtered');
      var countEl = document.getElementById('stack-match-count');
      if (countEl) countEl.textContent = '';
    }

    // Make every tag work from the keyboard like a button (Tab to it, Enter or Space to press)
    function makeButton(tag) {
      tag.setAttribute('role', 'button');
      tag.setAttribute('tabindex', '0');
      tag.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tag.click(); }
      });
    }
    function syncPressed() {
      if (allTag) allTag.setAttribute('aria-pressed', allTag.classList.contains('active') ? 'true' : 'false');
      filterTags.forEach(function (t) { t.setAttribute('aria-pressed', t.classList.contains('active') ? 'true' : 'false'); });
    }
    if (allTag) makeButton(allTag);
    filterTags.forEach(makeButton);

    if (allTag) {
      allTag.classList.add('active');
      allTag.addEventListener('click', function () { showAll(); syncPressed(); });
    }

    filterTags.forEach(function (tag) {
      tag.addEventListener('click', function () {
        var wasActive = tag.classList.contains('active');
        if (allTag) allTag.classList.remove('active');
        filterTags.forEach(function (t) { t.classList.remove('active'); });
        document.querySelectorAll('.feat-card').forEach(function (card) {
          card.style.display = '';
          card.removeAttribute('data-hidden');
        });
        if (!wasActive) {
          tag.classList.add('active');
          var f = tag.dataset.filter.toLowerCase();
          var matchCount = 0;
          document.querySelectorAll('.feat-card').forEach(function (card) {
            var tags = (card.dataset.tags || '').split(',').map(function (t) { return t.trim().toLowerCase(); });
            var matches = tags.indexOf(f) !== -1;
            if (!matches) { card.style.display = 'none'; card.setAttribute('data-hidden', 'true'); }
            else { matchCount++; }
          });
          if (featGrid) featGrid.setAttribute('data-filtered', 'true');
          var countEl = document.getElementById('stack-match-count');
          if (countEl) countEl.textContent = matchCount + ' project' + (matchCount === 1 ? '' : 's');
        } else {
          showAll();
        }
        syncPressed();
      });
    });
    syncPressed();
  });
})();

// ── Contact form (Web3Forms) ──────────────────────────────────────────────
// Submits to Web3Forms, which emails the message to Rp. Works on GitHub Pages
// (Netlify Forms only worked while the site was hosted on Netlify).
(function () {
  rpReady(function () {
    var form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var honeypot = form.querySelector('[name="botcheck"]');
      if (honeypot && honeypot.checked) return;
      var statusEl = document.getElementById('cf-status');
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var btn = form.querySelector('[type=submit]');
      if (btn) btn.disabled = true;
      if (statusEl) { statusEl.textContent = 'Sending…'; statusEl.className = 'sending'; }

      var data = {};
      new FormData(form).forEach(function (v, k) { if (k !== 'botcheck') data[k] = v; });
      data.subject = 'rickeypatel.com — ' + (data.inquiry_type || 'Message') + ' from ' + (data.name || 'a visitor');
      data.replyto = data.email;

      fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (j) {
          if (!res.ok || !j.success) throw new Error(j.message || ('HTTP ' + res.status));
        });
      })
      .then(function () {
        if (window.rpTrack) window.rpTrack('contact form: sent (' + (data.inquiry_type || 'other') + ')', '/contact.html');
        if (statusEl) {
          statusEl.textContent = 'Message sent — I\'ll be in touch.';
          statusEl.className = 'success';
        }
        form.reset();
      })
      .catch(function () {
        if (statusEl) {
          statusEl.textContent = 'Something went wrong — please email rpp5069@gmail.com directly.';
          statusEl.className = 'error';
        }
      })
      .finally(function () {
        if (btn) btn.disabled = false;
      });
    });
  });
})();

// ── Skill-demand chart (research page) ──────────────────────────────────
(function () {
  rpReady(function () {
    var wrap = document.getElementById('skills-chart');
    if (!wrap) return;

    fetch('../data/skills_by_domain.json')
      .then(function (r) { return r.json(); })
      .catch(function () { return null; })
      .then(function (data) {
        if (!data || !data.rows || !data.rows.length) return;
        wrap.removeAttribute('hidden');
        renderSkillsChart(data);
      });

    function renderSkillsChart(data) {
      var domains = data.domains || [];
      var rows    = data.rows   || [];
      var controlEl = document.getElementById('skills-chart-controls');
      var svgEl     = document.getElementById('skills-chart-svg');
      var activeDomain = domains[0] || null;

      domains.forEach(function (d) {
        var btn = document.createElement('button');
        btn.className = 'chart-filter-btn' + (d === activeDomain ? ' active' : '');
        btn.textContent = d;
        btn.addEventListener('click', function () {
          activeDomain = d;
          document.querySelectorAll('.chart-filter-btn').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          draw();
        });
        controlEl.appendChild(btn);
      });

      function draw() {
        var filtered = rows.filter(function (r) { return r.domain === activeDomain; });
        if (!filtered.length) { svgEl.innerHTML = ''; return; }

        var W = 560, H = 180, padL = 36, padB = 28, padT = 10, padR = 10;
        var periods = filtered.map(function (r) { return r.period; });
        var values  = filtered.map(function (r) { return r.value; });
        var maxVal  = Math.max.apply(null, values) || 1;
        var xStep   = (W - padL - padR) / Math.max(periods.length - 1, 1);
        var yScale  = (H - padT - padB) / maxVal;

        var pts = values.map(function (v, i) {
          return [(padL + i * xStep).toFixed(1), (H - padB - v * yScale).toFixed(1)];
        });
        var polyline = pts.map(function (p) { return p.join(','); }).join(' ');

        var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" aria-label="Skill demand over time for ' + activeDomain + '">';
        svg += '<polyline points="' + polyline + '" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>';
        pts.forEach(function (p, i) {
          svg += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="var(--accent)"/>';
          svg += '<text x="' + p[0] + '" y="' + (H - 6) + '" font-size="9" fill="var(--fg-muted)" text-anchor="middle" font-family="var(--sans)">' + (periods[i] || '') + '</text>';
        });
        svg += '</svg>';
        svgEl.innerHTML = svg;
      }

      draw();
    }
  });
})();

// ── BibTeX cite toggle ───────────────────────────────────────────────────
window.rpToggleCite = function (btn) {
  var block = btn.nextElementSibling;
  if (!block) return;
  /* Support both old PRE and new .cite-block wrapper */
  var isOpen = block.hasAttribute('hidden');
  if (isOpen) {
    block.removeAttribute('hidden');
    if (!block.hasAttribute('tabindex')) block.setAttribute('tabindex', '0');
    btn.setAttribute('aria-expanded', 'true');
    btn.textContent = 'Hide BibTeX';
    /* Add copy button if not already there */
    if (block.classList.contains('cite-block') && !block.querySelector('.cite-copy')) {
      var copyBtn = document.createElement('button');
      copyBtn.className = 'cite-copy';
      copyBtn.textContent = 'Copy BibTeX';
      copyBtn.addEventListener('click', function () {
        var pre = block.querySelector('pre');
        if (!pre) return;
        navigator.clipboard.writeText(pre.textContent || '').then(function () {
          copyBtn.textContent = 'Copied!';
          copyBtn.classList.add('copied');
          setTimeout(function () {
            copyBtn.textContent = 'Copy BibTeX';
            copyBtn.classList.remove('copied');
          }, 2000);
        }).catch(function () {
          copyBtn.textContent = 'Copy failed';
          setTimeout(function () { copyBtn.textContent = 'Copy BibTeX'; }, 2000);
        });
      });
      block.appendChild(copyBtn);
    }
  } else {
    block.setAttribute('hidden', '');
    btn.setAttribute('aria-expanded', 'false');
    btn.textContent = 'BibTeX';
  }
};

// ── Language picker ───────────────────────────────────────────────────────
(function () {
  var LANGS = [
    { code:'af',    en:'Afrikaans',              native:'Afrikaans' },
    { code:'sq',    en:'Albanian',               native:'Shqip' },
    { code:'am',    en:'Amharic',                native:'አማርኛ' },
    { code:'ar',    en:'Arabic',                 native:'العربية' },
    { code:'hy',    en:'Armenian',               native:'Հայերեն' },
    { code:'az',    en:'Azerbaijani',            native:'Azərbaycan' },
    { code:'eu',    en:'Basque',                 native:'Euskara' },
    { code:'be',    en:'Belarusian',             native:'Беларуская' },
    { code:'bn',    en:'Bengali',                native:'বাংলা' },
    { code:'bs',    en:'Bosnian',                native:'Bosanski' },
    { code:'bg',    en:'Bulgarian',              native:'Български' },
    { code:'ca',    en:'Catalan',                native:'Català' },
    { code:'ceb',   en:'Cebuano',                native:'Binisaya' },
    { code:'ny',    en:'Chichewa',               native:'Chichewa' },
    { code:'zh-CN', en:'Chinese (Simplified)',   native:'中文（简体）' },
    { code:'zh-TW', en:'Chinese (Traditional)',  native:'中文（繁體）' },
    { code:'co',    en:'Corsican',               native:'Corsu' },
    { code:'hr',    en:'Croatian',               native:'Hrvatski' },
    { code:'cs',    en:'Czech',                  native:'Čeština' },
    { code:'da',    en:'Danish',                 native:'Dansk' },
    { code:'nl',    en:'Dutch',                  native:'Nederlands' },
    { code:'eo',    en:'Esperanto',              native:'Esperanto' },
    { code:'et',    en:'Estonian',               native:'Eesti' },
    { code:'tl',    en:'Filipino',               native:'Filipino' },
    { code:'fi',    en:'Finnish',                native:'Suomi' },
    { code:'fr',    en:'French',                 native:'Français' },
    { code:'fy',    en:'Frisian',                native:'Frysk' },
    { code:'gl',    en:'Galician',               native:'Galego' },
    { code:'ka',    en:'Georgian',               native:'ქართული' },
    { code:'de',    en:'German',                 native:'Deutsch' },
    { code:'el',    en:'Greek',                  native:'Ελληνικά' },
    { code:'gu',    en:'Gujarati',               native:'ગુજરાતી' },
    { code:'ht',    en:'Haitian Creole',         native:'Kreyòl Ayisyen' },
    { code:'ha',    en:'Hausa',                  native:'Hausa' },
    { code:'haw',   en:'Hawaiian',               native:'ʻŌlelo Hawaiʻi' },
    { code:'iw',    en:'Hebrew',                 native:'עברית' },
    { code:'hi',    en:'Hindi',                  native:'हिन्दी' },
    { code:'hmn',   en:'Hmong',                  native:'Hmoob' },
    { code:'hu',    en:'Hungarian',              native:'Magyar' },
    { code:'is',    en:'Icelandic',              native:'Íslenska' },
    { code:'ig',    en:'Igbo',                   native:'Igbo' },
    { code:'id',    en:'Indonesian',             native:'Bahasa Indonesia' },
    { code:'ga',    en:'Irish',                  native:'Gaeilge' },
    { code:'it',    en:'Italian',                native:'Italiano' },
    { code:'ja',    en:'Japanese',               native:'日本語' },
    { code:'jv',    en:'Javanese',               native:'Basa Jawa' },
    { code:'kn',    en:'Kannada',                native:'ಕನ್ನಡ' },
    { code:'kk',    en:'Kazakh',                 native:'Қазақша' },
    { code:'km',    en:'Khmer',                  native:'ភាសាខ្មែរ' },
    { code:'ko',    en:'Korean',                 native:'한국어' },
    { code:'ku',    en:'Kurdish (Kurmanji)',      native:'Kurdî' },
    { code:'ky',    en:'Kyrgyz',                 native:'Кыргызча' },
    { code:'lo',    en:'Lao',                    native:'ລາວ' },
    { code:'la',    en:'Latin',                  native:'Latina' },
    { code:'lv',    en:'Latvian',                native:'Latviešu' },
    { code:'lt',    en:'Lithuanian',             native:'Lietuvių' },
    { code:'lb',    en:'Luxembourgish',          native:'Lëtzebuergesch' },
    { code:'mk',    en:'Macedonian',             native:'Македонски' },
    { code:'mg',    en:'Malagasy',               native:'Malagasy' },
    { code:'ms',    en:'Malay',                  native:'Bahasa Melayu' },
    { code:'ml',    en:'Malayalam',              native:'മലയാളം' },
    { code:'mt',    en:'Maltese',                native:'Malti' },
    { code:'mi',    en:'Maori',                  native:'Te Reo Māori' },
    { code:'mr',    en:'Marathi',                native:'मराठी' },
    { code:'mn',    en:'Mongolian',              native:'Монгол' },
    { code:'my',    en:'Myanmar (Burmese)',       native:'မြန်မာ' },
    { code:'ne',    en:'Nepali',                 native:'नेपाली' },
    { code:'no',    en:'Norwegian',              native:'Norsk' },
    { code:'or',    en:'Odia',                   native:'ଓଡ଼ିଆ' },
    { code:'ps',    en:'Pashto',                 native:'پښتو' },
    { code:'fa',    en:'Persian',                native:'فارسی' },
    { code:'pl',    en:'Polish',                 native:'Polski' },
    { code:'pt',    en:'Portuguese',             native:'Português' },
    { code:'pa',    en:'Punjabi',                native:'ਪੰਜਾਬੀ' },
    { code:'ro',    en:'Romanian',               native:'Română' },
    { code:'ru',    en:'Russian',                native:'Русский' },
    { code:'sm',    en:'Samoan',                 native:'Gagana Samoa' },
    { code:'gd',    en:'Scots Gaelic',           native:'Gàidhlig' },
    { code:'sr',    en:'Serbian',                native:'Српски' },
    { code:'st',    en:'Sesotho',                native:'Sesotho' },
    { code:'sn',    en:'Shona',                  native:'chiShona' },
    { code:'sd',    en:'Sindhi',                 native:'سنڌي' },
    { code:'si',    en:'Sinhala',                native:'සිංහල' },
    { code:'sk',    en:'Slovak',                 native:'Slovenčina' },
    { code:'sl',    en:'Slovenian',              native:'Slovenščina' },
    { code:'so',    en:'Somali',                 native:'Soomaali' },
    { code:'es',    en:'Spanish',                native:'Español' },
    { code:'su',    en:'Sundanese',              native:'Basa Sunda' },
    { code:'sw',    en:'Swahili',                native:'Kiswahili' },
    { code:'sv',    en:'Swedish',                native:'Svenska' },
    { code:'tg',    en:'Tajik',                  native:'Тоҷикӣ' },
    { code:'ta',    en:'Tamil',                  native:'தமிழ்' },
    { code:'tt',    en:'Tatar',                  native:'Татар' },
    { code:'te',    en:'Telugu',                 native:'తెలుగు' },
    { code:'th',    en:'Thai',                   native:'ภาษาไทย' },
    { code:'tr',    en:'Turkish',                native:'Türkçe' },
    { code:'tk',    en:'Turkmen',                native:'Türkmen' },
    { code:'uk',    en:'Ukrainian',              native:'Українська' },
    { code:'ur',    en:'Urdu',                   native:'اردو' },
    { code:'ug',    en:'Uyghur',                 native:'ئۇيغۇرچە' },
    { code:'uz',    en:'Uzbek',                  native:'Oʻzbekcha' },
    { code:'vi',    en:'Vietnamese',             native:'Tiếng Việt' },
    { code:'cy',    en:'Welsh',                  native:'Cymraeg' },
    { code:'xh',    en:'Xhosa',                  native:'isiXhosa' },
    { code:'yi',    en:'Yiddish',                native:'ייִדיש' },
    { code:'yo',    en:'Yoruba',                 native:'Yorùbá' },
    { code:'zu',    en:'Zulu',                   native:'isiZulu' }
  ];

  var RTL = { ar:1, fa:1, iw:1, ur:1, yi:1, ps:1, sd:1, ug:1 };

  var _currentLang = 'en';

  function readStorage() {
    try { return localStorage.getItem('rp-lang') || 'en'; } catch(e) { return 'en'; }
  }

  function writeStorage(lang) {
    try { localStorage.setItem('rp-lang', lang); } catch(e) {}
  }

  function setGoogCookie(lang) {
    var val = lang === 'en' ? '' : '/en/' + lang;
    document.cookie = 'googtrans=' + val + '; path=/; SameSite=Lax';
    try {
      document.cookie = 'googtrans=' + val + '; path=/; domain=' + window.location.hostname + '; SameSite=Lax';
    } catch(e) {}
  }

  function loadGT(callback) {
    if (window._gtLoaded) { if (callback) setTimeout(callback, 0); return; }
    window._gtLoaded = true;
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({
        pageLanguage: 'en',
        autoDisplay: false
      }, 'google_translate_element');
      if (callback) setTimeout(callback, 500);
    };
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.async = true;
    document.head.appendChild(s);
  }

  function triggerGT(lang) {
    function doIt() {
      var sel = document.querySelector('.goog-te-combo');
      if (!sel) { setTimeout(doIt, 300); return; }
      sel.value = lang;
      sel.dispatchEvent(new Event('change'));
    }
    doIt();
  }

  function pickLang(lang) {
    _currentLang = lang;
    writeStorage(lang);
    setGoogCookie(lang);
    closePicker();
    updateGlobeState();

    // Update dir attribute for RTL languages
    document.documentElement.setAttribute('dir', RTL[lang] ? 'rtl' : 'ltr');

    if (lang === 'en') {
      // Reload to clear any applied translation
      window.location.reload();
      return;
    }

    if (!window._gtLoaded) {
      loadGT(function () { triggerGT(lang); });
    } else {
      triggerGT(lang);
    }
  }

  function updateGlobeState() {
    var btn = document.getElementById('lang-globe-btn');
    if (!btn) return;
    btn.setAttribute('aria-expanded', _panelOpen ? 'true' : 'false');
    // Show active indicator if non-English
    btn.classList.toggle('lang-globe-active', _currentLang !== 'en');
  }

  var _panelOpen = false;
  var _filteredItems = [];
  var _focusedIdx = -1;

  function buildPanel() {
    var wrap = document.getElementById('lang-picker-wrap');
    if (!wrap || document.getElementById('lang-panel')) return;

    var panel = document.createElement('div');
    panel.className = 'lang-panel';
    panel.id = 'lang-panel';
    panel.setAttribute('role', 'listbox');
    panel.setAttribute('aria-label', 'Language');
    panel.hidden = true;

    var search = document.createElement('input');
    search.type = 'search';
    search.className = 'lang-search';
    search.id = 'lang-search';
    search.placeholder = 'Search languages…';
    search.setAttribute('aria-label', 'Search languages');
    search.setAttribute('autocomplete', 'off');
    search.setAttribute('spellcheck', 'false');

    var list = document.createElement('ul');
    list.className = 'lang-list';
    list.id = 'lang-list';

    var attr = document.createElement('p');
    attr.className = 'lang-attribution';
    attr.textContent = 'Translated by Google Translate — may be inaccurate.';

    panel.appendChild(search);
    panel.appendChild(list);
    panel.appendChild(attr);
    wrap.appendChild(panel);

    search.addEventListener('input', function () {
      renderList(search.value);
      _focusedIdx = -1;
    });

    search.addEventListener('keydown', handleSearchKey);
  }

  function renderList(query) {
    var list = document.getElementById('lang-list');
    if (!list) return;

    var q = (query || '').toLowerCase().trim();

    // Build filtered list: English (original) always first
    var englishEntry = { code: 'en', en: 'English (original)', native: 'English' };
    var rest = LANGS.filter(function (l) {
      if (!q) return true;
      return l.en.toLowerCase().indexOf(q) !== -1 || l.native.toLowerCase().indexOf(q) !== -1;
    });

    var items = [];
    // Only include "English (original)" if no query or it matches
    if (!q || 'english'.indexOf(q) !== -1 || 'original'.indexOf(q) !== -1) {
      items.push(englishEntry);
    }
    items = items.concat(rest);
    _filteredItems = items;

    list.innerHTML = '';
    items.forEach(function (lang, idx) {
      var li = document.createElement('li');
      li.className = 'lang-item' + (lang.code === _currentLang ? ' lang-active' : '');
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', lang.code === _currentLang ? 'true' : 'false');
      li.setAttribute('tabindex', '-1');
      li.dataset.code = lang.code;

      var labelSpan = document.createElement('span');
      labelSpan.className = 'lang-item-label';

      var enSpan = document.createElement('span');
      enSpan.className = 'lang-item-en';
      enSpan.textContent = lang.en;

      var nativeSpan = document.createElement('span');
      nativeSpan.className = 'lang-item-native';
      if (lang.code === 'en') {
        nativeSpan.textContent = '';
      } else {
        nativeSpan.textContent = lang.native;
        if (RTL[lang.code]) nativeSpan.setAttribute('dir', 'rtl');
      }

      labelSpan.appendChild(enSpan);
      if (lang.code !== 'en') labelSpan.appendChild(nativeSpan);

      // Checkmark SVG
      var check = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      check.setAttribute('class', 'lang-item-check');
      check.setAttribute('width', '14');
      check.setAttribute('height', '14');
      check.setAttribute('viewBox', '0 0 24 24');
      check.setAttribute('fill', 'none');
      check.setAttribute('stroke', 'currentColor');
      check.setAttribute('stroke-width', '2.5');
      check.setAttribute('stroke-linecap', 'round');
      check.setAttribute('stroke-linejoin', 'round');
      check.setAttribute('aria-hidden', 'true');
      var pl = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      pl.setAttribute('points', '20 6 9 17 4 12');
      check.appendChild(pl);

      li.appendChild(labelSpan);
      li.appendChild(check);

      li.addEventListener('click', function () { pickLang(lang.code); });
      li.addEventListener('keydown', function (e) { handleItemKey(e, idx); });
      list.appendChild(li);
    });
  }

  function handleSearchKey(e) {
    if (e.key === 'Escape') { closePicker(); return; }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      _focusedIdx = 0;
      focusItem(_focusedIdx);
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      _focusedIdx = _filteredItems.length - 1;
      focusItem(_focusedIdx);
    }
  }

  function handleItemKey(e, idx) {
    if (e.key === 'Escape') { closePicker(); return; }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      pickLang(_filteredItems[idx].code);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      _focusedIdx = Math.min(idx + 1, _filteredItems.length - 1);
      focusItem(_focusedIdx);
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      _focusedIdx = Math.max(idx - 1, 0);
      if (_focusedIdx === 0 && idx === 0) {
        var search = document.getElementById('lang-search');
        if (search) search.focus();
      } else {
        focusItem(_focusedIdx);
      }
    }
  }

  function focusItem(idx) {
    var list = document.getElementById('lang-list');
    if (!list) return;
    var items = list.querySelectorAll('.lang-item');
    if (items[idx]) { items[idx].focus(); }
  }

  function openPicker() {
    var panel = document.getElementById('lang-panel');
    var btn   = document.getElementById('lang-globe-btn');
    if (!panel || !btn) return;
    _panelOpen = true;
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    renderList('');
    _focusedIdx = -1;
    var search = document.getElementById('lang-search');
    if (search) { search.value = ''; search.focus(); }
  }

  function closePicker() {
    var panel = document.getElementById('lang-panel');
    var btn   = document.getElementById('lang-globe-btn');
    if (!panel) return;
    _panelOpen = false;
    panel.hidden = true;
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
  }

  window.toggleLangPicker = function () {
    if (_panelOpen) { closePicker(); } else { openPicker(); }
  };

  // Close on outside click
  document.addEventListener('click', function (e) {
    var wrap = document.getElementById('lang-picker-wrap');
    if (_panelOpen && wrap && !wrap.contains(e.target)) {
      closePicker();
    }
  });

  // Close on Escape (global, so it closes even when focus is elsewhere in panel)
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && _panelOpen) {
      closePicker();
    }
  });

  rpReady(function () {
    buildPanel();

    var stored = readStorage();
    // Validate: must be 'en' or a known code in the picker's list
    var validCodes = { en: 1 };
    LANGS.forEach(function (l) { validCodes[l.code] = 1; });
    if (!validCodes[stored]) { writeStorage('en'); stored = 'en'; }
    _currentLang = stored;
    updateGlobeState();

    // If a non-English language was saved, restore RTL dir and auto-load GT
    if (_currentLang !== 'en') {
      document.documentElement.setAttribute('dir', RTL[_currentLang] ? 'rtl' : 'ltr');
      loadGT(null); // GT reads the cookie and applies translation automatically
    }
  });
})();

// ── Mobile nav toggle ────────────────────────────────────────────────────
window.toggleNav = function () {
  var menu   = document.getElementById('nav-menu');
  var toggle = document.getElementById('nav-toggle');
  if (!menu || !toggle) return;
  var isOpen = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
};
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    var menu   = document.getElementById('nav-menu');
    var toggle = document.getElementById('nav-toggle');
    if (menu && menu.classList.contains('open')) {
      menu.classList.remove('open');
      if (toggle) { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open menu'); toggle.focus(); }
    }
  }
});
document.addEventListener('click', function (e) {
  var menu   = document.getElementById('nav-menu');
  var toggle = document.getElementById('nav-toggle');
  var nav    = document.querySelector('nav');
  if (menu && menu.classList.contains('open') && nav && !nav.contains(e.target)) {
    menu.classList.remove('open');
    if (toggle) { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open menu'); }
  }
});

/* ── Visitor analytics: GoatCounter (no cookies, no personal data) ──
   Counts page views, plus events for downloads, outbound links, email links,
   contact-form messages, and how long a page stays open and visible
   (30 s / 2 min / 5 min). Dashboard: https://rickeypatel.goatcounter.com
   Pages that don't load site.js carry the counter tag themselves. */
(function () {
  var ENDPOINT = 'https://rickeypatel.goatcounter.com/count';
  /* Count the page itself: drop ?query and #hash (shared links, tracking codes) and treat
     /index.html as / so one page never splits into several rows. */
  window.goatcounter = window.goatcounter || {};
  if (!window.goatcounter.path) {
    window.goatcounter.path = function () { return location.pathname.replace(/index\.html$/, '') || '/'; };
  }
  if (!document.querySelector('script[data-goatcounter]')) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', ENDPOINT);
    document.head.appendChild(s);
  }

  function track(path, title) {
    try {
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: path, title: title || location.pathname, event: true });
      }
    } catch (e) { /* analytics must never break the page */ }
  }
  window.rpTrack = track;

  /* Downloads, outbound links, email */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var page = location.pathname;
    if (/^mailto:/i.test(href)) { track('email-link', page); return; }
    var url;
    try { url = new URL(a.href, location.href); } catch (err) { return; }
    var file = url.pathname.split('/').pop() || '';
    if (/\.(pdf|docx?|pptx?|xlsx?|csv|zip)$/i.test(file)) {
      track('download: ' + file, page);
    } else if (url.host && url.host !== location.host) {
      var where = url.host.replace(/^www\./, '');
      if (where === 'rpp5069-cpu.github.io') where += url.pathname.replace(/\/$/, '');
      track('outbound: ' + where, page);
    }
  }, true);

  /* Time on page: counts visible, open time only */
  var marks = [[30, '30s+'], [120, '2m+'], [300, '5m+']], shown = 0, seconds = 0;
  setInterval(function () {
    if (document.visibilityState !== 'visible' || shown >= marks.length) return;
    seconds += 5;
    if (seconds >= marks[shown][0]) { track('time on page: ' + marks[shown][1], location.pathname); shown++; }
  }, 5000);
})();
;/* ── Nav transparency: home hero → scroll to navy ──────────────────────── */
(function () {
  var nav = document.querySelector('nav');
  if (!nav) return;
  /* Inner pages (no .hero): start solid */
  if (!document.querySelector('.hero')) {
    nav.classList.add('scrolled');
    return;
  }
  function sync() {
    nav.classList.toggle('scrolled', window.scrollY > 80);
  }
  window.addEventListener('scroll', sync, { passive: true });
  sync();
}());


// ── Filter toggle button ──────────────────────────────────────────────────
(function () {
  rpReady(function () {
    var toggleBtn = document.getElementById('stack-filter-toggle');
    var groups    = document.getElementById('stack-filter-groups');
    var clearBtn  = document.getElementById('stack-clear-btn');
    var allTag    = document.querySelector('.stack-tag-all');
    if (!toggleBtn || !groups) return;

    toggleBtn.addEventListener('click', function () {
      var isOpen = !groups.hidden;
      groups.hidden = isOpen;
      groups.classList.toggle('open', !isOpen);
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      toggleBtn.classList.toggle('open', !isOpen);
    });

    if (clearBtn && allTag) {
      clearBtn.addEventListener('click', function () {
        allTag.click();
        clearBtn.style.display = 'none';
        groups.hidden = true;
        groups.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.classList.remove('open');
      });
    }

    // Show clear button when a filter is active
    document.addEventListener('click', function (e) {
      var tag = e.target.closest('.stack-tag[data-filter]');
      if (!tag) return;
      if (clearBtn) clearBtn.style.display = '';
    });
    if (allTag) {
      allTag.addEventListener('click', function () {
        if (clearBtn) clearBtn.style.display = 'none';
      });
    }
  });
})();
