#!/usr/bin/env python3
"""
validate_design.py — Check that a design.md follows the v2 template.

Use it before committing a new or updated `websites/<slug>/design.md`.
It checks structure only (section order, required tables and blocks,
length); it cannot tell whether the values are right.

Usage
-----
    python3 tools/validate_design.py                 # every site
    python3 tools/validate_design.py lusion godly    # some sites

Exit code is 0 when every checked file passes, 1 otherwise.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WEBSITES = ROOT / "websites"

REQUIRED_H2 = [
    "Overview",
    "Visual Language",
    "Design Tokens",
    "Layout & Grid",
    "Page Blueprint",
    "Components",
    "JavaScript & Libraries",
    "Animations (Catalog)",
    "Behavior & State",
    "Assets",
    "Motion & Interaction",
    "Responsive Behavior",
    "Content & Voice",
    "Information Architecture",
    "Accessibility",
    "Build Specification",
    "Acceptance Criteria",
    "Sources",
    "Changelog",
]

REQUIRED_H3 = [
    "Signature traits (must survive any rebuild)",
    "Color",
    "Typography",
    "Spacing & radius",
    "Iconography",
    "CSS @keyframes",
    "JS-driven animations",
    "Substitution plan for the build",
    "Copy deck for the build",
    "Build order",
    "Do not",
]

MIN_LINES, MAX_LINES = 900, 2600


def check(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8")
    lines = text.splitlines()
    problems: list[str] = []

    if not lines or not re.match(r"^# .+ — design\.md$", lines[0]):
        problems.append("first line must be '# <name> — design.md'")
    if "**Spec version:** v2" not in text:
        problems.append("header block must say '**Spec version:** v2'")

    h2 = [l[3:].strip() for l in lines if l.startswith("## ")]
    missing = [h for h in REQUIRED_H2 if h not in h2]
    if missing:
        problems.append(f"missing H2 sections: {missing}")
    else:
        order = [h for h in h2 if h in REQUIRED_H2]
        if order != REQUIRED_H2:
            problems.append(f"H2 sections out of order: {order}")

    h3 = {l[4:].strip() for l in lines if l.startswith("### ")}
    missing3 = [h for h in REQUIRED_H3 if h not in h3]
    if missing3:
        problems.append(f"missing H3 subsections: {missing3}")

    if not re.search(r"\|\s*Role\s*\|\s*Family\s*\|\s*Weight\s*\|\s*Size\s*\|\s*Line-height\s*\|\s*Tracking\s*\|", text):
        problems.append("Typography table header must be 'Role | Family | Weight | Size | Line-height | Tracking'")

    tokens = re.search(r"## Design Tokens\n(.*?)\n## ", text, re.S)
    if not tokens or ":root" not in tokens.group(1):
        problems.append("Design Tokens section needs a ```css :root { … } block")

    hexes = set(m.upper() for m in re.findall(r"#[0-9A-Fa-f]{6}\b", text))
    if len(hexes) < 5:
        problems.append(f"only {len(hexes)} distinct hex colors (need ≥ 5)")
    lower = re.findall(r"`#[0-9a-f]{6}`", text)
    lower = [h for h in lower if re.search(r"[a-f]", h)]
    if lower:
        problems.append(f"lowercase hex values in backticks: {sorted(set(lower))[:5]}")

    if text.count("- [ ]") < 25:
        problems.append(f"Acceptance Criteria has {text.count('- [ ]')} checks (need ≥ 25)")

    if "<site-name>" in text or "#XXXXXX" in text:
        problems.append("template placeholders left in the file")

    n = len(lines)
    if not MIN_LINES <= n <= MAX_LINES:
        problems.append(f"{n} lines (target {MIN_LINES}–{MAX_LINES})")
    return problems


def main(argv: list[str]) -> int:
    slugs = argv or sorted(p.name for p in WEBSITES.iterdir() if (p / "design.md").exists())
    failed = 0
    for slug in slugs:
        path = WEBSITES / slug / "design.md"
        if not path.exists():
            print(f"✗ {slug}: no design.md")
            failed += 1
            continue
        problems = check(path)
        n = len(path.read_text(encoding="utf-8").splitlines())
        if problems:
            failed += 1
            print(f"✗ {slug} ({n} lines)")
            for p in problems:
                print(f"    - {p}")
        else:
            print(f"✓ {slug} ({n} lines)")
    print(f"\n{len(slugs) - failed}/{len(slugs)} passed")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
