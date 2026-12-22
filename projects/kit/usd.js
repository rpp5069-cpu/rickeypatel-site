// Keeps US dollar amounts out of Google Translate's hands. Left alone, it turns $5.99 into 5,99 €
// without converting it, and $3,090 into $3.090. The words around each amount still get translated.
// Used by the project pages listed under USD in .github/learn.py. The apps' own code and math aren't touched.
(function () {
  // An amount such as $7.50, -$6.48 or $94.3M, or the ($) in a form label. The spaces and punctuation next to it
  // come along, because Google drops them when they sit beside a part it skips.
  var FIND = /\s*(?:\(?[-\u2212]?\$\d[\d,]*(?:\.\d+)?[KMB]?(?![\w])|\(\$)[.,;:)]*\s*/g;
  var HAS = /\$(?:\d|\))/;
  var SKIP = 'svg, script, style, textarea, option, pre, code, font, .notranslate, [translate="no"], .skiptranslate';
  var labels = null, count = 0;

  function keep(text) {
    var b = document.createElement('bdi');
    b.className = 'notranslate'; b.setAttribute('translate', 'no'); b.textContent = text;
    return b;
  }
  // The text right before or after a node, looking past the tag it's alone in, as in: earns <b>$1,138 less</b>
  function beside(node, way) {
    while (!node[way] && node.parentElement && getComputedStyle(node.parentElement).display === 'inline') node = node.parentElement;
    return node[way] && node[way].nodeType === 3 ? node[way].data : '';
  }
  function protect(node) {
    var text = node.data, home = node.parentElement;
    if (!home || !HAS.test(text) || home.closest(SKIP)) return;
    // Google also drops a space that belongs to the words next door. A second one shows as one on the page.
    if (/\s$/.test(beside(node, 'previousSibling'))) text = ' ' + text;
    if (/^\s/.test(beside(node, 'nextSibling'))) text += ' ';
    var parts = [], from = 0;
    text.replace(FIND, function (hit, at) {
      if (at > from) parts.push(text.slice(from, at));
      parts.push(keep(hit)); from = at + hit.length;
      return hit;
    });
    if (!parts.length || !from) return;
    if (from < text.length) parts.push(text.slice(from));
    // In a flex or grid box each piece would become its own item, so hold the sentence together
    if (parts.length > 1 && /flex|grid/.test(getComputedStyle(home).display)) {
      var whole = document.createElement('bdi'); whole.append.apply(whole, parts); parts = [whole];
    }
    node.replaceWith.apply(node, parts);
  }
  // Google rewrites a hidden label as one string, so an amount inside it can't be marked.
  // Point the control at an invisible copy of the words instead, where it can. lang.js looks after the ones in charts.
  function relabel(e) {
    var text = e.getAttribute('aria-label');
    if (!text || !HAS.test(text) || e.closest('svg, .notranslate, .skiptranslate')) return;
    if (!labels) {
      labels = document.createElement('div');
      labels.className = 'lang-bridge'; labels.setAttribute('aria-hidden', 'true');
      document.body.appendChild(labels);
    }
    [].slice.call(labels.children).forEach(function (p) { // drop the copies whose control is gone
      if (!document.querySelector('[aria-labelledby="' + p.id + '"]')) p.remove();
    });
    var copy = document.createElement('p');
    copy.id = 'usd-label-' + (++count); copy.textContent = text;
    labels.appendChild(copy);
    e.setAttribute('aria-labelledby', copy.id); e.removeAttribute('aria-label');
  }
  function scan(root) {
    if (root.nodeType === 3) { protect(root); return; }
    if (root.nodeType !== 1) return;
    var walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), found = [];
    while (walk.nextNode()) if (HAS.test(walk.currentNode.data)) found.push(walk.currentNode);
    found.forEach(protect);
    [root].concat([].slice.call(root.querySelectorAll('[aria-label*="$"]'))).forEach(relabel);
  }

  scan(document.body);
  new MutationObserver(function (list) {
    list.forEach(function (m) {
      if (m.type === 'childList') [].forEach.call(m.addedNodes, function (n) { if (n.isConnected) scan(n); });
      else if (m.type === 'attributes') relabel(m.target);
      else protect(m.target);
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-label'] });
})();
