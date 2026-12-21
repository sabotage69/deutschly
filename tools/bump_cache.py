#!/usr/bin/env python3
"""Bump the cache-busting stamp in index.html (?v=...).

Run before EVERY deploy push: Telegram webviews and GitHub Pages heuristically
cache JS/CSS, and a stale bundle once shipped UX fixes that never reached the
device (completed review lessons didn't solve their units there).

Usage:  python tools/bump_cache.py
Then commit + push index.html as part of the deploy.
"""
import datetime
import pathlib
import re
import sys

STAMP_RE = re.compile(r"\?v=[0-9a-zA-Z]+")


def main() -> int:
    root = pathlib.Path(__file__).resolve().parent.parent
    index = root / "index.html"
    html = index.read_text(encoding="utf-8")
    stamp = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d%H%M")
    new, n = STAMP_RE.subn("?v=" + stamp, html)
    if n == 0:
        # No stamps yet: append one to every local css/js reference.
        new = re.sub(r'((?:css|js)/[\w.-]+)"', lambda m: f'{m.group(1)}?v={stamp}"', html)
        n = len(re.findall(r"\?v=" + stamp, new))
    index.write_text(new, encoding="utf-8")
    print(f"bumped {n} asset refs in index.html -> ?v={stamp}")
    print("remember: commit & push index.html to deploy (Pages takes ~20-30s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())