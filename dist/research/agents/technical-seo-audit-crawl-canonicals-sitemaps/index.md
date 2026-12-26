# How to check your sitemap and canonicals with AI (technical SEO)

Source: https://lowob.com/research/agents/technical-seo-audit-crawl-canonicals-sitemaps/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Distribution

> Summary: Copy a skill that checks your sitemap against a crawl: redirects, errors, noindex, wrong canonicals and duplicates. Gives exact fixes and a clean list.

**To check a sitemap, crawl your site, then compare each sitemap URL's status, canonical and indexability: it should list only live, indexable pages whose canonical is themselves. The skill below does that comparison from a crawl export and returns a problems table, a fix list and a clean list of URLs. A person approves and applies every change.**

**IN SHORT:** A sitemap is a list of the pages you want search engines to find. If it lists pages that redirect, error or are marked noindex, it's giving the wrong directions. Crawl the site, compare, and fix the list.

## Want this? Copy this skill

This skill checks that your sitemap lists only live pages with the right canonical, and what you give it is a crawl export. It flags sitemap URLs that redirect, error or are noindexed, canonicals that point elsewhere, http/https and www mismatches, and duplicates, then gives a fix list and a clean sitemap list.

```
---
name: sitemap-and-canonical-check
description: "Audits an XML sitemap against crawl data: status codes, canonical tags, noindex, protocol (http vs https), host (www vs non-www) and trailing-slash consistency. Flags sitemap URLs that redirect, 404 or are noindexed, canonicals pointing elsewhere, and duplicates, then lists exact fixes. A person approves changes. Use for indexing problems, 'page not indexed' reports and post-migration checks."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/sitemap-and-canonical-check/
---
# Check your sitemap and canonicals

## Step 1: Inputs
For each URL in the sitemap: status code, canonical URL, robots meta (index or noindex), and whether it appears in internal links. Plus the site's preferred form: https, www or not, trailing slash or not. If the user doesn't know the preferred form, infer it from the majority of canonicals and say so.

## Step 2: Flag
- **In sitemap but not 200:** redirects (3xx) or errors (4xx, 5xx). Sitemaps should list only final, live URLs.
- **Noindexed in sitemap:** remove from sitemap or remove noindex, whichever is intended.
- **Canonical points elsewhere:** the sitemap should list the canonical version.
- **Form mismatches:** http vs https, www vs non-www, slash vs no slash.
- **Duplicates:** two forms of the same page both listed.

## Step 3: Fix list
For each problem: URL, issue, fix (change sitemap entry, fix canonical, add redirect), who usually owns it. Then a clean sitemap URL list.

## Output
Problems table, fix list, clean list. Note: "Resubmit the sitemap in Search Console and Bing Webmaster Tools after a person approves and applies the fixes."
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `sitemap-and-canonical-check`, ZIP the folder, and upload it under Plugins > Add > Upload plugin (if your sidebar still says Customize, it's Customize > Skills > + > Create skill > Upload a skill) ([Anthropic](https://support.claude.com/en/articles/12512180)). Custom skills need code execution turned on. The free plan can upload them too, and menu names move.
- **Claude Code:** save it to `.claude/skills/sitemap-and-canonical-check/SKILL.md` in a project, or `~/.claude/skills/sitemap-and-canonical-check/SKILL.md` for every project. Then type `/sitemap-and-canonical-check` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.
- **First message:** Attach a crawl export with URL, status, canonical and indexability, then write: "Check this sitemap against the crawl. Preferred form: https, no www, trailing slash."

## What you should see

The sample below uses a made-up domain, and the skill was run on it on December 20, 2026, following its text exactly. Your assistant's wording will differ, and the skill hasn't yet been rerun in every app.

```
https://example.com/ 200 canonical self index
https://example.com/pricing 301 to /pricing/
http://example.com/about/ 301 to https
https://example.com/blog/ 200 self index
https://www.example.com/contact/ 200 canonical https://example.com/contact/
https://example.com/thank-you/ 200 noindex
https://example.com/old-guide/ 404
```

And the output:

```
| URL in sitemap | Issue | Fix |
|---|---|---|
| https://example.com/pricing | Redirects (no trailing slash) | List https://example.com/pricing/ instead |
| http://example.com/about/ | Redirects (http) | List https://example.com/about/ instead |
| https://www.example.com/contact/ | www form; canonical points to non-www | List https://example.com/contact/ instead; check www redirects to non-www |
| https://example.com/thank-you/ | Noindexed page in sitemap | Remove from sitemap (thank-you pages usually stay noindexed) |
| https://example.com/old-guide/ | 404 | Remove from sitemap; redirect if a replacement exists (see the redirect map skill) |
| https://example.com/ | OK | none |
| https://example.com/blog/ | OK | none |

Clean sitemap list
https://example.com/
https://example.com/pricing/
https://example.com/about/
https://example.com/blog/
https://example.com/contact/

Also check: www.example.com/contact/ returns 200 instead of redirecting. If www pages load without redirecting to non-www, set a site-wide redirect at the host (a person approves it).

Resubmit the sitemap in Search Console and Bing Webmaster Tools after a person approves and applies the fixes.
```

The sample is small on purpose. Five of the seven URLs had a problem, and three of those only needed the right address, so the clean list has five entries: those three plus the two that were fine. **lowob** hasn't crawled lowob.com for this piece, so it isn't quoting a real count of bad sitemap URLs.

## Make it yours

1. Use a crawler's sitemap report (Screaming Frog can crawl a sitemap in list mode) and paste the columns shown above.
2. Add your CMS. Many generate sitemaps automatically, so the fix is a setting, not a file edit.
3. Run it monthly and after any migration or URL change.
4. Edit the `description`: add the trigger words your team types, so the skill loads when it should.

## When it goes wrong

- **It guesses the preferred URL form wrong.** State it: https or http, www or not, trailing slash or not. If you don't, the skill infers it from the majority of canonicals and says so.
- **It removes pages you want indexed.** The noindex might be the mistake, not the sitemap entry. Tell it which pages should be indexed.
- **The export is missing columns.** It needs status, canonical and robots meta for each URL. Ask your crawler for them.

## Key facts

| Fact | Detail |
| --- | --- |
| Sitemap limits | 50MB uncompressed or 50,000 URLs per file; Google ignores priority and changefreq, and uses lastmod only if it's consistently and verifiably accurate ([Google](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)) |
| Canonical signals | Redirects are a strong signal, rel=canonical a strong signal (not a command), sitemap inclusion a weak signal; use absolute URLs ([Google](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)) |
| robots.txt | Not a way to keep a page out of Google (use noindex); Google reads at most 500 KiB; the file sits at the top level of the site; path rules are case-sensitive ([Google](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt)) |
| Redirects | Use permanent (301 or 308) redirects, generally kept at least a year, pointing straight to the final URL ([Google](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)) |
| Finding pages | Google primarily finds pages through links from other pages; sitemaps help but aren't required ([Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)) |
| Crawlable links | Google follows `<a>` elements with an href ([Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)) |

## What should a sitemap contain?

A sitemap should contain only final, live, indexable URLs in your preferred form. Each should return a 200 status, carry no noindex, and name itself as its canonical. A sitemap isn't required, since Google mainly finds pages through links, but a clean one helps it find the pages you care about.

![A crawl export shows which sitemap URLs don't belong](https://lowob.com/assets/agents/technical-seo-audit-crawl-canonicals-sitemaps-1.svg)

A crawl export shows which sitemap URLs don't belong

Text version of this visual

1. Input: Crawl export + preferred form
2. Agent step: Flag sitemap problems
3. Agent step: Flag canonical and form mismatches
4. Agent step: Write fixes + clean list
5. Person approves: You apply and resubmit
6. Output: Clean sitemap

## What do Google's sitemap limits mean?

One file can hold up to 50MB uncompressed or 50,000 URLs, and a bigger site needs several files. Two details trip people up. Google ignores the priority and changefreq fields, so spending time on them is wasted. It uses lastmod only if the dates are consistently and verifiably accurate, so dates that aren't accurate defeat the purpose.

## How strong is a canonical tag?

A canonical tag is a strong hint, not an order. Google ranks the signals: a redirect is strong, rel=canonical is strong but not a command, and listing a URL in a sitemap is weak. So when your sitemap says one URL and your canonical says another, the canonical carries more weight, though Google may still choose either.

Use absolute URLs, and don't use robots.txt to manage duplicates.

## How do you read a crawl export?

You need four columns per URL: status code, canonical URL, robots meta (index or noindex) and whether it appears in internal links. Then you need your preferred form: https, www or not, slash or not. A crawler such as Screaming Frog produces the columns, and you paste them in. See the [SEO platforms and crawlers stack](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/) and [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/) for options, including [Firecrawl](https://lowob.com/synapse/tools/firecrawl/).

## What are the common mismatches?

Five flags cover most of the mismatches you'll see.

| Flag | What it means | Fix | Usual owner |
| --- | --- | --- | --- |
| In sitemap but not 200 | Redirect (3xx) or error (4xx, 5xx) | List the final URL, or remove it | Web owner |
| Noindexed in sitemap | The page asks not to be indexed | Remove from sitemap, or remove the noindex, whichever you meant | Web owner |
| Canonical points elsewhere | The sitemap lists a non-canonical version | List the canonical version | Web owner |
| Form mismatch | http vs https, www vs non-www, slash vs no slash | List the preferred form | Web owner or host |
| Duplicates | Two forms of one page both listed | Keep one | Web owner |

**lowob**'s sample showed every kind but duplicates, and the skill also noticed that the www version of a page returned 200 instead of redirecting.

## How do you fix redirects and noindex?

Swap redirecting URLs for their destinations in the sitemap, and keep the redirects themselves. Google advises permanent redirects (301 or 308) that point straight to the final URL and stay in place for generally at least a year. For a 404 with a replacement, add a redirect, and a redirect map skill can draft it for you.

A noindexed thank-you page doesn't belong in a sitemap. If the noindexed page is one you wanted found, that's a bigger problem than the sitemap entry. And robots.txt is the wrong tool for hiding a page, since it isn't a way to keep a page out of Google.

## How do you resubmit and monitor?

After a person approves and applies the fixes, resubmit the sitemap in [Google Search Console](https://lowob.com/synapse/tools/google-search-console/) and in Bing Webmaster Tools. Then rerun the check monthly and after any migration. If you also want links reviewed from the same export, **lowob**'s [internal links skill](https://lowob.com/research/agents/suggest-internal-links/) uses it too.

## Where does a person step in?

Every sitemap, canonical and redirect change goes through a person, who approves it, applies it and then resubmits. The skill never edits the live site.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/technical-seo-audit-crawl-canonicals-sitemaps-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model reads the export.
2. Instructions, used. Preferred URL form.
3. Skills, used. sitemap-and-canonical-check
4. Tools, not used
5. Memory, not used

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/technical-seo-audit-crawl-canonicals-sitemaps-4.svg)

The skill checks; a person changes the site

Text version of this visual

1. Runs alone: Read the export: Read only
2. Needs a person: Change sitemap, canonicals, redirects: Site owner
3. Needs a person: Resubmit the sitemap: Site owner
4. Never: Edit the live site: Not its job
5. Rule: Advice and lists only.

A chat plan covers the check: Claude is $20 a month or $17 on annual billing ($200). Crawlers charge per user or plan (per groundcontrol by **lowob**, checked December 20, 2026): Screaming Frog is £199 a user a year, Sitebulb is $18 a user a month, and Lumar lists pricing on request. Search Console is free. **lowob** lists Screaming Frog's free version at up to 500 URLs, so a small site may not need a paid license. For context on where this fits, see [what SEO is now](https://lowob.com/research/what-seo-is-now/).

Quillmoor is a made-up 12-person company (2 founders, 3 in sales, 2 in marketing, 2 in client delivery, an ops lead, a finance person and a support person, on a WordPress site). Its web owner runs a crawl and finds 40 sitemap URLs that redirect to new addresses. That sounds bad, but it's one of the milder problems, because each old address already sends people to the new one. The owner lists the 40 final addresses, leaves the redirects in place, and checks the setting that builds the sitemap so the old ones don't come back.

Before you work through your own list, read the noindex rows. A noindex on a page you want found keeps it out of search however tidy the sitemap is, so that's the one to fix the same day. Canonicals that point at the wrong page come next in importance, since Google treats a canonical as a strong signal and a sitemap entry as a weak one. The steps below still start with the sitemap because it's usually one setting, but if a page that brings in business has the wrong canonical, don't leave it for last.

## What lowob would do

1. Crawl your site and export URL, status, canonical and indexability.
2. State your preferred URL form, and run the skill.
3. Fix the sitemap first (it's usually a setting), then redirects, then canonicals.
4. Resubmit the sitemap, and put a monthly check in the calendar.

## Common questions

### How big can a sitemap be?

50MB uncompressed or 50,000 URLs per file. Bigger sites use several files.

### Does Google use priority and changefreq?

No, it ignores both. It uses lastmod only if the dates are consistently and verifiably accurate.

### Is rel=canonical a command?

No. It's a strong signal, and Google may choose another URL.

### Can robots.txt keep a page out of Google?

No. Use noindex. Google says robots.txt isn't a way to keep a page out of search.

In this series · **lowob** AGENTS · Module 3: SEO and AI search skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to analyze Search Console data with AI (copy this skill)](https://lowob.com/research/agents/analyze-search-console/) SEO and AI search skills
- [How to cluster Search Console queries into topics with AI](https://lowob.com/research/agents/cluster-queries-into-topics/) SEO and AI search skills
- [How to find content gaps against the results page with AI](https://lowob.com/research/agents/find-content-gaps-against-the-results-page/) SEO and AI search skills
- [How to run an on-page SEO audit with AI (12 checks)](https://lowob.com/research/agents/on-page-seo-audit/) SEO and AI search skills
- [How to write schema markup with AI (JSON-LD, tested)](https://lowob.com/research/agents/write-schema-markup/) SEO and AI search skills
- [How to write meta titles and descriptions in bulk with AI](https://lowob.com/research/agents/write-meta-titles-and-descriptions/) SEO and AI search skills
- [How to suggest internal links with AI (find orphans first)](https://lowob.com/research/agents/suggest-internal-links/) SEO and AI search skills
- [How to track AI answer citations (ChatGPT, Perplexity, AI Overviews)](https://lowob.com/research/agents/track-ai-answer-citations/) SEO and AI search skills
- [How to make your pages readable by AI agents (without the llms.txt hype)](https://lowob.com/research/agents/make-pages-readable-by-ai-agents/) SEO and AI search skills
- [How to refresh decaying pages with AI (diagnose first)](https://lowob.com/research/agents/refresh-decaying-pages/) SEO and AI search skills
- [How to watch competitors' content with AI (a weekly report)](https://lowob.com/research/agents/competitor-content-watch/) SEO and AI search skills

## Next move

Crawl your site this week, run the skill on the export and read the noindex rows first. If a page you want found is in there, fix that before you tidy up the rest of the sitemap.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-technical-seo-audit-crawl-canonicals-sit) Starts with a free one-hour consultation.

## Sources

- [Google: Build a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google: Consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google: robots.txt introduction](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt)
- [Google: Site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
- [Google: SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google: Crawlable links](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
- [Anthropic: add a custom skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob** tool data, read December 20, 2026

Checked December 20, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to check your sitemap and canonicals with AI (technical SEO). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/technical-seo-audit-crawl-canonicals-sitemaps/](https://lowob.com/research/agents/technical-seo-audit-crawl-canonicals-sitemaps/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added which sitemap problems matter most, and why.
- December 23, 2026: Added Screaming Frog's free crawl limit and confirmed that Claude's free plan can upload skills.
- December 20, 2026: First published.
