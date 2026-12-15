# Upload handoff for Rob: level-set update, December 14, 2026 (final)

**Folders in this zip:** 1-out = out/, 2-out-expand = out-expand/, 3-out-build = out-build/, 4-out-agent = out-agent/. Upload the contents of each folder to the site root, in that order. The docs/ folder is reference only (redirects, sitemap lists, server notes, deferred template fixes). Do not upload it. Wherever this README or the run notes say out-data/ or out-agent/RUN-NOTES-FOR-ROB.md, the file is in docs/.

**Timing:** package ready December 14, 2026, 23:50 UTC. Push when ready; allow 30 to 45 minutes for the upload, then run the checklist in section 7.

Final counts, taken with find on December 14, 2026 after the last build.

Rule for every folder: the path inside the folder is the path on lowob.com. Overwrite what is live. Do not delete anything that is not on the removal list in section 3.

## 1. Upload order

Do the steps in this order.

| Step | Folder | What it is | Files now |
|---|---|---|---|
| 1 | out/assets/ | /assets/gc-events.css (fixed stylesheet, section 2) and /assets/gc-conference-roi.js (calculator now holds all 497 dated events) | 2 files, replace the live ones |
| 2 | out/ | Rebuilt live pages (overwrite), including 19 new city pages under /research/ground-control/events/city/ | 1,814 files: 1,263 index.html, 517 index.md twins, 19 city .ics, news feeds, visuals, the 2 asset files above |
| 3 | out-expand/ | New event pages and their calendar files | 296 files: 253 index.html, 43 .ics |
| 4 | out-build/ | New pages (articles, reviews, comparisons, courses) | 1,034 files: 214 index.html, 214 index.md, share images, article art, SYNAPSE images, files in assets/research |
| 5 | out-agent/ | groundcontrol data files, llms files, Markdown twins, calendar files | 1,110 files: 535 event index.md twins, 560 .ics (497 per-event files in data/ics/, events.ics, events-2027.ics, 61 city/month/region/sector/series bundles), the data files, 2 llms files |
| 6 | Downloads | Files in /assets/research/ (come with out-build/assets/research/) | 23 download files: 12 .csv, 4 .xlsx, 5 .md, 1 .docx, 1 .ics. The rest are SVG images |
| 7 | Feeds | /news/feed.xml and /news/feed.json (in out/news/) and /research/ground-control/data/changes.xml | 3 files. News feed has 110 items, 32 more than live |
| 8 | Sitemap | Add the URLs in section 5, remove the three pulled URLs, then submit | 1 file |

Notes on steps:

- The 19 new city pages are in out/ (step 2), with their calendar files. They are in the sitemap list.
- Upload out-agent/ in full, including data/events.ics and every file in data/ics/. They were rebuilt on December 14: 497 per-event files, one for each dated event, none for the pulled events. data/ics/b2b-marketing-live-2027.ics exists only here, and the B2B redirect needs it. 43 of these files are also in out-expand/ in an older format with the same dates; out-agent/ goes later, so its version wins. events.csv and deadlines.ics are not in this upload: leave the live ones.
- out-agent/research/ground-control/data/index.html is a new page. It is live as a 404 today.
- RUN-NOTES-FOR-ROB.md and BUILD-REPORT.json are notes and are in docs/. Ignore line 17 of the run notes ("Do not replace events.csv, events.ics, deadlines.ics or data/ics/*"): it was written before the calendar files were rebuilt. The note above is correct.
- out-removed/ and out-data/ are not in this zip. Nothing to skip.
- The hub and category links for the new out-build/ pages are already in the rebuilt pages in out/. No hand edits.
- The groundcontrol hub head additions (dataset tags and alternate links) are already in out/research/ground-control/index.html. Every event page already carries its Markdown link tag. Nothing to add by hand.

## 2. The one CSS change shipping tonight

Upload out/assets/gc-events.css over /assets/gc-events.css. It is the live file with two fixes only (TEMPLATE-FIXES-FOR-ROB.md items 1 and 2):

- In-sentence links stay in the line on phones, instead of jumping to their own line.
- Links in body copy, the facts list and hub intros are underlined.

Every page in this upload that uses this stylesheet (598 pages: event, city, month, region, sector and series pages) loads it as `gc-events.css?v=2`, so returning visitors get the new file without a cache purge. The fix was checked in a browser at phone and desktop width.

All other template fixes (items 3 to 16) wait for a later UX batch. Chris decided this. Do not make them tonight.

## 3. Redirects and removals

Source: docs/redirects-and-removals.tsv, MERGE-DECISIONS.md (Chris, December 14 evening), docs/RUN-NOTES-FOR-ROB.md section 4.

### 301 redirects (old to new)

| Old | New |
|---|---|
| /research/ground-control/events/b2b-marketing-expo-2027/ | /research/ground-control/events/b2b-marketing-live-2027/ |
| /research/ground-control/data/ics/b2b-marketing-expo-2027.ics | /research/ground-control/data/ics/b2b-marketing-live-2027.ics |
| /research/ground-control/events/sap-sapphire-and-asug-annual-conference-orlando-2027/ | /research/ground-control/events/sap-sapphire-orlando-2027/ |

Make sure the new B2B Marketing Live page and its .ics file are uploaded before the redirect goes on.

### Removals (delete from the server, take out of the sitemap)

| Path | Reason |
|---|---|
| /research/ground-control/events/humanx-europe-2027/ | Pulled. Comes back when the organizer publishes clear dates. |
| /research/ground-control/events/amazon-accelerate-2027/ | Pulled. Comes back when the organizer publishes clear dates. |
| /research/ground-control/data/ics/humanx-europe-2027.ics | Pulled with its page |
| /research/ground-control/data/ics/amazon-accelerate-2027.ics | Pulled with its page |
| /research/ground-control/data/ics/sap-sapphire-and-asug-annual-conference-orlando-2027.ics | Page is redirected, so the .ics goes. The new SAP Sapphire Orlando page has no dates yet, so it has no .ics |

Do the removal after the upload, so no live page links to a removed URL. Every uploaded page has had those links taken out.

Also tell the host to purge the cache for the removed and redirected URLs.

### Rows cut from the directory and deadlines (data only, no URL action)

These are already out of the data files. No server step. Listed so nothing is surprising:

- NSF SBIR/STTR: Financial Technologies topic (NSF 26-510)
- NIA Start-Up Challenge and Accelerator 2027
- Bluechip26 (removed), Devcon 8 (replaced by Devcon 9, Lisbon)
- Duplicate Google Gemini Enterprise row

### Not found

No other redirects. No live page changed its URL in this update.

## 4. Pages changing from noindex to index

Five event pages. Their robots meta is now `index, follow, max-image-preview:large` in out/. They are not in the sitemap today, so they also go in section 5.

1. /research/ground-control/events/blockdown-dubai-2027/
2. /research/ground-control/events/munich-cyber-security-conference-2027/
3. /research/ground-control/events/gitex-ai-latam-2027/
4. /research/ground-control/events/hong-kong-crypto-festival-2027/
5. /research/ground-control/events/iab-public-policy-and-legal-summit-2027/

Check after upload that none of the five still sends an X-Robots-Tag: noindex header.

## 5. Sitemap additions

The list is docs/sitemap-additions-draft.txt. It has 486 URLs:

- All index.html pages in out-expand/ (253 event pages) and out-build/ (213 new pages; the 214th is /synapse/compare/).
- The new data page, /research/ground-control/data/.
- The 19 new city pages.
- /synapse/compare/ is not in the list. It is live already.

Also add:

- The five pages in section 4. They are in out/, not in the list, because they exist already.
- Do not add the rest of docs/sitemap-missing.txt. Its other 23 URLs are 22 pages that are still noindex and the old SAP Sapphire URL, which is being redirected.
- The Markdown twins, llms.txt and llms-events.txt, if the sitemap policy allows them. See docs/RUN-NOTES-FOR-ROB.md section 3, item 6.

Remove from the sitemap: the two pulled event pages and the old SAP Sapphire URL in section 3, and the old B2B Marketing Expo URL.

Submit the sitemap last, after the checklist in section 7 passes.

## 6. Server requirement for /assets/research/

The folder /assets/research/ must serve these file types with the right content types:

| Extension | Content type |
|---|---|
| .csv | text/csv; charset=utf-8 |
| .xlsx | application/vnd.openxmlformats-officedocument.spreadsheetml.sheet |
| .docx | application/vnd.openxmlformats-officedocument.wordprocessingml.document |
| .md | text/markdown; charset=utf-8 |
| .ics | text/calendar |

Each file should download or open, not show an error. No login, no email gate.

Same for the groundcontrol data folder (/research/ground-control/data/): .md as text/markdown, .ics as text/calendar, changes.xml as application/rss+xml, and CORS header `Access-Control-Allow-Origin: *` on GET, HEAD, OPTIONS. Other server asks (X-Robots-Tag on data files, root llms.txt size, robots.txt line, news feed pubDate) are in docs/RUN-NOTES-FOR-ROB.md section 3. They are not blockers for tonight. Do the content types and CORS now. The rest can wait.

## 7. Post-upload checklist (5 minutes)

1. Phone: open any groundcontrol event page, for example /research/ground-control/events/consensus-miami-2027/. Links inside sentences ("organizer page", the "Source" line) stay in the line and do not jump to their own line. They are underlined.
2. Downloads: open one of each type from /assets/research/. Each opens or downloads without an error.
   - .csv: /assets/research/ai-tool-price-index-2027/ai-tool-price-index-2027.csv
   - .xlsx: /assets/research/how-to-budget-ai-credits-for-a-20-person-team/how-to-budget-ai-credits-for-a-20-person-team.xlsx
   - .docx: /assets/research/ai-notetaker-policy-template/ai-notetaker-policy-template.docx
   - .md: /assets/research/ai-notetaker-policy-template/ai-notetaker-policy-template.md
3. Redirect: open /research/ground-control/events/b2b-marketing-expo-2027/. It lands on b2b-marketing-live-2027 with a 301.
4. Removed: /research/ground-control/events/humanx-europe-2027/ returns 404 or 410.
5. Directory: /research/ground-control/directory/ shows 385 entries.
6. Events: the events index shows 535 events (497 with dates).
7. Feed: /news/feed.xml loads and has 110 items. /news/feed.json loads.
8. Data: /research/ground-control/data/events-2027.csv and /research/ground-control/data/ load.
9. One of the five newly indexed pages loads and its page source shows `index, follow`.
10. City: /research/ground-control/events/city/berlin/ loads and lists 11 events.
11. Calculator: /research/ground-control/conference-roi/ shows "497 of 497 conferences match". The page loads gc-conference-roi.js?v=4. If it shows a lower number, purge /assets/gc-conference-roi.js at the host.
12. Calendar: /research/ground-control/data/ics/b2b-marketing-live-2027.ics downloads, and /research/ground-control/data/ics/b2b-marketing-expo-2027.ics redirects to it.
