// ── Demo modal ────────────────────────────────────────────────────────────
(function () {
  // The site's root, read from this script's own address, so pages in folders find the demo too
  var ROOT = ((document.currentScript && document.currentScript.src) || '').replace(/site\.js.*$/, '');
  var LABELS = {
    gcp:  'JOB POSTINGS PIPELINE  ·  GCP / DATAFLOW / BIGQUERY',
    rjld: 'RELIGIOUS JOB LISTINGS  ·  ROBERTA / VERTEX AI',
    roar: 'JOB PIPELINE  ·  ROAR HPC / DUCKDB'
  };
  window.rpOpenDemo = function (btn) {
    var tab   = btn.dataset.tab;
    var label = LABELS[tab] || 'RESEARCH DASHBOARD';
    var overlay = document.getElementById('rp-demo-overlay');
    if (!overlay) return;
    document.getElementById('rp-demo-label').textContent = 'D.ENG. RESEARCH DASHBOARD  ·  ' + label;
    document.getElementById('rp-demo-frame').src = ROOT + 'research-demo.html#' + tab;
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

// The language picker lives in lang.js, which the project apps load too.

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
