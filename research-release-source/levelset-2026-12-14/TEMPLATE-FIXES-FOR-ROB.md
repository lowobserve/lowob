# Template fixes for Rob (December 14, 2026)

These are template and stylesheet bugs found in the browser render check (`/home/claude/audit/reports/render-check.md`).
None of them was changed in the rebuilt pages: header, nav, footer, CSS and scripts in `/home/claude/audit/out` are as live.
Most important first. Each item gives the file, the rule as it is now, and the exact change. Items 1 to 8 and 11 quote the live stylesheet as fetched on December 14, 2026. Items 9, 10, 12 and 14 to 16 are written from the page markup and were not tested in a browser; they say so where a selector needs checking.

## 1. Links break sentences on phones on every event page (do this first)

File: `/assets/gc-events.css`, line 110, inside `@media(max-width:759px)`.

Now:

```css
.evd .gc-tabs a,.evd .gc-filter a,.evd .gc-side a,.evd-crumbs a,.evd-sibs a,.evd .evd-more,.evd .gc-main h3 a,.evd .cxd-card h3 a,.evd-sec p a,.evd-sec li a,.evd-facts dd a,.evd-intro a,.evd .gc-banner-cta,.evd .gc-downloads p a{display:inline-flex;align-items:center;min-height:44px;box-sizing:border-box}
```

Change to (five selectors removed: `.evd-sec p a`, `.evd-sec li a`, `.evd-facts dd a`, `.evd-intro a`, `.evd .gc-downloads p a`):

```css
.evd .gc-tabs a,.evd .gc-filter a,.evd .gc-side a,.evd-crumbs a,.evd-sibs a,.evd .evd-more,.evd .gc-main h3 a,.evd .cxd-card h3 a,.evd .gc-banner-cta{display:inline-flex;align-items:center;min-height:44px;box-sizing:border-box}
.evd-sec p a,.evd-sec li a,.evd-facts dd a,.evd-intro a,.evd .gc-downloads p a{display:inline;min-height:0;padding:6px 0}
```

Why: an inline-flex link cannot wrap, so it drops to its own line and leaves punctuation alone on the next ("The route in is the / contact a sales representative / page."). It is on live today (month hubs, "Source: organizer page" on every event page) and the rebuilt copy has more in-sentence links, so it shows more often. Tabs, filters, crumbs and buttons keep the 44px tap target. Bump the query string (`gc-events.css?v=2`) in the event and hub templates.

## 2. Links in groundcontrol body copy cannot be told from text

File: `/assets/gc-events.css`, line 27.

Now: `.evd-sec a{color:#f3f3ef;text-underline-offset:3px;overflow-wrap:anywhere}`

Change to: `.evd-sec a{color:#f3f3ef;text-decoration:underline;text-decoration-color:#6b6b68;text-underline-offset:3px;overflow-wrap:anywhere}`

Add the same for the facts list: `.evd-facts dd a{text-decoration:underline;text-decoration-color:#6b6b68;text-underline-offset:3px}`

Why: "organizer page", "why it ranks" and "ces.tech" render white with no underline. The hover rule on line 28 (`text-decoration-color:var(--lime)`) then works as intended.

## 3. Fact labels touch their values on phones

File: `/assets/gc-events.css`, line 107 (mobile block).

Now: `.evd-facts dt{font-size:14px}`

Change to: `.evd-facts dt{font-size:14px;padding-right:10px;overflow-wrap:anywhere}`

Why: the label column is 112px at 390px wide. The two long labels were shortened in the pages ("Attendance mode" is folded into "Format"; "Presenting sponsor" is "Sponsor"), but any future label over about 13 characters will collide again without this.

## 4. Scroll wrapper only works inside articles

File: `/assets/build-order.css` (the `.article-table-scroll` rules are all scoped to `.bo-article`).

Add one global rule, for example at the end of `/assets/research-design.css`:

```css
.article-table-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch}
```

Why: the seven series hubs now use `div.article-table-scroll > table.kol-table` for "Which edition should you pick?". Outside `.bo-article` the wrapper has no overflow rule, so each wrapper carries `style="overflow-x:auto"` inline for now. Once the global rule ships, the inline style can go.

## 5. Key facts table is forced to 690px on phones

File: `/assets/research-design.css`, mobile block.

Now: `body.research-live .research-article-body table{min-width:690px!important}`

Change to: `body.research-live .research-article-body table:not(.kf){min-width:690px!important}` and add `class="kf"` to the two-column Key facts table in the review template (`<div class="article-table-scroll" role="region" tabindex="0" aria-label="Key facts"><table class="kf">`).

Why: a two-column table does not need 690px. On a phone the value column is cut after a few characters with no cue that it scrolls.

## 6. Instrument Sans is loaded and used; the brand font is Arial

Files: `/assets/cortex-menu.css` and `/assets/reach-menu.css` (same rules in both), and the `<link rel="stylesheet" href="/assets/fonts/instrument-sans.css"/>` tag in the page head.

In both menu stylesheets replace every `"Instrument Sans",Arial,Helvetica,sans-serif` and `"Instrument Sans",Arial,sans-serif` with `Arial,Helvetica,sans-serif`. The rules that carry it: `.cxm`, `.cxb`, `body #article-body ul.cxd>li.cxd-card`, `.cxd-groups h3`, `.cxd-groups li a`, and both mobile `.cxj` rules. Check `aside.gc27-stack-panel` in the review template for an inline `font-family` and remove it. Then delete the `instrument-sans.css` link from the head of every template (groundcontrol hubs load it too and use nothing from it).

## 7. Regulation page: one paragraph has no side padding

File: `/assets/ground-control.css`.

Now: `.gc-detail{margin:0;color:#cfcfcf;font-size:15px;line-height:1.6;max-width:70ch}`

Add: `p.gc-section.gc-detail{padding:18px clamp(22px,4vw,52px);max-width:none}`

Why: on `/research/ground-control/regulation/` the paragraph "The final EU AI Omnibus…" touches both screen edges on a phone and sits flush left on desktop.

## 8. Lists on event pages have no bullets

File: `/assets/gc-events.css`, line with `.evd-sec ul.evd-list`.

Now: `.evd-sec ul.evd-list{margin:0;padding:0 0 0 20px}`

Change to: `.evd-sec ul.evd-list{margin:0;padding:0 0 0 20px;list-style:disc}` and add `.evd-sec ul.evd-list li::marker{color:#6b6b68}`

Why: a parent rule resets `list-style`, so the lists show an indent and no marker.

## 9. Mobile reviews and guides repeat the navigation before any content

Template: review and guide pages (`nav.cxj` "Jump to" strip, then the "Content List" panel with the same items).

Change: in the `@media(max-width:759px)` block of `/assets/cortex-menu.css` and `/assets/reach-menu.css` add `aside.preview-toc .toc-scroll-region{display:none}` (the Content List sits in `aside.research-article-aside.preview-toc > div.toc-scroll-region`), so the phone shows the Jump strip only and keeps the "All reviews" link. The verdict currently starts about 1,200px down.

## 10. Hub heroes: the "Checked" line is indented

File: `/assets/ground-control.css`.

Now: `.gc-sub{margin:0;padding:0 clamp(22px,4vw,52px) 14px;color:#888;font-size:14px}`. Inside the hero that side padding is added on top of the hero's own, which is the 22px indent.

Add: `.gc-hero p.gc-sub{padding-left:0;padding-right:0}` so the date line starts on the same left edge as the paragraph above it (events, deadlines, regulation). For the directory hero add `.gc-hero p.v2-verified{margin-bottom:12px}`; the dates line has no gap before the paragraph. (The `.v2-verified` rule was not found in the stylesheets read for this pass; check where it is defined before adding.)

## 11. Two-line event titles: the underline sits on the meta line

File: `/assets/gc-events.css`, line 44.

Now: `.evd .cxd-card h3 a{color:inherit;text-decoration:none;border-bottom:1px solid #444}`

Change to: `.evd .cxd-card h3 a{color:inherit;text-decoration:underline;text-decoration-color:#444;text-underline-offset:4px}` and `.evd .cxd-card h3 a:hover{text-decoration-color:var(--lime)}` (replacing the `border-color` hover rule).

Why: a bottom border on a wrapped inline link is drawn under the last line box and overlaps the line below (TOK27 on the London hub). A text underline follows each line.

## 12. Lockup inside bold text renders lighter

Template: `.lk b` inside a bold lede on the two index articles.

Add to `/assets/lowob-nav.css`: `strong .lk b,b .lk b{font-weight:inherit}` so "lowob" inside the lockup is not lighter than the bold text around it. (Selector written from the markup, not tested in a browser.)

## 13. REACH guides: wrong category pill and old price line (template data, not CSS)

- `/reach/guides/beauty-and-wellness-retail-media-mix/` and `/reach/guides/e-commerce-advertising-channels/` carry the category pill "AD TECHNOLOGY". Set the category to the guide's own (retail media; ecommerce advertising).
- The closing CTA card on REACH guides says "from $1,000". Change the template string to "Starting from $1,000 a month, with a free one-hour consultation."

## 14. Boxed uppercase labels remain across the template

House rule: no boxed uppercase labels. Still in the template: "TOOL REVIEW", "STATISTICS / DATASET", the directory chips, "CHECKED NOV 29, 2026" on `/research/ground-control/2027/`. Change in the shared stylesheet: remove `text-transform:uppercase`, `letter-spacing`, `border` and `background` from `.bo-series span`, `.gc-chips span` and the 2027 page's checked pill; keep them as plain sentence-case text. This is a design change, so it can ride with the UX update.

## 15. Main hub cards with empty image areas

`/research/ground-control/`: the "Start here" and "2027 Outlook" cards render an empty image box (same on live). Give both cards an image in the template data, or hide the empty image element in those two cards (the cards sit in `section.hx-start`; the exact image class was not read for this pass). "Latest news" on the same page shows December 8 as its newest item; the feed query needs a refresh.

## 16. Desktop event pages: the right rail ends after four links

`.evd-aside` holds four links and then leaves a 340px column empty for the rest of a long page. Add `position:sticky;top:88px;align-self:start` to `.evd-aside` in `/assets/gc-events.css` (desktop only, outside the `max-width:1000px` block) so the rail follows the reader.

## Build notes that go with this pass (not CSS)

- Redirects and removals: `/home/claude/audit/out-data/redirects-and-removals.tsv`. Three event folders were moved out of the publish set to `/home/claude/audit/out-removed/` (humanx-europe-2027, amazon-accelerate-2027, sap-sapphire-and-asug-annual-conference-orlando-2027); `b2b-marketing-expo-2027` is now `b2b-marketing-live-2027` (301 for the page and its .ics).
- Five event pages changed from noindex to "index, follow, max-image-preview:large" and need sitemap entries: blockdown-dubai-2027, munich-cyber-security-conference-2027, gitex-ai-latam-2027, hong-kong-crypto-festival-2027, iab-public-policy-and-legal-summit-2027.
- Event pages now carry one booking block (VOICE) in `div.evd-plan-offers`. If the event template still emits a second REACH block, remove it there too, or the next build puts it back.
- The event template should emit the hero as `<p class="evd-when"><time datetime="YYYY-MM-DD">dates</time> · city</p>` with no `p.evd-lede`, and the fact sentence as the first `<p>` under "The facts". `python3 /home/claude/audit/normalize_events.py <dir>` puts any page into that shape.
