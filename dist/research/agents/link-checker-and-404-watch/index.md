# How to check links and watch for 404s with an agent

Source: https://lowob.com/research/agents/link-checker-and-404-watch/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Find broken links and 404s with a free checker, then let an agent propose redirects, 404s or 410s for a person to approve. Free skill, weekly routine.

**To check your links, run a link checker over your site on a schedule, send the broken URLs to an agent that proposes a redirect, a 404 or a 410 for each one, and have a person approve before any redirect goes live.** A cheap or free checker does the finding and the agent does the deciding. The skill below is the redirect-map skill from the groundcontrol library, extended for a weekly 404 watch.

**IN SHORT:** A broken link is only a problem if something real should be there. Some URLs deserve a redirect to a true equivalent, some deserve a plain 404, and some, like an expired promotion, deserve a 410 (gone). Sending everything to the home page is the lazy way out, and it isn't a fix.

## Key facts

| Fact | Detail |
| --- | --- |
| How Google treats errors | It drops 4xx URLs from the index (except 429). A 301 is a strong signal, a 302 a weak one, and 308 equals 301. 5xx errors slow the crawl, and indexed URLs are kept but eventually dropped. A 200 page that reads like an error is shown as a soft 404 ([Google](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)) |
| Cloudflare Pages redirects | A `_redirects` file allows 2,000 static and 100 dynamic redirects (2,100 combined), 1,000 characters per rule. Redirect codes 301, 302, 303, 307 and 308 work, and the default is 302. Codes such as 404 and 410 aren't supported. The top matching rule wins. Rules don't apply to routes served by Pages Functions ([Cloudflare](https://developers.cloudflare.com/pages/configuration/redirects/)) |
| lychee | A fast, async link checker written in Rust (Apache-2.0 or MIT). It checks links in websites, HTML, Markdown, CSS and XML, and has an official GitHub Action. It exits with code 2 when a link fails, and `--cache` keeps results between runs so later checks go faster ([GitHub](https://github.com/lycheeverse/lychee)) |
| Search Console API | Search Analytics allows 1,200 queries a minute per site ([Google](https://developers.google.com/webmaster-tools/limits)) |
| robots.txt | A request, not access authorization. A 4xx on robots.txt means a crawler may crawl anything; a 5xx means it must assume everything is disallowed ([RFC 9309](https://www.rfc-editor.org/rfc/rfc9309)) |
| **lowob**'s own pilot | On 11 saved groundcontrol pages: 654 distinct internal links, 165 not in **lowob**'s page list, and none of the 165 was a missing page (**lowob** count, December 20, 2026) |

## Copy the skill and try it

### Want this? Copy this skill

This is the groundcontrol library's redirect-map skill, extended for a weekly 404 watch. You give it the broken URLs from a checker or Search Console along with your current page list, and it proposes redirects, 404s and 410s. This is version 1.1, and the new part is the section called "Added rules for this piece".

```
---
name: redirect-map-for-broken-urls
description: "Builds a 301 redirect map from a list of 404 or old URLs (from Search Console, a crawler or a site migration) and the current page list: best match for each, reason, confidence, and URLs to leave as 404 or 410. Outputs in CSV and common host formats. A person approves before redirects go live. Use for site migrations, URL changes, fixing 404s and cleaning up after a redesign."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.1"
  source: https://lowob.com/research/ground-control/skills/redirect-map-for-broken-urls/
---
# Map broken URLs to redirects

## Step 1: Inputs
- Broken or old URLs (with clicks or links if available: these matter most).
- Current live pages (a sitemap or page list).
- The host or platform, if known (Cloudflare, Netlify-style `_redirects`, Apache `.htaccess`, Nginx, a CMS redirect screen).

## Step 2: Match
For each old URL, choose the single best current page:
- Same content moved: redirect to the new location (high confidence).
- Similar topic: redirect to the closest page (medium).
- No real equivalent: don't redirect to the homepage by default. Leave it as 404, or 410 if it was removed on purpose (low value). Search engines treat mass homepage redirects like 404s anyway.
- Avoid chains: point straight at the final URL, never at another redirect.
- Keep query strings out unless they change the content.

## Step 3: Output
1. Table: old URL / new URL or 404/410 / reason / confidence.
2. The same map in the host's format (CSV if unknown).
3. Questions for anything low confidence.
4. "Approve before applying. After applying, test five redirects and check Search Console in a week."

## Added rules for this piece
- Confirm each broken URL's real status (200, 301, 404, 410, 5xx) before proposing anything. A 5xx is a server problem, not a missing page: report it separately.
- Send each URL to its final target in one hop. Never point at a URL that itself redirects.
- If the host is Cloudflare Pages, write the map as a `_redirects` file: one rule per line, `source destination 301`. The file allows 2,000 static and 100 dynamic redirects; say how many you used.
- Skip file types you were not asked to check (CSS, JSON, CSV, calendar files). List them as "not checked".
- A soft 404 (a 200 page that reads like an error) counts as broken; list it with the 404s.
```

### Try it in 5 minutes

1. Add the skill using the steps below, or paste it into a new chat.
2. Send this prompt. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see", then swap in your own URLs.

```
Make a redirect map. Host: Netlify-style _redirects file.

Broken URLs (from Search Console):
/services/drain-cleaning.html
/blog/2023/winter-pipes
/team
/old-promo-spring-2022
/services/water-heater-repair.html

Current pages:
/services/drain-cleaning/
/services/water-heaters/
/blog/protect-pipes-in-winter/
/about-us/
/contact/
```

- **Claude (claude.ai or desktop):** save the block as `SKILL.md` inside a folder named `redirect-map-for-broken-urls`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills are available on every Claude plan, including Free, once code execution is turned on, though a Team or Enterprise owner can switch them off ([Claude help](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/redirect-map-for-broken-urls/SKILL.md`, then type `/redirect-map-for-broken-urls` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input ([OpenAI Academy](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.

### What you should see

**lowob** tested this on December 20, 2026, and the output below is what came back when the original library version of the skill (1.0) was followed strictly on this sample. Version 1.1's added rules haven't been re-run on it yet, so expect the same shape, plus the extra checks. Your wording will differ.

```
| Old URL | New URL | Reason | Confidence |
|---|---|---|---|
| /services/drain-cleaning.html | /services/drain-cleaning/ | same page, new URL format | high |
| /services/water-heater-repair.html | /services/water-heaters/ | repair is covered by the water heaters page | medium |
| /blog/2023/winter-pipes | /blog/protect-pipes-in-winter/ | same topic, likely the same post | high |
| /team | /about-us/ | team info usually lives on About | medium |
| /old-promo-spring-2022 | 410 | expired promotion, no equivalent | high |

_redirects
/services/drain-cleaning.html      /services/drain-cleaning/       301
/services/water-heater-repair.html /services/water-heaters/        301
/blog/2023/winter-pipes            /blog/protect-pipes-in-winter/  301
/team                              /about-us/                      301
/old-promo-spring-2022             /gone/                          410

Questions
- Does /about-us/ include the team? If not, /team may deserve its own page.
- Does /services/water-heaters/ cover repairs, or only installs?

Note on the 410 line: in Netlify-style files a 410 rule still needs a target; the host serves that page (here a simple /gone/ page saying the offer has ended) with a 410 status instead of redirecting. Check your host's docs for the exact syntax.
Approve before applying. After applying, test five redirects and check Search Console in a week.
```

Look at the last line of the table, where the old promotion gets a 410 and isn't redirected to the home page, because nothing replaces it. The sample is written for a Netlify-style file. Cloudflare Pages doesn't support 410 in `_redirects` ([Cloudflare](https://developers.cloudflare.com/pages/configuration/redirects/)), so if you're hosted there, leave that line out and let the old address return a plain 404. Google treats the two the same.

![A raw count becomes a sorted list with reasons. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/link-checker-and-404-watch-3.svg)

A raw count becomes a sorted list with reasons

Text version of this visual

1. Before (Naive check, **lowob** pilot): 165 internal links are not in the page list.
2. After (After sorting by file type): 147 calendar and Markdown files, 18 asset files, 0 missing pages.

### Make it yours

- Paste the "Not found (404)" list from Search Console's Pages report, sorted by links or clicks if you have them.
- Set your host's redirect format in the skill once.
- For big migrations, run it in Claude Code so matching uses the full sitemap and the output is a file.
- Add a skip list of file types. On its own saved pages, **lowob** found 147 calendar and Markdown files and 18 asset files among 165 non-page links.
- Set the weekly schedule like **lowob**'s [scheduled data recheck](https://lowob.com/research/agents/scheduled-data-rechecks/): the checker finds, the agent proposes, a person applies.

### When it goes wrong

| What you see | What to do |
| --- | --- |
| Everything goes to the homepage. | Step 2 rules it out. Ask for a 404 or 410 where nothing fits. |
| Redirect chains appear after a second migration. | Give it the existing redirect list and ask it to point every old URL at the final page. |
| Wrong syntax for your host. | Name the host, and check one rule in its docs before applying the rest. |
| The checker reports hundreds of "broken" links that are really data files. | Add the file-type skip list from the added rules. |

## What counts as a broken link?

A link is broken when the page it points to returns an error, or loads but reads like one. That second case is a soft 404, a page that returns 200 but looks like an error, which Search Console reports ([Google](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)). A 5xx is a different problem, since it means the server failed and doesn't mean the page is gone, so the skill reports those separately.

## What does Google do with a 404, a 410 and a redirect?

Google treats all 4xx errors the same, apart from 429, and drops those URLs from the index. The table below shows what **lowob** does with each status.

| Status | What it means | What **lowob** would do |
| --- | --- | --- |
| 404 | Not found | Redirect only if a true equivalent exists; otherwise leave it |
| 410 | Gone on purpose | Use for expired offers and removed pages with no equivalent |
| 301 | Moved for good | A strong signal; point to the final URL in one hop |
| 302 | Temporary | A weak signal; don't use it for a permanent move |
| 5xx | Server error | Fix the server; report separately |
| Soft 404 | A 200 page that reads like an error | Count it as broken and list it with the 404s |

## Which tool finds them: crawler, Search Console or an open-source checker?

Any of them will work, and for a small site you don't have to pay. Google Search Console lists crawl errors and soft 404s for free, lychee is a free, open-source checker with a GitHub Action, and Screaming Frog's free version crawls up to 500 URLs. Past that, a paid crawler such as Screaming Frog or Sitebulb walks the whole site. From groundcontrol by **lowob**, read December 20, 2026: Screaming Frog is £199 a user a year ([$279 in the US](https://lowob.com/synapse/compare/ahrefs-alternatives/)), Sitebulb is $18 a user a month and Ahrefs is $29 a month. Claude Code, if you want it to do the matching, is $20 a month ($17 annual). See **lowob**'s [SEO platforms and crawlers](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/) page and [Search Console](https://lowob.com/synapse/tools/google-search-console/).

## How do you go from a list to decisions?

Give the agent the broken URLs and your current page list, and ask it to answer redirect, 404 or 410 for each URL. The skill confirms each URL's real status first, sends each redirect to its final target in one hop, and asks you questions where it can't tell. A person reads the map before anything is applied.

![A weekly check finds broken links; an agent proposes fixes; a person applies them. Steps: Weekly schedule; Link checker crawls the site; List of broken URLs; Match each to a real page; Redirect, 404 or 410; Person approves the map; Redirect file applied.](https://lowob.com/assets/agents/link-checker-and-404-watch-1.svg)

Finding is automatic. Fixing is approved.

Text version of this visual

1. Trigger: Weekly schedule
2. Tool call: Link checker crawls the site
3. Input: List of broken URLs
4. Agent step: Match each to a real page
5. Agent step: Redirect, 404 or 410
6. Person approves: Person approves the map
7. Output: Redirect file applied

## How do you write the redirect file?

On Cloudflare Pages it's a `_redirects` file with one rule per line, written as `source destination 301`. It holds 2,000 static and 100 dynamic redirects, and the skill tells you how many you've used ([Cloudflare](https://developers.cloudflare.com/pages/configuration/redirects/)). The top matching rule wins, so order matters. Other hosts use other formats, so tell the skill which one you're on.

If you're on Cloudflare Pages, check that you have a `404.html` file at the top level of your site. Without one, Pages answers a missing address with your root `index.html` ([Cloudflare](https://developers.cloudflare.com/pages/configuration/serving-pages/)), so a dead link can load your home page and never show up as a 404 in the checker.

## What does the weekly 404 watch look like?

A checker runs on Monday, the agent turns the broken list into a proposed file, and a person applies it. At Quillmoor, a made-up 12-person firm, the marketing lead gets the Monday list and the ops lead approves the map. So the finding happens on its own, and the fixing waits for someone to approve it.

![The agent proposes the map; a person applies it. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/link-checker-and-404-watch-4.svg)

The agent proposes the redirect map; a person applies it.

Text version of this visual

1. Runs alone: Read the checker output: Read only
2. Runs alone: Draft the redirect map: A file
3. Needs a person: Apply redirects on the host: Ops lead
4. Needs a person: Choose 410 over 404: Content owner
5. Never: Redirect everything to the home page: Search engines treat it like a 404
6. Never: Edit the live site: Out of scope
7. Rule: No redirect goes live without a person.

The five parts: the model matches and explains, the skill carries the rules, the tools are a link checker and your page list (read only), and there's no memory.

![The 404 agent matches and explains; the checker finds. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/link-checker-and-404-watch-2.svg)

The 404 agent matches and explains; the checker finds

Text version of this visual

1. Model, used. Claude matches and explains.
2. Instructions, used. The skill plus the added rules.
3. Skills, used. redirect-map-for-broken-urls v1.1.
4. Tools, used. A link checker and the page list; read-only.
5. Memory, not used

## What shouldn't you check?

Skip the files that aren't pages. On 11 saved groundcontrol pages, a naive check found 654 distinct internal links and flagged 165 that weren't in **lowob**'s page list, and none of those was a missing page. 147 were calendar or Markdown files, and 18 were CSS, JSON or CSV assets. The skill now lists those as "not checked". Check by file type, or you'll spend time chasing pages that were never missing.

## What lowob would do

1. Run a free checker over your site once, and keep the list.
2. Export your Search Console "Not found (404)" list.
3. Run the skill on both, with your page list.
4. Read the proposed file, answer the questions it lists, then apply it.
5. Test five redirects, and look at Search Console in a week.
6. Want help setting up a weekly site-health routine? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

Also see [the AI agent monitoring checklist](https://lowob.com/research/ai-agent-monitoring-checklist/), [hosting and deploy](https://lowob.com/synapse/stack/hosting-and-deploy/) and [making your site readable by AI agents](https://lowob.com/research/how-to-make-your-site-readable-by-ai-agents/).

## Common questions

### Should I redirect every 404 to the home page?

No, redirect only when a real equivalent exists. **lowob**'s skill rules out the blanket home-page redirect.

### What is a soft 404?

A page that returns 200 but reads like an error. Search Console reports it.

### How many redirects can Cloudflare Pages hold?

2,000 static and 100 dynamic, 2,100 combined.

In this series · **lowob** AGENTS · Module 4: Site management and web

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to build a website change pack from live, with undo copies](https://lowob.com/research/agents/site-change-pack-with-undo/) Site management and web
- [How to deploy a website through GitHub and Cloudflare Pages with an agent](https://lowob.com/research/agents/deploy-github-cloudflare-pages/) Site management and web
- [How to recheck your data on a schedule: the groundcontrol recheck, step by step](https://lowob.com/research/agents/scheduled-data-rechecks/) Site management and web
- [How to get a weekly analytics report written for you](https://lowob.com/research/agents/weekly-analytics-report-agent/) Site management and web
- [How to route website form leads to the right person with an agent](https://lowob.com/research/agents/website-forms-and-lead-routing/) Site management and web
- [How to run an accessibility check on your website with an agent](https://lowob.com/research/agents/website-accessibility-check/) Site management and web
- [How to check and fix page speed with an agent](https://lowob.com/research/agents/page-speed-check/) Site management and web
- [How to tidy up your website images and assets with an agent](https://lowob.com/research/agents/image-and-asset-tidy-up/) Site management and web
- [How to watch your website for downtime and unexpected changes](https://lowob.com/research/agents/website-uptime-and-change-alerts/) Site management and web

## Next move

Run a free link checker over your site once, and take out the calendar, Markdown and asset files before you count anything as broken. If you can't tell which of the rest should redirect and which should stay a 404, bring that list to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-link-checker-and-404-watch) Starts with a free one-hour consultation.

## Sources

- [Google: HTTP status codes and network errors](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)
- [Cloudflare Pages: redirects](https://developers.cloudflare.com/pages/configuration/redirects/)
- [lychee on GitHub](https://github.com/lycheeverse/lychee)
- [Google: Search Console API limits](https://developers.google.com/webmaster-tools/limits)
- [RFC 9309: robots.txt](https://www.rfc-editor.org/rfc/rfc9309)
- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026
- **lowob** pilot count on 11 saved groundcontrol pages, December 20, 2026

Checked December 20, 2026, with Cloudflare's redirect rules, lychee and Anthropic's skills article rechecked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to check links and watch for 404s with an agent. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/link-checker-and-404-watch/](https://lowob.com/research/agents/link-checker-and-404-watch/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added Screaming Frog's free version, which crawls up to 500 URLs, and its US price.
- December 23, 2026: Added lychee's exit code and cache option, said that Cloudflare Pages doesn't support 410 in its redirect file, and updated the steps for adding the skill to Claude.
- December 20, 2026: First published.
