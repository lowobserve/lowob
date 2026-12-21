# Noindex batch, December 20, 2026

Hides thin page families from search engines after the Google ranking drop of Dec 20. Pages stay live and linked.

- `INDEX-CHANGES.csv` lists every event page, event list page and REACH guide: indexing before and after, the reason, Google clicks, impressions and average position (Search Console, Oct 20 to Dec 19, 2026; a page with no row in Search Console is shown as 0), and word count of the main content.
- The rules live in `tools/index-policy.json`. Apply with `python3 tools/index_policy.py --write`, verify with `--check`.
- To let a page back into search: add its path to `keep_indexed`, run `--write`, and add it to `dist/sitemap.xml`.
- To undo everything: revert the pull request.
