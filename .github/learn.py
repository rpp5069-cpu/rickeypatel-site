"""Put the guide, the language menu and the shared scripts into every project page.

Run from the repo root after changing learn_content.py, or after copying in a fresh build of an app:
    python .github/learn.py && python .github/stamp.py
Safe to run again: it replaces what it added last time.
"""
import re
from pathlib import Path
from learn_content import C

GLOBE = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.300 15.300 0 0 1 0 20 15.300 15.300 0 0 1 0-20"/></svg>'
HOUSE = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>'


def home(up):
    """A link back to the main site, first in the bar. On phones only the house shows (learn.css)."""
    return f'<!-- home:start --><a class="shell-home" href="{up}index.html" aria-label="Home">{HOUSE}<span>Home</span></a><!-- home:end -->'


PICKER = ('<!-- lang:start --><div class="lang-picker-wrap" id="lang-picker-wrap"><button type="button" class="lang-globe-btn" id="lang-globe-btn" '
          'aria-label="Change language" aria-haspopup="listbox" aria-expanded="false" onclick="toggleLangPicker()">' + GLOBE + '</button></div><!-- lang:end -->')

# Pages with dollar amounts that Google Translate would rewrite. kit/usd.js protects them. The kiosk does it in its own code.
USD = {"community-rides/", "auto-retail-dashboard.html", "restaurant-database.html", "my-shuttle/",
       "subscription-churn.html"}

# Pages whose guide starts folded on phones, so the app itself is on the first screen. All of them, since a long guide
# pushed every app below the first screen on a phone.
FOLD_ON_PHONES = set(C)


def items(xs, tag="ul"):
    return f"<{tag}>" + "".join(f"<li>{x}</li>" for x in xs) + f"</{tag}>"


def guide(g, fold=False):
    phone = ' data-phone="folded"' if fold else ""
    b, i, a = g["b"], g["i"], g["a"]
    words = "<dl>" + "".join(f"<dt>{w}</dt><dd>{m[0].upper() + m[1:]}</dd>" for w, m in b["words"]) + "</dl>"
    modes = "".join(f'<label><input type="radio" name="learn-mode" value="{m.lower()}" autocomplete="off"{" checked" if m == "Beginner" else ""}><span>{m}</span></label>'
                    for m in ("Beginner", "Intermediate", "Advanced"))
    return f'''<!-- learn:start --><section class="learn" id="learn"{phone} aria-labelledby="learn-title"><div class="learn-in">
<div class="learn-top"><div><h2 id="learn-title">Your guide to this project</h2><p>{g["aim"]}</p></div>
<fieldset class="modes"><legend class="sr">Guide level</legend>{modes}</fieldset>
<button type="button" class="quiet" id="learn-fold" aria-expanded="true" aria-controls="learn-body"><span>Hide guide</span><span hidden>Show guide</span></button></div>
<div class="learn-body" id="learn-body">
<div data-mode="beginner"><div><h3>The problem</h3><p>{b["problem"]}</p><h3>Words to know</h3>{words}</div><div><h3>Try this</h3>{items(b["steps"], "ol")}<h3>What to take away</h3><p class="take-away">{b["take"]}</p></div></div>
<div data-mode="intermediate" hidden><div><h3>Question to investigate</h3><p>{i["question"]}</p><h3>How to look into it</h3>{items(i["steps"], "ol")}</div><div><h3>How to read the results</h3><p>{i["read"]}</p><h3>What the evidence supports</h3><p><b>It does:</b> {i["yes"]}</p><p><b>It doesn’t:</b> {i["no"]}</p></div></div>
<div data-mode="advanced" hidden><div><h3>How the results are made</h3><p>{a["how"]}</p></div><div><h3>Assumptions and limits</h3>{items(a["limits"])}</div><div class="whole"><h3>Reproduce or compare</h3><p>{a["again"]}</p></div></div>
</div></div></section><!-- learn:end -->
'''


for name, g in C.items():
    page = Path("projects") / (name + "index.html" if name.endswith("/") else name)
    up = "../../" if name.endswith("/") else "../"
    kit = "../kit/" if name.endswith("/") else "./kit/"
    s = page.read_text(encoding="utf-8")
    s = re.sub(r"<!-- (lang|learn|home):start -->.*?<!-- \1:end -->\n?", "", s, flags=re.S)
    s = re.sub(r"<!-- guide scripts -->.*?<!-- /guide scripts -->\n?", "", s, flags=re.S)
    s = re.sub(r'<link rel="stylesheet" href="[./]*kit/learn\.css[^"]*">', "", s)
    s = s.replace(" data-lang-charts", "")
    s, n1 = re.subn(r"<html\b", "<html data-lang-charts", s, count=1)
    s, n2 = re.subn(r"</head>", f'<link rel="stylesheet" href="{kit}learn.css"></head>', s, count=1)
    s, n3 = re.subn(r'(<nav class="shell".*?)</nav>', lambda m: m.group(1) + PICKER + "</nav>", s, count=1, flags=re.S)
    s, n5 = re.subn(r'(<nav class="shell"[^>]*>)', lambda m: m.group(1) + home(up), s, count=1)
    # after the app's own header, or right before the app where it draws its header itself (the kiosk)
    s, n4 = re.subn(r"</header>\n?", lambda m: "</header>\n" + guide(g, name in FOLD_ON_PHONES), s, count=1)
    if not n4:
        s, n4 = re.subn(r'<div id="app">', lambda m: guide(g, name in FOLD_ON_PHONES) + '<div id="app">', s, count=1)
    usd = f'<script src="{kit}usd.js"></script>' if name in USD else ""
    k = s.rindex("</body>")
    s = s[:k] + f'<!-- guide scripts -->{usd}<script src="{up}lang.js"></script><script src="{kit}learn.js"></script><!-- /guide scripts -->\n' + s[k:]
    assert n1 == n2 == n3 == n4 == n5 == 1, (name, n1, n2, n3, n4, n5)
    page.write_text(s, encoding="utf-8")
print(len(C), "project pages updated")
