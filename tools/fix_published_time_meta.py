#!/usr/bin/env python3
"""Align the hidden Open Graph dates with the date each page shows.

Only touches <meta property="article:published_time"> and "article:modified_time", and only on pages
where the visible "Published" date and the structured data agree with each other and the meta tag does not.
Usage: python3 tools/fix_published_time_meta.py [dist] [--write]
"""
import glob, json, re, sys

MON = {m: i for i, m in enumerate("Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(), 1)}
VIS = re.compile(r'Published\s*<time[^>]*datetime="(\d{4}-\d\d-\d\d)[^"]*"[^>]*>\s*([A-Z][a-z]{2,8})\.? (\d{1,2}), (20\d\d)')
META = lambda name: re.compile(r'<meta\b(?=[^>]*\bproperty="article:%s")[^>]*>' % name)


def ld_dates(t):
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', t, flags=re.S):
        try:
            data = json.loads(block)
        except ValueError:
            continue
        items = data if isinstance(data, list) else data.get("@graph", [data]) if isinstance(data, dict) else []
        for x in items:
            if isinstance(x, dict) and x.get("datePublished"):
                return str(x["datePublished"])[:10], str(x.get("dateModified") or "")[:10]
    return None, None


def set_content(tag, value):
    return re.sub(r'content="[^"]*"', f'content="{value}"', tag, count=1)


def main():
    root = next((a for a in sys.argv[1:] if not a.startswith("--")), "dist")
    write = "--write" in sys.argv
    changed = 0
    for f in sorted(glob.glob(root + "/**/index.html", recursive=True)):
        t = open(f, encoding="utf-8").read()
        m = VIS.search(t)
        if not m:
            continue
        shown = f"{m.group(4)}-{MON.get(m.group(2)[:3], 0):02d}-{int(m.group(3)):02d}"
        pub, mod = ld_dates(t)
        if not (m.group(1) == shown == pub):
            continue
        tag = META("published_time").search(t)
        if not tag or f'content="{pub}' in tag.group(0):
            continue
        t2 = t.replace(tag.group(0), set_content(tag.group(0), pub), 1)
        mtag = META("modified_time").search(t2)
        if mtag and mod and mod >= pub:
            t2 = t2.replace(mtag.group(0), set_content(mtag.group(0), mod), 1)
        changed += 1
        if write:
            open(f, "w", encoding="utf-8").write(t2)
    print(("fixed" if write else "would fix"), changed, "pages")


if __name__ == "__main__":
    main()
