#!/usr/bin/env python3
"""Keep thin page families out of search engines.

Reads tools/index-policy.json. Every page whose path matches a noindex_by_default pattern gets
<meta name="robots" content="noindex, follow"/> and is left out of sitemap.xml, unless its path is
listed in keep_indexed. New pages in those families are therefore hidden until someone adds them
to keep_indexed. Pages stay live, linked and readable; only their search listing goes.

  python3 tools/index_policy.py --check   # verify, exit 1 on any mismatch (run before every push)
  python3 tools/index_policy.py --write   # apply (run after unpacking any content package)

Only the robots meta tag and sitemap.xml entries change. Nothing else in a page is touched.
"""
import fnmatch, json, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
DIST = os.path.join(ROOT, "dist")
SITE = "https://lowob.com"
NOINDEX_TAG = '<meta name="robots" content="noindex, follow"/>'
INDEX_CONTENT = "index, follow, max-image-preview:large"
ROBOTS = re.compile(r'<meta\b(?=[^>]*\bname=["\']robots["\'])[^>]*>', re.I)
CONTENT = re.compile(r'content=(["\'])(.*?)\1', re.I)


def load():
    return json.load(open(os.path.join(ROOT, "tools", "index-policy.json"), encoding="utf-8"))


def page_paths():
    for d, _, files in os.walk(DIST):
        if "index.html" in files:
            rel = os.path.relpath(d, DIST).replace(os.sep, "/")
            yield "/" if rel == "." else "/" + rel + "/"


def matches(path, patterns):
    # "*" stands for exactly one folder name.
    parts = path.strip("/").split("/")
    for pat in patterns:
        pp = pat.strip("/").split("/")
        if len(pp) == len(parts) and all(fnmatch.fnmatchcase(a, b) for a, b in zip(parts, pp)):
            return True
    return False


def robots_of(html):
    m = ROBOTS.search(html)
    if not m:
        return None, ""
    c = CONTENT.search(m.group(0))
    return m, (c.group(2).lower() if c else "")


def main():
    write = "--write" in sys.argv
    if not write and "--check" not in sys.argv:
        sys.exit(__doc__)
    pol = load()
    keep = set(pol["keep_indexed"]) | set(pol.get("keep_indexed_full_guides", []))
    hide, kept, problems, changed = [], [], [], 0
    for path in sorted(page_paths()):
        if not matches(path, pol["noindex_by_default"]):
            continue
        f = os.path.join(DIST, path.strip("/"), "index.html")
        html = open(f, encoding="utf-8").read()
        tag, content = robots_of(html)
        if path in keep:
            kept.append(path)
            if "noindex" in content:
                if write:
                    new = CONTENT.sub('content="%s"' % INDEX_CONTENT, tag.group(0), count=1)
                    open(f, "w", encoding="utf-8").write(html.replace(tag.group(0), new, 1)); changed += 1
                else:
                    problems.append("kept page is noindex: " + path)
            continue
        hide.append(path)
        if "noindex" in content:
            continue
        if not write:
            problems.append("should be noindex: " + path)
            continue
        if tag:
            new = CONTENT.sub('content="noindex, follow"', tag.group(0), count=1)
            html = html.replace(tag.group(0), new, 1)
        else:
            html = re.sub(r"(<head[^>]*>)", r"\1\n" + NOINDEX_TAG, html, count=1)
        open(f, "w", encoding="utf-8").write(html); changed += 1
    for k in sorted(keep - set(kept)):
        problems.append("keep_indexed path has no page: " + k)

    # sitemap.xml: hidden pages must not be listed.
    smf = os.path.join(DIST, "sitemap.xml")
    sm = open(smf, encoding="utf-8").read()
    hidden = set(hide)
    removed = 0

    def drop(m):
        nonlocal removed
        loc = re.search(r"<loc>%s(/[^<]*)</loc>" % re.escape(SITE), m.group(0))
        if loc and loc.group(1) in hidden:
            removed += 1
            return ""
        return m.group(0)

    sm2 = re.sub(r"[ \t]*<url>.*?</url>[ \t]*\n?", drop, sm, flags=re.S)
    if removed:
        if write:
            open(smf, "w", encoding="utf-8").write(sm2)
        else:
            problems.append("%d hidden pages are still in sitemap.xml" % removed)

    print("%d pages hidden from search by policy, %d kept indexed." % (len(hide), len(kept)))
    if write:
        print("%d pages changed, %d sitemap entries removed." % (changed, removed))
    if problems:
        print("\n".join(problems[:40]))
        if len(problems) > 40:
            print("... and %d more" % (len(problems) - 40))
        sys.exit(1)
    print("PASS" if not write else "Done. Run --check to confirm.")


if __name__ == "__main__":
    main()
