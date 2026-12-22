// The site's one language setting, shared by the main pages and the project apps.
// The choice is saved as rp-lang. Google Translate reads the page in English and does the translating.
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

  // Google's menu still uses the old code for Javanese
  function googCode(lang) { return lang === 'jv' ? 'jw' : lang; }

  function setGoogCookie(lang) {
    var val = lang === 'en' ? '' : '/en/' + googCode(lang);
    document.cookie = 'googtrans=' + val + '; path=/; SameSite=Lax';
    try {
      document.cookie = 'googtrans=' + val + '; path=/; domain=' + window.location.hostname + '; SameSite=Lax';
    } catch(e) {}
  }

  // Said in the visitor's own language, because these show when nothing has been translated yet.
  // Languages not listed here get the English sentence with their language's own name in it.
  var SAY = {
    ar:['جارٍ الترجمة…','تعذّر تحميل الترجمة. الصفحة معروضة بالإنجليزية.','إعادة المحاولة'],
    bn:['অনুবাদ করা হচ্ছে…','অনুবাদ লোড করা যায়নি। পৃষ্ঠাটি ইংরেজিতে দেখানো হচ্ছে।','আবার চেষ্টা করুন'],
    de:['Wird übersetzt…','Die Übersetzung konnte nicht geladen werden. Die Seite wird auf Englisch angezeigt.','Erneut versuchen'],
    el:['Μετάφραση…','Δεν ήταν δυνατή η φόρτωση της μετάφρασης. Η σελίδα εμφανίζεται στα αγγλικά.','Δοκιμάστε ξανά'],
    es:['Traduciendo…','No se pudo cargar la traducción. La página se muestra en inglés.','Reintentar'],
    fa:['در حال ترجمه…','ترجمه بارگیری نشد. صفحه به انگلیسی نمایش داده می‌شود.','تلاش دوباره'],
    fr:['Traduction en cours…','La traduction n’a pas pu être chargée. La page s’affiche en anglais.','Réessayer'],
    gu:['અનુવાદ થઈ રહ્યો છે…','અનુવાદ લોડ થઈ શક્યો નહીં. પૃષ્ઠ અંગ્રેજીમાં દેખાય છે.','ફરી પ્રયાસ કરો'],
    hi:['अनुवाद हो रहा है…','अनुवाद लोड नहीं हो सका। पृष्ठ अंग्रेज़ी में दिखाया जा रहा है।','फिर से कोशिश करें'],
    id:['Menerjemahkan…','Terjemahan tidak dapat dimuat. Halaman ditampilkan dalam bahasa Inggris.','Coba lagi'],
    it:['Traduzione in corso…','Impossibile caricare la traduzione. La pagina è in inglese.','Riprova'],
    iw:['מתרגם…','לא ניתן היה לטעון את התרגום. הדף מוצג באנגלית.','ניסיון נוסף'],
    ja:['翻訳中…','翻訳を読み込めませんでした。英語で表示しています。','再試行'],
    ko:['번역 중…','번역을 불러오지 못했습니다. 페이지가 영어로 표시됩니다.','다시 시도'],
    nl:['Bezig met vertalen…','De vertaling kon niet worden geladen. De pagina is in het Engels.','Opnieuw proberen'],
    pl:['Tłumaczenie…','Nie udało się wczytać tłumaczenia. Strona jest wyświetlana po angielsku.','Spróbuj ponownie'],
    pt:['Traduzindo…','Não foi possível carregar a tradução. A página está em inglês.','Tentar novamente'],
    ru:['Перевод…','Не удалось загрузить перевод. Страница показана на английском.','Повторить'],
    sv:['Översätter…','Översättningen kunde inte laddas. Sidan visas på engelska.','Försök igen'],
    th:['กำลังแปล…','โหลดคำแปลไม่ได้ หน้านี้แสดงเป็นภาษาอังกฤษ','ลองอีกครั้ง'],
    tr:['Çevriliyor…','Çeviri yüklenemedi. Sayfa İngilizce gösteriliyor.','Tekrar dene'],
    uk:['Переклад…','Не вдалося завантажити переклад. Сторінку показано англійською.','Спробувати ще раз'],
    ur:['ترجمہ ہو رہا ہے…','ترجمہ لوڈ نہیں ہو سکا۔ صفحہ انگریزی میں دکھایا جا رہا ہے۔','دوبارہ کوشش کریں'],
    vi:['Đang dịch…','Không tải được bản dịch. Trang đang hiển thị bằng tiếng Anh.','Thử lại'],
    'zh-CN':['正在翻译…','无法加载翻译，页面以英文显示。','重试'],
    'zh-TW':['正在翻譯…','無法載入翻譯，頁面以英文顯示。','重試']
  };

  function nativeName(lang) {
    var hit = LANGS.filter(function (l) { return l.code === lang; })[0];
    return hit ? hit.native : lang;
  }

  // One small notice, used only while translating is slow or after it fails
  function notice(kind, lang) {
    var box = document.getElementById('lang-note');
    if (!kind) { if (box) box.hidden = true; return; }
    if (!box) {
      box = document.createElement('div');
      box.id = 'lang-note'; box.className = 'lang-note notranslate';
      box.setAttribute('translate', 'no'); box.setAttribute('role', 'status');
      document.body.appendChild(box);
    }
    var own = SAY[lang], text = document.createElement('span');
    text.textContent = kind === 'wait'
      ? (own ? own[0] : 'Translating into ' + nativeName(lang) + '…')
      : (own ? own[1] : 'The ' + nativeName(lang) + ' translation couldn’t be loaded. This page is in English.');
    box.textContent = ''; box.dir = own && RTL[lang] ? 'rtl' : 'ltr'; box.lang = own ? lang : 'en'; box.hidden = false;
    box.appendChild(text);
    if (kind === 'fail') {
      var again = document.createElement('button');
      again.type = 'button'; again.textContent = own ? own[2] : 'Try again';
      again.addEventListener('click', function () { window._gtFailed = false; window._gtLoaded = false; apply(lang); });
      box.appendChild(again);
    }
  }

  // A dropdown choice with no value of its own takes its value from its words.
  // Pin the English one first, or translating "Male" would change what the page filters on.
  function pinOptions(root) {
    var list = root.querySelectorAll ? root.querySelectorAll('option:not([value])') : [];
    for (var i = 0; i < list.length; i++) list[i].setAttribute('value', list[i].text);
    if (root.tagName === 'OPTION' && !root.hasAttribute('value')) root.setAttribute('value', root.text);
  }
  function watchOptions() {
    if (watchOptions.on) return; watchOptions.on = true;
    pinOptions(document);
    new MutationObserver(function (list) {
      list.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1) pinOptions(n); }); });
    }).observe(document.body, { childList: true, subtree: true });
  }

  function loadGT() {
    if (window._gtLoaded) return;
    window._gtLoaded = true;
    if (!document.getElementById('google_translate_element')) {
      var holder = document.createElement('div');
      holder.id = 'google_translate_element'; holder.style.display = 'none';
      document.body.appendChild(holder);
    }
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element');
    };
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.async = true;
    s.onerror = function () { s.remove(); window._gtFailed = true; };
    document.head.appendChild(s);
  }

  // English is the original, so it's put back, not translated to. Asking Google for English makes it translate
  // the English as well, and "Fare" comes out as "Do". Its own Show original button restores the page as written.
  function showOriginal() {
    var frames = document.querySelectorAll('iframe.skiptranslate');
    for (var i = 0; i < frames.length; i++) {
      var button = null;
      try { button = frames[i].contentDocument.querySelector('[id$=".restore"]'); } catch(e) {}
      if (button) { button.click(); return true; }
    }
    return false;
  }
  function backToEnglish(turn) {
    var html = document.documentElement, waited = 0, told = false, asked = false;
    (function check() {
      if (turn !== _turn) return;
      var translated = html.lang !== 'en' || (!asked && /\btranslated-/.test(html.className));
      if (translated && !showOriginal() && waited >= 3000 && !asked) { // no such button: ask for English the old way
        var sel = document.querySelector('.goog-te-combo');
        if (sel) { sel.value = 'en'; sel.dispatchEvent(new Event('change')); }
        asked = true;
      }
      if (!told && (!translated || waited >= 6000)) { told = true; notice(null); chartsTo('en'); }
      if (waited >= 8000) return; // until then, a translation that was already on its way could still land
      waited += 250;
      setTimeout(check, 250);
    })();
  }

  // Google Translate sets the page's lang once it has worked. Its menu sometimes ignores the first
  // change, so ask again until it takes.
  var _turn = 0;
  function apply(lang) {
    var turn = ++_turn, waited = 0, asked = -9999;
    _currentLang = lang;
    updateGlobeState();
    document.documentElement.setAttribute('dir', RTL[lang] ? 'rtl' : 'ltr');
    if (lang === 'en' && !window._gtLoaded) { notice(null); return; }
    if (lang === 'en') { backToEnglish(turn); return; }
    watchOptions(); watchCharts();
    loadGT();
    (function check() {
      if (turn !== _turn) return;
      var done = document.documentElement.lang === googCode(lang);
      if (done && waited) { notice(null); chartsTo(lang); return; }
      if (window._gtFailed || waited > 20000) {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.lang = 'en';
        notice('fail', lang);
        return;
      }
      if (waited >= 1200) notice('wait', lang);
      var sel = document.querySelector('.goog-te-combo');
      if (sel && sel.options.length && waited - asked >= 3000 && (waited >= 1500 || asked > 0 || apply.used)) {
        sel.value = googCode(lang); sel.dispatchEvent(new Event('change')); asked = waited; apply.used = true;
      }
      waited += 250;
      setTimeout(check, 250);
    })();
  }

  function pickLang(lang) {
    writeStorage(lang);
    setGoogCookie(lang);
    closePicker();
    apply(lang);
  }

  // ── Words inside charts ──
  // Google Translate skips text drawn in SVG. Where a page asks for it (data-lang-charts on <html>),
  // each chart label gets an invisible copy it can read, and the result goes back into the chart.
  var _copies = {}, _bridge = null, _chartLang = 'en', _soon = 0;
  function labels() {
    return [].filter.call(document.querySelectorAll('svg text, svg tspan'), function (t) {
      return !t.children.length && !t.closest('.notranslate, [translate="no"]');
    });
  }
  function fit(t) { // Longer words get slightly smaller, so labels don't run into each other
    t.style.fontSize = '';
    if (!t.getComputedTextLength || !t.__wide) return;
    var now = t.getComputedTextLength(), room = Math.max(t.__wide * 1.2, t.__wide + 14);
    if (now > room) t.style.fontSize = (parseFloat(getComputedStyle(t).fontSize) * Math.max(.7, room / now)).toFixed(1) + 'px';
  }
  // What the invisible copy says for this English, or null while it's being translated
  function said(english) {
    var copy = _copies[english];
    if (copy) return copy.textContent;
    copy = _copies[english] = document.createElement('p');
    copy.textContent = english; _bridge.appendChild(copy);
    return null;
  }
  var worth = /[A-Za-z]{2}/;
  function drawLabels() {
    _soon = 0;
    if (!_bridge) return;
    var english = _chartLang === 'en';
    labels().forEach(function (t) {
      if (t.textContent !== t.__shown) { t.__en = t.textContent; t.style.fontSize = ''; t.__wide = t.getComputedTextLength ? t.getComputedTextLength() : 0; }
      if (english) { if (t.__shown && t.textContent !== t.__en) { t.textContent = t.__en; t.style.fontSize = ''; } t.__shown = undefined; return; }
      var now = worth.test(t.__en) && said(t.__en);
      if (!now) return;
      if (t.textContent !== now) { t.textContent = now; fit(t); }
      t.__shown = now;
    });
    drawLate(english);
    // The same for what a screen reader says about each bar or point. Google does translate the chart's own name.
    [].forEach.call(document.querySelectorAll('svg [aria-label]'), function (e) {
      var v = e.getAttribute('aria-label');
      if (v !== e.__shownLabel) e.__enLabel = v;
      if (english) { if (e.__shownLabel && v !== e.__enLabel) e.setAttribute('aria-label', e.__enLabel); e.__shownLabel = undefined; return; }
      var now = worth.test(e.__enLabel) && said(e.__enLabel);
      if (!now) return;
      if (v !== now) e.setAttribute('aria-label', now);
      e.__shownLabel = now;
    });
  }
  // Google also leaves the hidden labels and menu choices of controls that an app adds later.
  // Give it a moment, then translate the ones it left in English.
  var _late = [];
  var PARTS = {
    'aria-label': [function (e) { return e.getAttribute('aria-label'); }, function (e, v) { e.setAttribute('aria-label', v); }],
    placeholder: [function (e) { return e.getAttribute('placeholder'); }, function (e, v) { e.setAttribute('placeholder', v); }],
    words: [function (e) { return e.textContent; }, function (e, v) { e.textContent = v; }]
  };
  function noteLate(node) {
    if (node.nodeType !== 1 || node.closest('svg, .lang-bridge, .notranslate, [translate="no"], .skiptranslate')) return;
    [node].concat([].slice.call(node.querySelectorAll('[aria-label], [placeholder], option'))).forEach(function (e) {
      if (e.tagName === 'svg' || e.closest('svg, .notranslate')) return;
      Object.keys(PARTS).forEach(function (k) {
        if (k === 'words' ? e.tagName !== 'OPTION' : !e.hasAttribute(k)) return;
        var v = PARTS[k][0](e);
        if (worth.test(v) && _late.length < 3000) _late.push({ e: e, k: k, en: v, shown: null, at: Date.now() });
      });
    });
    setTimeout(drawSoon, 2600);
  }
  function drawLate(english) {
    _late = _late.filter(function (x) {
      if (!x.e.isConnected) return false;
      var get = PARTS[x.k][0], put = PARTS[x.k][1], v = get(x.e);
      if (english) { if (x.shown && v === x.shown) put(x.e, x.en); x.shown = null; return true; }
      if (v !== x.en && v !== x.shown) return false; // Google or the app has changed it since
      if (Date.now() - x.at < 2500) return true;
      var now = said(x.en);
      if (now && now !== v) { put(x.e, now); }
      if (now) x.shown = now;
      return true;
    });
  }
  function drawSoon() { if (!_soon) _soon = setTimeout(drawLabels, 120); }
  function chartsTo(lang) {
    if (!_bridge) return;
    if (lang !== _chartLang) { _chartLang = lang; }
    drawSoon();
  }
  function watchCharts() {
    if (_bridge || !document.documentElement.hasAttribute('data-lang-charts')) return;
    _bridge = document.createElement('div');
    _bridge.className = 'lang-bridge'; _bridge.setAttribute('aria-hidden', 'true');
    document.body.appendChild(_bridge);
    new MutationObserver(function (list) {
      if (_chartLang !== 'en') list.forEach(function (m) { [].forEach.call(m.addedNodes, noteLate); });
      if (_chartLang !== 'en' && list.some(function (m) {
        var n = m.target.nodeType === 1 ? m.target : m.target.parentNode;
        return n && (n.closest && (n.closest('svg') || n.closest('.lang-bridge')) || [].some.call(m.addedNodes, function (a) { return a.nodeType === 1 && (a.tagName === 'svg' || a.querySelector && a.querySelector('svg')); }));
      })) drawSoon();
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-label'] });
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
      nativeSpan.className = 'lang-item-native notranslate';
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

  function start() {
    buildPanel();

    var stored = readStorage();
    // Validate: must be 'en' or a known code in the picker's list
    var validCodes = { en: 1 };
    LANGS.forEach(function (l) { validCodes[l.code] = 1; });
    if (!validCodes[stored]) { writeStorage('en'); stored = 'en'; }
    _currentLang = stored;
    updateGlobeState();
    if (stored !== 'en') { setGoogCookie(stored); apply(stored); }

    // The choice may have changed on another page: after Back, or in another tab
    function catchUp() { var now = readStorage(); if (validCodes[now] && now !== _currentLang) { setGoogCookie(now); apply(now); } }
    window.addEventListener('pageshow', function (e) { if (e.persisted) catchUp(); });
    window.addEventListener('storage', function (e) { if (e.key === 'rp-lang') catchUp(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
