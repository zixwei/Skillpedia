#!/usr/bin/env python3
"""Guard SKILLS-INDEX.md excerpt links (#gy1a0z).

Index bullets excerpt each skill description. Relative links copied from a
description resolve against the index location and break, except links of
the form <dir>/SKILL.md which stay reachable from the repo root.
sanitize_desc() de-links every other relative link, keeping its text.
Check mode scans SKILLS-INDEX.md and exits 1 on any such broken link.
"""
import re
import sys

LINK = re.compile(r"\[([^\]]*)\]\(([^)\s]+)\)")
OK = re.compile(r"^[^/]+/SKILL\.md(#.*)?$")


def _bad(target):
    # scheme-like targets (grim:dev:...) are parenthetical text, not links
    if ":" in target.split("/")[0]:
        return False
    return not target.startswith("#") and not OK.match(target)


def sanitize_desc(desc):
    return LINK.sub(lambda m: m.group(1) if _bad(m.group(2)) else m.group(0), desc or "")


def check(text):
    return [m.group(2) for m in LINK.finditer(text) if _bad(m.group(2))]


if __name__ == "__main__":
    path = sys.argv[1] if len(sys.argv) > 1 else "SKILLS-INDEX.md"
    bad = check(open(path, encoding="utf-8").read())
    print(f"broken excerpt links: {len(bad)}", bad[:20])
    sys.exit(1 if bad else 0)
