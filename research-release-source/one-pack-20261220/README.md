# lowob.com: one pack, December 20, 2026

This one pack replaces the six older packs (NEWSDESK, groundcontrol data, skills and directory, MATCH v2, tool fixes, 239 new articles). Ignore the older zips. Everything is already merged, so there is no upload order to follow.

What is in it: 4,655 files in `upload/`, including 2,914 pages. 1,679 of the files are new. The other 2,976 replace a live file, and each one has a live copy in `undo/`. On December 20 every one of those live copies was fetched again and matched live, so the pack overwrites no newer edits. See REVIEW.md for the final check.

## Steps
1. **Upload** the whole `upload/` folder to the site root.
2. **Purge everything** in Cloudflare (Caching > Configuration > Purge Everything).
3. **Send IndexNow** for the 2,895 addresses in `URLS.txt`. One request is enough, because the limit is 10,000. The 19 groundcontrol pages set to noindex are left out on purpose.
4. **Spot-check** these pages in a private window:
   - https://lowob.com/research/ground-control/match/ : type "5-person Shopify store. We need AI customer support on email and Instagram, under $200 a month, and a person approves replies before they go out." Fin AI Agent comes first, then Help Scout. The menu shows Skills 60.
   - https://lowob.com/research/agents/ and https://lowob.com/research/ai-terms/ : the two new hubs load.
   - https://lowob.com/research/ : says 1,194.
   - https://lowob.com/research/claude-opus-5-5/ : the sidebar link reads "All **lowob** RESEARCH", with spaces and no box.
   - https://lowob.com/news/monday-brief/2026-12-21/ : the Brief.
   - https://lowob.com/research/ground-control/prices/ : "What changed 23", and Codestral says "Retires Dec 31, 2026".
   - https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/ : Helicone shows a maintenance-mode note.
   - https://lowob.com/synapse/optimizer/ : the workbench loads with no console error.
   - https://lowob.com/research/ground-control/calendar/ : "December 2026" in the header and Events 831.
5. **Cloudflare beacon.** If the console shows a `/cdn-cgi/rum` error, turn off Web Analytics (RUM) or its automatic beacon for lowob.com (Analytics and Logs > Web Analytics). Cloudflare adds it, not the site files.
6. **Test the contact form.** Send one test from https://lowob.com/contact/?offer=synapse&source=rob-test. The Formspree entry should show offer = synapse and source = rob-test.

## After December 31: remove Codestral
- Take it off `/research/ground-control/prices/` (both `index.html` and `index.md`, both tables).
- Move its Dec 31 row to the passed list.
- If it was one of the 28 AI models, change "AI models 28" in the menu and "28 models" on the sources page.

## How to undo
1. Upload the `undo/` folder over the site root, leaving out `delete-list.txt`.
2. Delete the 1,679 paths listed in `undo/delete-list.txt`.
3. Purge everything again.

## Open items for a person (not blockers)
- **Sources to open in a browser once:** the sec.gov staff statement on lending pools, and EU release IP/26/2867 (KuCoin). The press corner page could not be read by script. The KuCoin story was softened so it relies only on facts several sources confirm.
- **Counts are aligned across the site:** 1,031 tools (625 company, 255 personal, 211 ad vendors), 270 investors, 89 open grants (two closed Dec 17 are kept as closed), 145 grants and programs in MATCH, and 831 dated events in 193 cities. The data page's 93 funding deadlines counts all records, and the menu's 30 counts open ones.
- **Side-menu topic counts** were raised by the number of new cards in each topic, not recounted. New cards were tagged by keyword.
- **Not re-ranked:** "Nearby" and "Also in" lists on event pages, hub "Coming up" picks, and the front page's upcoming 4.
- **MATCH:** old `#claim=` links for Fin and Messari now use the generic claim. The 17 new tools have no curated claims. It has not been tested on real phones, Safari or screen readers, or with a real Formspree send.
- **Skills:** submissions go to a mailto link. Four groundcontrol pages have no menu (events-index-q1-2027, funding-deadlines-q1-2027, conference-roi, 2027). In `/research/ground-control/llms.txt`, only the counts were updated.
- **Not changed in the shared shell:** the tiny BETA badge, 36 to 40 px nav targets, no skip link, the radar animation, the `.bo-keypoints` and `.bo-pull` green bars, heavy workbench and calculator scripts, and 28 small tap targets on the stack page.
- **New articles** have no cover art and use the shared share image. `llms-full.txt` is updated only for the REACH count. Model guides live at `/research/<slug>/`, not `/synapse/models/`.

## Structured data dates (already applied)
Every article date in this pack's structured data now carries a time and timezone, for example `2026-12-09T12:00:00-08:00`. That covers 8,510 values across 2,889 pages, and it clears Google's "Invalid datetime value" and "missing a timezone" warnings. You don't need to run the date script.

After you push and purge, run `node tools/verify-jsonld-dates.mjs` (Node 18 or newer). All pages should pass. If you later edit pages outside this pack by hand, write dates the same way.
