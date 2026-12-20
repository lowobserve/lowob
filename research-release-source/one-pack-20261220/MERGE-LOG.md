# MERGE-LOG: one pack for Rob, December 20, 2026

Built in /home/claude/gc/one (scripts in /home/claude/gc/one/scripts). Base: lowob.com fetched December 20, 2026. Every file in `undo/` was fetched again at the end and compared with the copy the merge used: no drift.

## Layers, in order
1. p1 NEWSDESK (fix/p1/upload, 18 files)
2. p2 groundcontrol data (fix/p2/upload, 914 files)
3. p3 skills and directory (fix/p3/upload, 921 files)
4. MATCH v2 (fix/match/upload, 20 files; bases for index.html and match.js taken from the pack 4 zip undo/)
5. live tool fixes (fix/tools/upload, 10 files; stray scripts ignored)
6. pages5 (pages5/upload, 1,475 files)

2,834 distinct paths across the layers. 2,314 are in one layer only and were copied. 520 are in two or more layers.

## How overlaps were merged
- Text files: for each layer in order, a 3-way merge with `git merge-file`: base = what that layer started from (its own `undo/` copy, or live when it has none), ours = the result so far (starting from live), theirs = the layer. Cloudflare `agent:` metas and the insights beacon were stripped from all three sides first, line by line. When a line-level merge conflicted (45 side-menu pages whose body is a single line), the same 3-way merge was run tag by tag; all 45 then merged cleanly. No conflicts remain.
- Every layer's base matched live, except p3 (pack 2 copies, as its README says) and MATCH (pack 2 and 3 copies). Live had not drifted from any base.
- Result: every later layer already carried the earlier layers' changes, so each 3-way result equals the last layer's copy. Checked, not assumed.

### Special files
- research/ground-control/search-v2.json p2: 6 rows changed in place, 47 added, 3 removed, 0 base rows not found in current
- research/ground-control/search-v2.json p3: 0 rows changed in place, 161 added, 0 removed, 0 base rows not found in current
- research/ground-control/search-v2.json pages5: 9 rows changed in place, 226 added, 0 removed, 0 base rows not found in current
- research/ground-control/search-v2.json: live 4978 -> p2 5022 -> p3 5183 -> merged 5409 (pages5 alone 5204)
- research/ground-control/data/changes.json: live 1194 items, p2 1318, p3 1378; merged by dataset+id = p3 file (1378 items)
- sitemap.xml p1: 2536 URLs in layer, 7 new to merged, 0 removed vs its base
- sitemap.xml p2: 2536 URLs in layer, 0 new to merged, 0 removed vs its base
- sitemap.xml p3: 2668 URLs in layer, 132 new to merged, 0 removed vs its base
- sitemap.xml pages5: 2751 URLs in layer, 222 new to merged, 0 removed vs its base
- sitemap.xml merged: 2890 URLs (live 2529)
- search-v2.json was merged by row (rows have no unique key; 1,037 type+path pairs repeat on live), applying each layer's own diff against its base: pages5's 226 new rows appended and 9 rows changed in place. live + p2 + p3 gives exactly p3's rows (checked as a multiset), and p3's order is kept.
- changes.json was merged by dataset + id + type + date: p3 equals p2 plus 60 skill items, so the result is p3's file.
- sitemap.xml was merged by URL, newest lastmod wins. No layer removed a URL. 8 lastmods were set to 2026-12-20 for pages edited in this merge.
- llms.txt: the brief listed it as a p3 and pages5 overlap. It is not one. p3 changes `/research/ground-control/llms.txt` and pages5 changes the root `/llms.txt`, so there are two separate files and each was copied from its layer. Counts were then fixed in both (see below).
- research/index.html, data pages and nav pages: research/index.html is in pages5 only. Data pages and nav pages are in p2 and p3 and appear in the table below.

### Every overlap (517 text files, plus the 3 special files above)
| Path | Layers | How |
|---|---|---|
| `ai/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `ai/index.md` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `assets/ground-control.css` | p2, p3 | p3 copy is identical to p2 copy (both carry the FIXES.md edits); used as is |
| `index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/accelerators/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/ai/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/ai/index.md` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/business/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/business/index.md` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/calendar/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/0-9/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/a/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/b/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/c/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/d/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/e/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/f/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/g/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/h/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/i/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/j/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/k/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/l/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/m/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/n/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/o/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/p/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/q/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/r/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/s/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/t/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/u/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/v/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/w/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/x/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/y/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/companies/z/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/conference-roi/index.html` | p3, tools | p3 copy equals live (p3 only stripped tags); tools changes applied on top of live; result equals tools copy |
| `research/ground-control/data/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/data/index.md` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/deadlines/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/directory/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/ecommerce/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/ecommerce/index.md` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/4yfn-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/78th-world-news-media-congress-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/aba-conference-for-community-bankers-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/aba-risk-and-compliance-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/acl-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/acm-ccs-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/adexchanger-connect-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/adexchanger-next-programmatic-io-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/adfest-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/adobe-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/adopting-bitcoin-cape-town-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/advertising-week-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/advertising-week-new-york-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/afp-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/africa-tech-festival-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/agntcon-mcpcon-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ai-and-big-data-expo-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ai-and-big-data-expo-north-america-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ai-expo-africa-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ai-expo-for-national-competitiveness-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ai-expo-korea-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ai-infra-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ana-ai-and-technology-for-marketers-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ana-brand-masters-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ana-creator-marketing-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ana-masters-of-advertising-law-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ana-masters-of-b2b-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ana-masters-of-marketing-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ana-measurement-and-analytics-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/andicom-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/anga-com-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/apas-show-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/asia-tech-x-singapore-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/auscert-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/aws-reinvent-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/b2b-marketing-exchange-west-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/b2b-marketing-live-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/baft-international-trade-and-payments-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/banff-world-media-festival-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/bengaluru-tech-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/beyond-expo-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/big-data-ldn-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/bitcoin-mena-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/bits-and-pretzels-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/black-hat-asia-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/black-hat-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/black-hat-middle-east-and-africa-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/blockchain-africa-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/blockchain-life-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/blockdown-dubai-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/brand-licensing-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/brand-licensing-expo-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/brandweek-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/brightonseo-san-diego-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/brightonseo-uk-april-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/call-and-contact-centre-expo-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/campaign360-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/cba-live-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ceatec-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/channel-partners-conference-and-expo-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/cisco-live-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city-week-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/amsterdam/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/austin/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/barcelona/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/berlin/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/boston/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/cannes/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/cape-town/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/chicago/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/denver/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/dubai/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/frankfurt/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/hong-kong/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/las-vegas/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/lisbon/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/london/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/los-angeles/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/miami-beach/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/montreal/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/munich/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/nashville/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/new-york/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/orlando/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/paris/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/riyadh/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/san-diego/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/san-francisco/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/san-jose/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/sao-paulo/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/seoul/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/singapore/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/stockholm/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/sydney/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/tokyo/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/toronto/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/city/washington-dc/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/cmx-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/code-blue-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/coinfest-asia-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/commercenext-growth-show-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/computex-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/consensus-hong-kong-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/consensus-miami-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/content-marketing-world-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/convergence-india-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/cpdp-20th-edition-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/creator-economy-live-east-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/creator-economy-live-west-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/crypto-valley-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ctv-world-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/customer-contact-week-las-vegas-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/customer-contact-week-nashville-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/customer-contact-week-orlando-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/cv-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/cvpr-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/cybertech-global-tel-aviv-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/cyberuk-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/d-congress-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/d3con-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/data-innovation-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/deep-learning-indaba-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/deliver-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/dell-technologies-world-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/devcon-9-lisbon-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/digiday-media-buying-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/digiday-programmatic-marketing-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/digiday-publishing-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/digital-asset-summit-nyc-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/digital-assets-forum-new-york-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/digital-assets-week-asia-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/digital-assets-week-dubai-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/dmexco-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/dreamforce-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/dubai-fintech-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/dubai-future-week-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/dutch-blockchain-week-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/e-commerce-one-to-one-monaco-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ecommerce-expo-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ekoparty-miami-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/emerge-americas-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/etail-palm-springs-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ethcc-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ethcluj-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ethconf-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ethdenver-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ethprague-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/eu-startups-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/eurofinance-international-treasury-management-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/european-blockchain-convention-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/european-film-market-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/european-identity-and-cloud-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/experiential-marketing-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/fame-week-africa-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/fia-boca-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/fii-priority-miami-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/fii10-week-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/finovatefall-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/finovatespring-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/fintech-americas-miami-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/fintech-devcon-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/fintech-meetup-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/fintech-mexico-festival-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/fipp-world-media-congress-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/forrester-b2b-summit-emea-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/forrester-b2b-summit-north-america-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/forrester-security-and-risk-forum-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/forum-e-commerce-brasil-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/future-product-days-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/future-proof-citywide-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/future-proof-festival-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-application-innovation-and-business-solutions-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-cso-and-sales-leader-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-cso-and-sales-leader-conference-emea-london-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-customer-service-and-support-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-cybersecurity-and-risk-management-summit-australia-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-cybersecurity-and-risk-management-summit-brazil-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-cybersecurity-and-risk-management-summit-india-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-cybersecurity-and-risk-management-summit-uk-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-data-and-analytics-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-data-and-analytics-summit-london-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-data-and-analytics-summit-mumbai-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-data-and-analytics-summit-sydney-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-identity-and-access-management-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-identity-and-access-management-summit-uk-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-it-infrastructure-operations-and-cloud-strategies-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-it-symposium-xpo-australia-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-it-symposium-xpo-barcelona-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-it-symposium-xpo-brazil-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-it-symposium-xpo-india-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-it-symposium-xpo-japan-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-it-symposium-xpo-orlando-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-marketing-symposium-xpo-americas-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-marketing-symposium-xpo-emea-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-product-leadership-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-supply-chain-planning-summit-americas-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-supply-chain-planning-summit-emea-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gartner-supply-chain-symposium-xpo-emea-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gdc-festival-of-gaming-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/genesys-xperience-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gitex-ai-latam-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gitex-global-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gitex-nigeria-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/github-universe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/global-fintech-fest-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/gong-celebrate-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/google-cloud-next-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/google-i-o-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/govware-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/groceryshop-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/hello-tomorrow-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/hong-kong-crypto-festival-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/hong-kong-fintech-week-x-startmeuphk-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/humanx-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/iab-ai-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/iab-creatorfronts-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/iab-newfronts-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/iab-public-policy-and-legal-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/iabc-world-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/iapp-global-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/iapp-privacy-security-risk-ai-governance-global-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/iapp-uk-intensive-ai-governance-global-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ibc-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ibm-think-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/icba-live-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/iccv-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/iconnections-global-alts-miami-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/icr-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ieee-symposium-on-security-and-privacy-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ijcai-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ilmc-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/incyber-forum-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/india-blockchain-week-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/infosec-world-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/infosecurity-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/infoshare-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/innovative-payments-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/insurtech-insights-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/insurtech-insights-usa-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/inter-bee-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/international-cyber-expo-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/international-journalism-festival-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/invest-europe-investors-forum-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/invest-europe-venture-capital-forum-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/investopia-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ipem-global-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ipi-world-congress-and-media-innovation-festival-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/isc-high-performance-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/isc2-security-congress-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/itc-vegas-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/japan-fintech-week-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/korea-blockchain-week-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/kubecon-cloudnativecon-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/kubecon-cloudnativecon-north-america-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/latitude59-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/leap-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/legalweek-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/logimat-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/london-tech-week-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/m360-asean-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/m360-latam-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/mad-fest-london-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/mag-payments-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/marche-du-film-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/marketingprofs-b2b-forum-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/medallia-experience-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/merchant-payments-ecosystem-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/merge-buenos-aires-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/merge-madrid-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/microsoft-build-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/microsoft-fabric-community-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/microsoft-ignite-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/mifa-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/milken-institute-global-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/milken-institute-global-investors-symposium-hong-kong-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/mind-the-sec-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/mining-disrupt-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/mip-talks-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/mipcom-cannes-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/mma-impact-brasil-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/modern-retail-marketing-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/money20-20-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/money20-20-middle-east-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/money20-20-usa-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/month/april-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/month/august-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/month/december-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/month/february-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/month/january-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/month/july-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/month/june-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/month/march-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/month/may-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/month/november-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/month/october-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/month/september-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/mrc-vegas-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/munich-cyber-security-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/music-biz-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/naacl-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/nab-show-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/nab-show-new-york-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/neurips-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/next-block-expo-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/nextech-week-tokyo-autumn-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/nfc-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/nice-interactions-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/nordic-business-forum-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/nrf-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/nrf-asia-pacific-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/nrf-nexus-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/nullcon-goa-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/nutanix-next-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/nvidia-gtc-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/odsc-east-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/odsc-west-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ondo-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/open-banking-expo-canada-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/open-banking-expo-uk-and-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/open-nexus-india-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/open-source-summit-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/open-source-summit-north-america-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/oracle-ai-world-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/payments-canada-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/pendomonium-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/pocket-gamer-connects-london-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/podcast-movement-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/point-zero-forum-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/possible-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/productized-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/proof-of-talk-paris-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/prosper-show-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/prsa-icon-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/pycon-us-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/pytorch-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/qcon-london-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/qcon-san-francisco-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/qualtrics-x4-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ragan-earned-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ragan-future-of-communications-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ragan-social-media-and-marketing-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/rare-evo-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/re-publica-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/real-world-crypto-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/recsys-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/red-hat-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/region/africa/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/region/asia-pacific/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/region/europe/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/region/latin-america/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/region/middle-east/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/region/north-america/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/retail-week-live-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/rightscon-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/rila-link-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/ripple-swell-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/saasiest-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/saastock-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/saastr-ai-annual-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/salesforce-connections-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/salt-london-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sandler-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sap-sapphire-barcelona-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sap-sapphire-orlando-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/savca-private-capital-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/seamless-africa-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/seamless-digital-commerce-middle-east-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/seamless-fintech-middle-east-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/seamless-saudi-arabia-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sector-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sector/ai/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sector/business/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sector/commerce/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sector/cybersecurity/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sector/fintech/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sector/funding/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sector/gtm/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sector/marketing/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sector/media/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sector/saas/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sector/web3/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/series-mania-forum-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/series/black-hat/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/series/consensus/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/series/iapp/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/series/money20-20/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/series/shoptalk/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/series/token2049/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/series/web-summit/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/servicenow-knowledge-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/shoptalk-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/shoptalk-fall-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/shoptalk-spring-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sibos-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sigmod-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/signal-week-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/singapore-fintech-festival-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/singapore-international-cyber-week-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/slush-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/smart-tech-korea-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/smarter-faster-payments-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/snowflake-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/social-media-week-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/solana-breakpoint-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/south-summit-madrid-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/stablecon-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/stablecon-emea-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/strategy-world-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/stripe-sessions-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/subsummit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/superai-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/superreturn-africa-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/superreturn-international-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/superreturn-north-america-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/superreturn-venture-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sushi-tech-tokyo-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/switch-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sxsw-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/sxsw-london-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/talent-land-mexico-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/tech-for-retail-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/tech-show-london-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/techbbq-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/techchill-riga-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/techcrunch-disrupt-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/the-ai-summit-london-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/the-hub-davos-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/the-london-book-fair-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/the-podcast-show-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/the-tv-festival-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/the-web-conference-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/token-new-york-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/twitchcon-europe-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/unbound-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/uxdx-usa-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/venture-atlanta-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/vidcon-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/vidsummit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/vivatech-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/vmware-explore-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/vtex-day-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/waib-summit-monaco-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/web-summit-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/web-summit-vancouver-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/webwinkel-vakdagen-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/wfa-global-marketer-week-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/white-label-world-expo-new-york-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/world-ai-cannes-festival-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/world-business-forum-new-york-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/world-it-show-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/world-retail-congress-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/world-summit-ai-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/events/zendesk-relate-2027/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/fintech/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/fintech/index.md` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/grants/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/index.md` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/match/index.html` | p2, p3, match | 3-way merges in order: live to p2, p2 to p3 (base p3/undo), p3 to match (base = pack 3 copy in the MATCH zip undo); result equals the match copy |
| `research/ground-control/match/match.js` | p2, match | 3-way merge: live to p2, then p2 to match (base = pack 2 copy in the MATCH zip undo); result equals the match copy |
| `research/ground-control/media/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/media/index.md` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/prices/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/regulation/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/rules-and-prices/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/rules-and-prices/index.md` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/sources/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/tools/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/tools/index.md` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/web3/index.html` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |
| `research/ground-control/web3/index.md` | p2, p3 | 3-way merge, base = p3/undo (the pack 2 copy p3 started from); merged result is byte-identical to p3 |

## Added in this merge
- Cache strings: every changed CSS and JS file now loads at `?v=20261220p` on every page that links it: ground-control.css, build-order.css, handoff-review.css, refined.css, research-design.css, synapse-workbench.js, gc-conference-roi.js, and MATCH's match.js, match-v2.js, meta.js and v2/index.js, plus the v2 group loader inside match.js. That is 10843 asset references and 4 MATCH references. Pages that link these files and were not in any layer were fetched from live and added: 1794 pages, among them /synapse/optimizer/ and /synapse/access-check/ (workbench script, was ?v=1). Their only changes are the cache strings, the items below and the tag strip.
- House style:
  - assets/build-order.css: .bo-figure and :is(.bo-example,.bo-gateway) lose the 2px green left bar; the example and gateway frames get 40px top and bottom margin and 0 side padding instead
  - assets/refined.css: .r2-box ("In this series") loses the 2px green left bar (1px outline all round stays); top and bottom margin 2.5rem to 2.75rem
  - assets/research-design.css: .research-next-action ("Next move") loses the 3px left bar; margin 38/42px to 44/48px
  - assets/research-design.css: one rule block appended at the end: a.toc-all-research is plain sentence-case link text (no box, fill, glow, uppercase or letter spacing), 44px tall
  - "All Research" link text changed to "All research" on 1,269 pages. The same class also carries other labels ("The 2027 stack", "REACH overview", "All CORTEX reviews"), and those now show as plain links too.
  - Not changed: the BETA badge; `.bo-keypoints` and `.bo-pull` bars (not in the brief); the faint green scroll-hint gradient on `.bo-figure` under 780 px.
- Stray Markdown: 69 places on 31 pages showed literal `**` around **lowob** (pages5). Removed.
- **lowob** bold: 1,606 unbolded mentions in page body text on 839 pages were wrapped in `<b>`. Left unbolded on purpose: skill IDs such as `lowob/answer-first-rewrite`, text inside `<option>`, the `.md` twins' "Publisher: lowob" header lines, and email and domain text.
- Helicone: helicone.ai/pricing (read December 20, 2026) lists Pro at $79 a month and says "Helicone is now part of Experiential Labs". Helicone's own post of March 3, 2026 (helicone.ai/blog/joining-mintlify) says the service stays live in maintenance mode. The key facts row, the price table and the changelog on /research/top-5-llm-observability-and-evaluation-platforms/ (html and md) now say this. Two AGENTS pages that list Helicone at $79 also got a maintenance-mode note: how-to-tell-if-an-agent-is-working and how-to-log-trace-and-cost-an-agent (html and md).
- Counts:
  - research topic card deltas (merged minus live): {'AI agents and automation': 97, 'AI models and infrastructure': 93, 'AI pricing and economics': 19, 'AI governance and regulation': 1, 'Software and SaaS': 9, 'Partnerships and distribution': 3}
  - index.html: "972 library entries" -> "1,194 library entries" (1x)
  - research/index.html: 1194 -> 1,194 (2x)
  - research/index.md: 1194 -> 1,194 (1x)
  - research/ground-control/sources/index.html: "22 price changes" -> "23 price changes" (1x)
  - research/ground-control/sources/index.html: "205, with how you buy" -> "211, with how you buy" (1x)
  - research/ground-control/sources/index.md: "205, with how you buy" -> "211, with how you buy" (1x)
  - research/ground-control/tools/index.md: "add up to more than 992" -> "add up to more than 1,025" (1x)
  - research/ground-control/llms.txt: "861 events, 824 with dates" -> "861 events, 831 with dates" (1x)
  - research/ground-control/llms.txt: "All Tools: 978 for" -> "All Tools: 1,025 for" (1x)
  - research/ground-control/llms.txt: "824 dated 2027 events and 978 tools" -> "831 dated 2027 events and 1,025 tools" (1x)
  - research/ground-control/llms.txt: "22 dated changes" -> "23 dated changes" (1x)
  - research/ground-control/llms.txt: "Search 824 dated 2027 events" -> "Search 831 dated 2027 events" (1x)
  - research/ground-control/llms.txt: "29 regulatory dates" -> "52 regulatory dates" (1x)
  - research/ground-control/llms.txt: "regulatory.csv): 29 dates" -> "regulatory.csv): 52 dates" (1x)
  - llms.txt: "29 regulatory dates" -> "52 regulatory dates" (1x)
  - how-to-analyze-a-spreadsheet index.html: 992 -> 1,025 (2x)
  - how-to-analyze-a-spreadsheet index.md: 992 -> 1,025 (2x)
  - chip replacements: {'What changed chip': 175, 'All research chip': 175, 'subject chip ai-agents-and-automation': 175, 'subject chip ai-models-and-infrastructure': 175, 'subject chip ai-pricing-and-economics': 175, 'subject chip ai-governance-and-regulation': 175, 'subject chip software-and-saas': 0, 'subject chip partnerships-and-distribution': 175}
  - Research subject chips in the side menu were raised by the number of new library cards with that topic: AI agents 79 to 176, AI models 74 to 167, AI pricing 59 to 78, AI rules and governance 69 to 70, Partnerships 59 to 62. Live chips did not match card tags before, so these are live plus new cards, not a recount.

## Checks (run on upload/)
- JSON: 8 JSON files and 5,966 JSON-LD blocks parse.
- Internal links: 9,266 distinct internal links from html and md, resolved against the pack plus live. 5,145 were requested live. 0 broken. The 4 links in research/index.md that the pages5 notes call broken on live (how-to-detect-model-drift, how-to-write-a-b2b-press-release, how-to-run-a-marketing-rfp, what-is-entity-resolution) now 301 on live to what-is-model-drift, what-is-a-press-release, marketing-rfp-template and what-is-a-golden-record. They work but redirect.
- URLs: 2,908 pages with a canonical across pack plus live. No duplicates, and every pack page's canonical is its own path.
- Counts: side menu on 175 pages: Events 831, Rules 52, Deadlines 30, All tools 1,025, Company tools 619, Personal tools 255, Ad vendors 211, Skills 60, What changed 23, All research 1,194, all the same on every page. Stale-number scan clean except the items under "Needs a person".
- Em dashes and exclamation marks in visible text, pack pages: 12 hits, all proper names or quotes (event "SCORE! 2027", n8n template "Like a Pro!", spreadsheet "#VALUE!", a HumanX organizer quote with an em dash). Live-added pages: 8 pre-existing hits in quotes and names. None changed.
- Headless Chrome 1440 and 390 px, pack served over live (local port 8931): 20 pages, 40 loads, no sideways scroll, no console or page errors, no failed local requests. MATCH Shopify query: "Matches for “Answer customer support”", Fin AI Agent, Help Scout, Zendesk AI Agents, Chatbase, Fin; Skills in the menu; "831 dated events in 2027". Screenshots viewed: home 1440, /research/agents/ 1440, prices 390, MATCH 1440, observability article 390, Brief 390, plus element shots of the series box, Next move box and sidebar.
- MATCH harness (`node test-harness.js`, copy pointed at the merged match-v2.js and meta.js): 15 of 15 tests pass. verify-split against the merged v2/ folder: 984 records, 0 match diffs, 0 parse diffs. Persona 9 in the browser: Lakera 95, Copilot Studio and Agent 365 86, Credo AI 100, Vanta 84, Microsoft Entra Agent ID 95, the same as out-final.json. No change.
