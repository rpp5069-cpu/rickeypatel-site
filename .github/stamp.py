"""Tag the shared style and script links with a short hash so browsers fetch a new copy after an edit.

Run from the repo root after changing any of them: python .github/stamp.py
"""
import hashlib
import re
from pathlib import Path

# the file, and how pages link to it once any leading ./, ../ or projects/ is taken off
SHARED = {"site.css": "site.css", "site.js": "site.js", "lang.js": "lang.js",
          "projects/kit/learn.css": "kit/learn.css", "projects/kit/learn.js": "kit/learn.js",
          "projects/kit/usd.js": "kit/usd.js"}

for name, linked in SHARED.items():
    tag = hashlib.sha256(Path(name).read_bytes()).hexdigest()[:8]
    link = re.compile(r'((?:href|src)="(?:\.{1,2}/)*/?(?:projects/)?' + re.escape(linked) + r')(?:\?v=\w+)?"')
    for page in Path(".").rglob("*.html"):
        old = page.read_bytes().decode()
        new = link.sub(rf'\1?v={tag}"', old)
        if new != old:
            page.write_bytes(new.encode())
