#!/usr/bin/env python3
"""Guard SKILLS-INDEX.md excerpt links (#gy1a0z).

Index bullets excerpt each skill description. Relative links copied from a
description resolve against the index location (repo root).

Pipeline order (M1): the index generator first rewrites skill-relative
links to root-relative form (e.g. ../docs/language-policy.md inside en/
becomes docs/language-policy.md, ../exam-cram/SKILL.md becomes
exam-cram/SKILL.md); sanitize_desc() runs last on the rewritten excerpt
and de-links, keeping the text, any relative link whose target does not
exist under the repo root. Targets still escaping the root (../...) at
that point are broken by construction and are de-linked.

Check mode scans SKILLS-INDEX.md and exits 1 on any broken link; wired
into .github/workflows/index-link-guard.yml so a regenerated index with
broken excerpt links fails CI instead of landing.
"""
import os
import re
import sys
import urllib.parse

LINK = re.compile(r"\[([^\]]*)\]\(([^)\s]+)\)")
# Fast path: <dir>/SKILL.md entry links are generated from the skill list
# itself; keep them without an existence probe (sparse checkouts).
OK = re.compile(r"^[^/]+/SKILL\.md(#.*)?$")


def _bad(target, root="."):
    # scheme-like targets (https:, grim:dev:...) and anchors are not
    # repo-relative links
    if target.startswith("#") or ":" in target.split("/")[0]:
        return False
    if OK.match(target):
        return False
    path = urllib.parse.unquote(target.split("#")[0].split("?")[0])
    if not path:
        return False
    norm = os.path.normpath(path)
    if norm.startswith(".." + os.sep) or norm == ".." or os.path.isabs(norm):
        return True
    return not os.path.exists(os.path.join(root, norm))


def sanitize_desc(desc, root="."):
    return LINK.sub(lambda m: m.group(1) if _bad(m.group(2), root) else m.group(0), desc or "")


def check(text, root="."):
    return [m.group(2) for m in LINK.finditer(text) if _bad(m.group(2), root)]


if __name__ == "__main__":
    path = sys.argv[1] if len(sys.argv) > 1 else "SKILLS-INDEX.md"
    root = os.path.dirname(os.path.abspath(path))
    bad = check(open(path, encoding="utf-8").read(), root)
    print(f"broken excerpt links: {len(bad)}", bad[:20])
    sys.exit(1 if bad else 0)
