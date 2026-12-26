# How to suggest internal links with AI (find orphans first)

Source: https://lowob.com/research/agents/suggest-internal-links/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Distribution

> Summary: Copy a skill that reads a crawl export, finds orphan pages and vague anchors, and suggests new internal links with anchor text. A person approves each one.

**To improve internal links, count the links each page receives, find pages with none, and add a few descriptive links from related pages, starting with your most important orphans. The skill below does the counting from a crawl export, flags vague anchors and links Google may not follow, and proposes new links with the source page, target page and anchor text. A person approves each one.**

**IN SHORT:** An internal link is a link from one page of your site to another. Pages nobody links to are called orphans, and they're hard for readers and search engines to find. A chat assistant can count the links and suggest fixes from a crawl export, and a person decides which to add.

## Want this? Copy this skill

If you want to know which pages nobody links to, give this skill a crawl export or a list of pages and their links. It counts inbound links, finds orphans and broken targets, flags vague anchors and proposes new links with source, target and anchor text, and it also checks for links that aren't crawlable.

```
---
name: check-internal-links
description: "Analyzes a site's internal links from a crawl export or a pasted page-to-link list: counts inbound links per page, finds orphan pages and broken internal targets, flags vague anchors like 'click here', and proposes new links with source page, target page and anchor text. Use for internal linking audits, site structure reviews and after publishing new content."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/check-internal-links/
---
# Check internal links

## Step 1: Build the map
Input is a list of pages and the internal links on each (from a crawler such as Screaming Frog, a CMS export, or pasted). Treat the list of source pages as the set of known pages unless the user gives a sitemap. Normalize URLs (trailing slashes, lowercase, no query strings) before counting.

## Step 2: Count and find problems
- **Inbound count** for every known page.
- **Orphans:** pages with zero inbound links (excluding the homepage).
- **Thin:** pages with only one inbound link.
- **Broken:** links to targets that aren't known pages. Suggest the likely intended page if it's an obvious typo.
- **Vague anchors:** "click here", "read more", "here", bare URLs.
- **Dead ends:** pages with no outbound internal links.
- **Not crawlable:** links that are not `<a>` elements with an href (buttons, scripts). Google may not follow them.

## Step 3: Suggest links
For each orphan and thin page, suggest one to three links from related pages: source page, target page, anchor text (descriptive, 2 to 6 words), and where in the source page it fits. Prefer links between pages on the same topic.

## Output
1. Inbound count table.
2. Problems by type.
3. Suggested links table.
4. Note: "Make changes after a person approves them. Fix broken links first."
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `check-internal-links`, ZIP the folder, and upload it under Plugins > Add > Upload plugin (if your sidebar still says Customize, it's Customize > Skills > + > Create skill > Upload a skill) ([Anthropic](https://support.claude.com/en/articles/12512180)). Custom skills need code execution turned on. The free plan can upload them too, and menu names move.
- **Claude Code:** save it to `.claude/skills/check-internal-links/SKILL.md` in a project, or `~/.claude/skills/check-internal-links/SKILL.md` for every project. Then type `/check-internal-links` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.
- **First message:** Attach a crawl export (each page, its links and their anchor text), then write: "Check the internal links and suggest new ones for orphan pages."

## What you should see

The skill was run on the invented sample below (a made-up plumbing site), following its text exactly, on December 20, 2026. Your assistant's wording will differ, and it hasn't yet been rerun in every app.

In the input, an arrow means "links to".

```
/ -> /services/, /blog/
/services/ -> /, /contact/
/blog/ -> /blog/fix-a-leaky-tap/, /blog/water-heater-guide/
/blog/fix-a-leaky-tap/ -> /services/
/blog/water-heater-guide/ -> /blog/
/blog/burst-pipe-what-to-do/ -> /contact/
/contact/ -> /
/about-us/ -> /servces/
```

And the output:

```
Inbound links
| Page | Inbound | From |
|---|---|---|
| / | 2 | /services/, /contact/ |
| /services/ | 2 | /, /blog/fix-a-leaky-tap/ |
| /blog/ | 2 | /, /blog/water-heater-guide/ |
| /contact/ | 2 | /services/, /blog/burst-pipe-what-to-do/ |
| /blog/fix-a-leaky-tap/ | 1 | /blog/ |
| /blog/water-heater-guide/ | 1 | /blog/ |
| /blog/burst-pipe-what-to-do/ | 0 | none |
| /about-us/ | 0 | none |

Problems
- Orphans: /blog/burst-pipe-what-to-do/, /about-us/.
- Thin (1 inbound): /blog/fix-a-leaky-tap/, /blog/water-heater-guide/.
- Broken: /about-us/ links to /servces/, likely meant /services/.
- Vague anchor: can't check. The input has no anchor text.
- Dead ends: none (every page links somewhere).

Suggested links
| Source | Target | Anchor text | Where |
|---|---|---|---|
| /blog/ | /blog/burst-pipe-what-to-do/ | what to do if a pipe bursts | in the post list |
| /services/ | /blog/burst-pipe-what-to-do/ | burst pipe first steps | near emergency repairs |
| / | /about-us/ | about our team | footer or intro |
| /blog/fix-a-leaky-tap/ | /blog/water-heater-guide/ | water heater guide | in related reading |
| /blog/water-heater-guide/ | /services/ | book a water heater repair | end of the post |
| /blog/fix-a-leaky-tap/ | /services/ | plumbing repair services | replace "click here" |

Fix first: change /servces/ to /services/ on /about-us/. Make changes after a person approves them.
```

Check the counts against the input. The home page gets links from `/services/` and `/contact/`, so it shows 2. There's a typo in `/about-us/`, where `/servces/` gets caught as a broken link, and the skill says to fix it first. **lowob** hasn't crawled lowob.com for this piece, so it doesn't quote real orphan counts for its own site.

Two things in that output show why a person checks it. The last suggestion puts a link from `/blog/fix-a-leaky-tap/` to `/services/` in place of a "click here", but the input already has that link and says nothing about its wording, so the agent filled in a detail it didn't have. It also never suggested a link to `/blog/fix-a-leaky-tap/`, even though that page has a single inbound link and the skill asks for suggestions for every thin page. When you run your own, include an anchor text column in the export, and check that each orphan and thin page shows up at least once as a target.

## Make it yours

1. Export "All Inlinks" from Screaming Frog and paste in the source, destination and anchor text columns, so the skill can check the wording of your links too.
2. Add your priority pages ("money pages") and tell the skill to suggest enough links for each one to reach at least three.
3. Run it after every content batch, so new posts don't stay orphans.
4. Edit the `description`: add the trigger words your team types, so the skill loads when it should.

## When it goes wrong

- **Counts are off because of trailing slashes.** Step 1 normalizes. If your site mixes `/page` and `/page/`, tell it which is canonical.
- **Suggested links are irrelevant.** Give it one line per page on what the page is about.
- **It counts pages that weren't in the crawl.** It treats the source pages as the known pages unless you give it a sitemap, so add one.

## Key facts

| Fact | Detail |
| --- | --- |
| Crawlable links | Google follows links that are `<a>` elements with an href ([Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)) |
| Link text | Should describe the target; "Click here" and "Read more" are discouraged ([Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)) |
| Every page linked | Every page you care about should be linked from at least one other page ([Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)) |
| Untrusted links | Use `nofollow`, `sponsored` or `ugc` for untrusted, paid and user-generated links ([Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)) |
| How pages are found | Google primarily finds pages through links from other pages; sitemaps help but aren't required ([Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)) |
| Canonical | rel=canonical is a strong signal, not a command; use absolute URLs ([Google](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)) |

## Why do internal links matter?

Internal links matter because they're how people and crawlers move around your site. Google says it primarily finds pages through links from other pages, so a page with no inbound links is easy to miss. A sitemap helps, but it isn't a substitute.

Links also tell readers where to go next. That's why the skill proposes links by topic, between related pages.

## How do you find orphan pages?

To find them, count the inbound links to every known page. A page with zero, other than the home page, is an orphan, and a page with one is "thin", hanging by a single thread. The skill lists both, along with dead ends (pages with no outbound internal links).

In **lowob**'s sample, two of eight pages were orphans, and two more had a single inbound link.

![Find the pages nobody links to, then link them with care](https://lowob.com/assets/agents/suggest-internal-links-1.svg)

Find the pages nobody links to, then link them with care

Text version of this visual

1. Input: Crawl export
2. Agent step: Count inbound links
3. Agent step: Find orphans and vague anchors
4. Agent step: Suggest links with anchor text
5. Person approves: You approve each link
6. Output: Links added

## What makes a good anchor text?

Anchor text is the clickable words of a link, and it should describe the page it points to. Google says that much and discourages "Click here" and "Read more", while the 2 to 6 words the skill aims for is **lowob**'s rule of thumb. If you compare "click here" with "plumbing repair services", it's the second one that tells a reader and a crawler what's on the other side.

## Which links can Google follow?

Google can follow links that are `<a>` elements with an href. It may not follow a button or a script-driven click, so the skill flags those under "Not crawlable". If a page's only inbound link is a script, **lowob** would treat it as an orphan.

Links to untrusted or paid pages are different: Google says to mark those with `nofollow`, `sponsored` or `ugc`.

## How do you choose the source pages?

Pick pages on the same topic that already get readers. For each orphan and thin page, the skill proposes one to three links, each with the source page, target page, anchor text and where in the source it fits. Go for a topic match over whatever's convenient. A burst-pipe guide should be linked from the services page and the blog index, not from a page about something else.

## How do you add links safely?

Fix broken links first, then add suggested links one batch at a time, each approved by a person. Log what you changed and when. **lowob**'s rule is to [supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/): keep a record of what a page said before. Link changes on live pages deserve the same habit.

## How do you know the links worked?

Recrawl and rerun the skill. Orphans should show at least one inbound link, and vague anchors should be gone. A crawl is also a good moment to check your sitemap, which **lowob**'s [technical audit skill](https://lowob.com/research/agents/technical-seo-audit-crawl-canonicals-sitemaps/) does from the same export.

## Where does a person step in?

A person reviews and approves each link change before it's added. The skill only suggests, and it never edits the site.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/suggest-internal-links-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model reads the export.
2. Instructions, used. Which pages matter most.
3. Skills, used. check-internal-links
4. Tools, not used
5. Memory, not used

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/suggest-internal-links-4.svg)

The skill suggests links; a person adds each one

Text version of this visual

1. Runs alone: Count and suggest: Read only
2. Needs a person: Add each link: Editor
3. Never: Edit pages: Not its job
4. Rule: Suggestions only.

You can start on Claude's free plan, and Pro is $20 a month or $17 on annual billing ($200). Crawlers and plugins add their own price (per groundcontrol by **lowob**, checked December 20, 2026): Screaming Frog is £199 a user a year, Sitebulb is $18 a user a month, Ahrefs is $29 a month, Rank Math is $8.99 a month billed yearly and Yoast SEO is $9.90 a month billed yearly. See the [SEO platforms and crawlers stack](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/), [Firecrawl](https://lowob.com/synapse/tools/firecrawl/) and [what SEO is now](https://lowob.com/research/what-seo-is-now/). **lowob** hasn't tested these tools against the skill.

If your site is small, you may not need to pay for a crawler at all. Screaming Frog's free version crawls up to 500 URLs ([**lowob**'s Ahrefs alternatives](https://lowob.com/synapse/compare/ahrefs-alternatives/)), and [groundcontrol](https://lowob.com/research/ground-control/tools/) lists a free tier for Sitebulb, Ahrefs, Rank Math and Yoast SEO too. Before you settle on one, check that the free version lets you export the links, because that's the file the skill needs.

Quillmoor is a made-up 12-person company (2 founders, 3 in sales, 2 in marketing, 2 in client delivery, an ops lead, a finance person and a support person, on a WordPress site). Its web owner adds links from three older guides to each new article.

## What we'd do

1. Export your crawler's inlinks report with the source, destination and anchor text columns.
2. Run the skill and fix broken links first.
3. For your five most important pages, make sure each has several descriptive inbound links.
4. Run it again after every content batch.

## Common questions

### What anchor text should I use?

Descriptive text that says what's on the other page. Google discourages "click here" and "read more", and **lowob**'s rule of thumb is 2 to 6 words.

### Should every page be linked?

Every page you care about should be linked from at least one other page, according to Google.

### Does a sitemap replace links?

No. Google primarily finds pages through links, and sitemaps help but aren't required.

### Which links can Google follow?

Links that are `<a>` elements with an href. Buttons and scripts may not be followed.

In this series · **lowob** AGENTS · Module 3: SEO and AI search skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to analyze Search Console data with AI (copy this skill)](https://lowob.com/research/agents/analyze-search-console/) SEO and AI search skills
- [How to cluster Search Console queries into topics with AI](https://lowob.com/research/agents/cluster-queries-into-topics/) SEO and AI search skills
- [How to find content gaps against the results page with AI](https://lowob.com/research/agents/find-content-gaps-against-the-results-page/) SEO and AI search skills
- [How to run an on-page SEO audit with AI (12 checks)](https://lowob.com/research/agents/on-page-seo-audit/) SEO and AI search skills
- [How to check your sitemap and canonicals with AI (technical SEO)](https://lowob.com/research/agents/technical-seo-audit-crawl-canonicals-sitemaps/) SEO and AI search skills
- [How to write schema markup with AI (JSON-LD, tested)](https://lowob.com/research/agents/write-schema-markup/) SEO and AI search skills
- [How to write meta titles and descriptions in bulk with AI](https://lowob.com/research/agents/write-meta-titles-and-descriptions/) SEO and AI search skills
- [How to track AI answer citations (ChatGPT, Perplexity, AI Overviews)](https://lowob.com/research/agents/track-ai-answer-citations/) SEO and AI search skills
- [How to make your pages readable by AI agents (without the llms.txt hype)](https://lowob.com/research/agents/make-pages-readable-by-ai-agents/) SEO and AI search skills
- [How to refresh decaying pages with AI (diagnose first)](https://lowob.com/research/agents/refresh-decaying-pages/) SEO and AI search skills
- [How to watch competitors' content with AI (a weekly report)](https://lowob.com/research/agents/competitor-content-watch/) SEO and AI search skills

## Next move

Crawl your site, count the internal links each page gets, and see whether any page you really care about is sitting at zero or one. A page like that is worth bringing to a call if you can't tell what should be linking to it.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-suggest-internal-links) Starts with a free one-hour consultation.

## Sources

- [Google: Crawlable links](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
- [Google: SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google: Consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Anthropic: add a custom skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob** tool data, read December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to suggest internal links with AI (find orphans first). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/suggest-internal-links/](https://lowob.com/research/agents/suggest-internal-links/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected which columns to export, so the skill can check anchor text, and added the free crawler options.
- December 23, 2026: Labeled the anchor text length as lowob's rule of thumb, pointed out two flaws in the sample output, and confirmed that Claude's free plan can upload skills.
- December 20, 2026: First published.
