"""Tag site.css and site.js links with a short hash so browsers fetch a new copy after an edit.

Run from the repo root after changing either file: python .github/stamp.py
"""
import hashlib
import re
from pathlib import Path

for name in ("site.css", "site.js"):
    tag = hashlib.sha256(Path(name).read_bytes()).hexdigest()[:8]
    link = re.compile(r'((?:href|src)="(?:\.\./|/)?' + re.escape(name) + r')(?:\?v=\w+)?"')
    for page in Path(".").rglob("*.html"):
        old = page.read_bytes().decode()
        new = link.sub(rf'\1?v={tag}"', old)
        if new != old:
            page.write_bytes(new.encode())
