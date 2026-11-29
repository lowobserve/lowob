"""Keep the static menus in sync with the shared runtime navigation."""
from argparse import ArgumentParser
from pathlib import Path
import re

MENU = (
    ("lowob SYSTEM", "/system/", "#a879ff"),
    ("lowob RESEARCH", "/research/", "#23d8ff"),
    ("Ground Control", "/research/ground-control/", "#ff42d0"),
    ("News Desk", "/news/", "#ff6b35"),
    ("The Read", "/the-read/", "#39ff14"),
    ("About", "/about/", "#39ff14"),
    ("Contact", "/contact/", "#39ff14"),
)
FOOTER = (MENU[0], MENU[4], ("Research", "/research/", ""), MENU[3], MENU[2], *MENU[5:])
VERSION = "menu-focus-20261129"


def update_navigation(dist):
    overlay = '<nav aria-label="Site menu">' + "".join(
        f'<a class="main-index-destination" href="{href}" style="--signal:{color}">'
        f'<i class="nav-cue" aria-hidden="true"></i><strong>{label}</strong></a>'
        for label, href, color in MENU) + '</nav>'
    footer = '<nav aria-label="Footer navigation">' + "".join(
        f'<a href="{href}">{label}</a>' for label, href, _ in FOOTER) + '</nav>'
    key = "".join(f'<a href="{href}" style="--signal:{color}"><i></i>{label}</a>' for label, href, color in MENU)
    for file in dist.rglob("*.html"):
        before = file.read_text()
        if 'class="index-trigger"' not in before:
            continue
        after = re.sub(r'(<button\b[^>]*\bclass="index-trigger"[^>]*>\s*<span>)Index(</span>)',
                       r'\1Menu\2', before)
        after = re.sub(r'<nav aria-label="Site (?:index|menu)">.*?</nav>', lambda _: overlay, after, flags=re.S, count=1)
        after = re.sub(r'<nav aria-label="Footer navigation">.*?</nav>', lambda _: footer, after, flags=re.S)
        after = after.replace("SITE INDEX", "SITE MENU")
        if 'id="site-index"' in after:
            after = re.sub(r'(<div class="signal-key"[^>]*>).*?(</div>)',
                           lambda m: m[1] + key + m[2], after, flags=re.S, count=1)
        after = re.sub(r'/assets/clone\.js(?:\?v=[^"\s]+)?', '/assets/clone.js?v=' + VERSION, after)
        if after != before:
            file.write_text(after)


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--dist", type=Path, default=Path("dist"))
    update_navigation(parser.parse_args().dist)
