# Investors section: upload notes for Rob

**Package:** lowob-investors-2026-12-15 · built December 15, 2026 · for Rob, or the Claude session Rob uses to upload.

This adds a new investors section under **lowob** RESEARCH. It has a hub of 256 venture firms with filters, 24 full firm profiles, a top 10 page, open data files, and an investors card on two existing hubs. Nothing on the site is removed.

## Upload

Upload the contents of `site/` to the site root. Paths inside it match the live paths.

| Step | What | Files |
| --- | --- | --- |
| 1 | New pages: hub, 24 profiles and the top 10 page, each with its index.md twin | `research/investors/` (52 files) |
| 2 | New assets: the filter script, cover art and share images | `assets/investors-filter.js`, `assets/article-art/research--investors*.svg` (26), `assets/og/research-investors*.png` (26) |
| 3 | New data files | `research/ground-control/data/investors.json`, `investors.csv`, `investors.md` |
| 4 | Replaced pages, each the live page as of Dec 15 with small edits | `research/index.html` and `research/ground-control/index.html`: an investors card added to "Data and tools", and typed-in counts removed from that strip so it cannot go stale. `research/ground-control/data/index.html` and `index.md`: investors files and a "Fields: Investors" table added. `synapse/stack/index.html`: a "groundcontrol card →" link on the 137 tools that have a directory card, and "Every pick" softened to "Most picks" (two picks have no card yet). |
| 5 | Sitemap: add the URLs below, then submit | 26 URLs |

Do step 4 last. If any of these four pages changed on the server after the morning of Dec 15, don't overwrite it; ask for a fresh copy instead. On the two hubs, the new card is the first `<li class="hx-c">` in `#hx-track`.

## Server settings

The investors data files sit in the existing groundcontrol data folder. The rules already set there cover them: `.md` served as text/markdown, and CORS `Access-Control-Allow-Origin: *`. Nothing new to configure.

## Sitemap additions

- https://lowob.com/research/investors/
- https://lowob.com/research/investors/top-10-venture-firms-2027/
- The 24 profiles at https://lowob.com/research/investors/&lt;id&gt;/:
  - a16z, anthemis, better-tomorrow-ventures, bitkraft, coinbase-ventures, conviction
  - dragonfly, electric-capital, female-founders-fund, forerunner, general-catalyst, greycroft
  - lerer-hippeau, multicoin, nyca-partners, paradigm, portage, qed-investors
  - ribbit-capital, sequoia, slow-ventures, thrive-capital, variant, y-combinator

## Check after upload

1. **Hub, at `/research/investors/`:**
   - The filter bar shows above the first table.
   - Choosing "Corporate" leaves 23 firms.
   - Typing "a16z" in the name box leaves 1 firm.
   - "Current read, leadership, history" under a firm opens its details.
2. **Profiles:** `/research/investors/sequoia/` and `/research/investors/top-10-venture-firms-2027/` show their cover art and the Arial headings.
3. **Data files:** `/research/ground-control/data/investors.json` returns JSON with `"count": 256`.
4. **Data page:** `/research/ground-control/data/` lists the three investors files.
5. **Hubs:** `/research/` and `/research/ground-control/` show the investors card first under "Data and tools".
6. **Share images:** the share preview for the hub shows the investors image.
7. **Stack directory:** on `/synapse/stack/#directory`, Apollo shows a "groundcontrol card →" link that opens its directory card.

## Notes

- These pages were checked locally at 1280 px and 390 px wide: no horizontal overflow and no script errors.
- The outreach tracker is internal and is not in this package. Do not upload anything from outside `site/`.
- Contact form links use `source=investors-hub`, `source=investors-top-10` and `source=investor-<id>`. The new PostHog events from update 19 pick these up once that update is live.
