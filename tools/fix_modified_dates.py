#!/usr/bin/env python3
"""Make each page's hidden "modified" date match what the page itself shows, and make sitemap.xml agree.

Why: template and package pushes were stamping dateModified on pages whose content had not changed.
Google lists changing dates without changing content as a warning sign.

Rule 1 (pages with a visible Changelog): the modified date is the newest date in the page's own
  Changelog (never earlier than the published date). Fixed in the JSON-LD dateModified, the
  article:modified_time meta tag and the "Updated:" line of the index.md twin. Pages that also show
  a visible "Updated <date>" newer than their Changelog are skipped and listed, because fixing them
  means editing visible text.
Rule 2 (sitemap.xml): every <lastmod> equals that page's dateModified. Pages with no dateModified
  keep the lastmod they have.

  python3 tools/fix_modified_dates.py --check   # report only, exit 1 if anything would change
  python3 tools/fix_modified_dates.py --write
Publication dates, visible text and page bodies are never changed.
"""
import datetime, glob, os, re, sys
from zoneinfo import ZoneInfo

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
DIST = os.path.join(ROOT, "dist")
MON = {m: i for i, m in enumerate("Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(), 1)}
CHANGELOG = re.compile(r'<details\b(?=[^>]*\bv2-article-change\b)[^>]*>(.*?)</details>', re.S)
CL_DATE = re.compile(r'\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? (\d{1,2}), (20\d\d)')
LD_MOD = re.compile(r'("dateModified"\s*:\s*")(\d{4}-\d\d-\d\d)([^"]*)(")')
LD_PUB = re.compile(r'"datePublished"\s*:\s*"((\d{4}-\d\d-\d\d)[^"]*)"')
META_MOD = re.compile(r'<meta\b(?=[^>]*\bproperty="article:modified_time")[^>]*>')
VIS_UPD = re.compile(r'Updated\s*<time[^>]*datetime="(\d{4}-\d\d-\d\d)')
PT = ZoneInfo("America/Los_Angeles")


def stamp(day):
    y, m, d = map(int, day.split("-"))
    return datetime.datetime(y, m, d, 12, 0, 0, tzinfo=PT).isoformat()


def main():
    write = "--write" in sys.argv
    if not write and "--check" not in sys.argv:
        sys.exit(__doc__)
    fixed, skipped_visible, skipped_other, md_fixed = [], [], [], 0
    for f in sorted(glob.glob(DIST + "/**/index.html", recursive=True)):
        t = open(f, encoding="utf-8").read()
        cl = CHANGELOG.search(t)
        if not cl:
            continue
        days = ["%s-%02d-%02d" % (y, MON[mo], int(d)) for mo, d, y in CL_DATE.findall(re.sub(r"<[^>]+>", " ", cl.group(1)))]
        mods = LD_MOD.findall(t)
        pub = LD_PUB.search(t)
        rel = "/" + os.path.relpath(os.path.dirname(f), DIST).replace(os.sep, "/") + "/"
        if not days or not pub or not mods or len({m[1] for m in mods}) != 1 or len(mods) > 2:
            skipped_other.append(rel)
            continue
        old = mods[0][1]
        want = max(max(days), pub.group(2))
        if want >= old:
            continue
        vis = VIS_UPD.search(t)
        if vis and vis.group(1) > want:
            skipped_visible.append(rel)
            continue
        full = pub.group(1) if want == pub.group(2) else stamp(want)
        t2 = LD_MOD.sub(lambda m: m.group(1) + full + m.group(4), t)
        tag = META_MOD.search(t2)
        if tag:
            t2 = t2.replace(tag.group(0), re.sub(r'content="[^"]*"', 'content="%s"' % full, tag.group(0), count=1), 1)
        fixed.append((rel, old, want))
        md = os.path.join(os.path.dirname(f), "index.md")
        md_new = None
        if os.path.exists(md):
            mt = open(md, encoding="utf-8").read()
            mt2 = re.sub(r"^(Updated:\s*)%s\s*$" % re.escape(old), r"\g<1>" + want, mt, count=1, flags=re.M)
            if mt2 != mt:
                md_new = mt2
                md_fixed += 1
        if write:
            open(f, "w", encoding="utf-8").write(t2)
            if md_new:
                open(md, "w", encoding="utf-8").write(md_new)

    # sitemap: lastmod = the page's dateModified
    smf = os.path.join(DIST, "sitemap.xml")
    sm = open(smf, encoding="utf-8").read()
    planned = {rel: want for rel, _, want in fixed}
    sm_changed = 0

    def relast(m):
        nonlocal sm_changed
        path = m.group(2)
        day = planned.get(path)
        if day is None:
            pf = os.path.join(DIST, path.strip("/"), "index.html")
            if not os.path.exists(pf):
                return m.group(0)
            mm = LD_MOD.search(open(pf, encoding="utf-8").read())
            if not mm:
                return m.group(0)
            day = mm.group(2)
        if m.group(4)[:10] == day:
            return m.group(0)
        sm_changed += 1
        return m.group(1) + path + m.group(3) + day + m.group(5)

    sm2 = re.sub(r"(<loc>https://lowob\.com)(/[^<]*)(</loc>\s*<lastmod>)([^<]*)(</lastmod>)", relast, sm)
    if write and sm2 != sm:
        open(smf, "w", encoding="utf-8").write(sm2)

    print("%d pages: modified date set back to their Changelog date (%d index.md twins)." % (len(fixed), md_fixed))
    print("%d sitemap lastmod values set to the page's own modified date." % sm_changed)
    print("%d pages skipped: a visible 'Updated' date is newer than the Changelog." % len(skipped_visible))
    print("%d pages skipped: no dates in the Changelog, or unusual structured data." % len(skipped_other))
    if "--list" in sys.argv:
        for r in fixed: print("fixed", *r)
        for r in skipped_visible: print("skipped-visible", r)
        for r in skipped_other: print("skipped-other", r)
    if not write and (fixed or sm_changed):
        sys.exit(1)


if __name__ == "__main__":
    main()
