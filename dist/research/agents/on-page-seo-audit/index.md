# How to run an on-page SEO audit with AI (12 checks)

Source: https://lowob.com/research/agents/on-page-seo-audit/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Distribution

> Summary: Copy a skill that audits one page on 12 on-page items, gives each a pass or fix and writes the replacement title, description, H1 and opening.

**An on-page SEO audit checks one page's title, description, URL, headings, opening answer, coverage, links, images, canonical, structured data and freshness, and marks each as Pass or Fix. The skill below does that for twelve items, ranks the fixes and writes the replacement title, description, H1 and opening. A person applies them.**

**IN SHORT:** You paste in one page's elements and the query it's targeting, and you get back a twelve-row Pass or Fix table with new copy for the parts that fail. Some "rules" in SEO checklists come from Google and some are only rules of thumb, so this page keeps them apart.

## Want this? Copy this skill

If you want a quick audit of one page, this skill checks twelve on-page items, marks each one Pass or Fix (or says it can't check it), and writes new copy for the title, description, H1 and opening. Items 1 and 2 treat 60 and 155 characters as rules of thumb, because Google says it sets no limit and may rewrite.

```
---
name: audit-on-page-seo
description: "Audits a single web page's on-page SEO: title tag, meta description, H1 and heading structure, intro and answer-first section, keyword and topic coverage, internal and external links, image alt text, URL, canonical, structured data and freshness signals. Scores each item pass/fix and writes ready-to-use replacements. Use for page reviews, pre-publish checks and SEO quick wins."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/audit-on-page-seo/
---
# Audit a page's on-page SEO

## Step 1: Inputs
The page's target query, and the page itself: URL (if you can fetch it) or pasted elements: title, meta description, URL, H1, H2s and H3s, first 100 words, word count, internal links, image alt texts, canonical, any schema. Say what you couldn't see.

## Step 2: Check each item
Give each a **Pass** or **Fix** and one line of evidence.
1. **Title:** includes the main topic near the front, is descriptive and specific, and matches the page. About 60 characters is a safe rule of thumb: Google sets no limit, truncates to fit the device, and may rewrite a vague or boilerplate title.
2. **Meta description:** says what the reader gets, is unique, and is about 155 characters or less as a rule of thumb. Google may use page text instead if it judges that more accurate.
3. **URL:** short, readable, lowercase, hyphens.
4. **H1:** one, matches the title's promise.
5. **Headings:** H2s cover the main subtopics in a logical order; no skipped levels used for styling.
6. **Answer first:** the first 100 words answer the query directly.
7. **Coverage:** related subtopics a reader expects are there (note gaps; suggest the content gaps skill for depth).
8. **Internal links:** at least two links in from related pages and two out to related pages, with descriptive anchor text.
9. **Images:** alt text describes each meaningful image; decorative ones can be empty.
10. **Canonical:** present and pointing to itself, unless deliberately pointing elsewhere.
11. **Structured data:** a fitting type is present and valid (suggest the schema skill if not).
12. **Freshness:** a visible updated date if the topic changes over time.

## Step 3: Fixes
Rank fixes by impact: answer-first and title first, then coverage, then links, then the rest. For title, description, H1 and the opening, write the replacement text.

## Output
The checklist table, the ranked fixes with replacement copy, and what you couldn't check.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `audit-on-page-seo`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills are available on every Claude plan, including Free, once code execution is turned on, though a Team or Enterprise owner can switch them off ([Anthropic](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/audit-on-page-seo/SKILL.md` in a project, or `~/.claude/skills/audit-on-page-seo/SKILL.md` for every project. Then type `/audit-on-page-seo` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.
- **First message:** Paste the page's title, description, URL, headings and first 100 words, plus its internal links, image alt text, canonical, schema and updated date, then write: "Audit this page for the query [query]." Items 8 to 12 need that second group, so whatever you leave out comes back as "Can't check".

## What you should see

This result comes from running the skill on the sample page below on December 20, 2026, following its text exactly. It hasn't been tried again in every app, so expect your assistant to word things differently.

```
URL: https://example.com/blog/post-4471
Title: Our Kitchen Blog | Tips and Tricks for Every Cook
Meta description: (none)
H1: Cast Iron Care
H2s: A Brief History of Cast Iron / Why We Love It / Cleaning / Seasoning
First 100 words: "Cast iron has been around for centuries. Our grandmothers swore by it..."
Internal links in: 0 known. Out: 1 ("click here" to homepage)
Images: 3, alt text empty
Canonical: self
Schema: none
```

And the output:

```
| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | Title | Fix | Generic site title; no mention of cleaning or cast iron. |
| 2 | Meta description | Fix | Missing. |
| 3 | URL | Fix | /post-4471 says nothing about the topic. |
| 4 | H1 | Fix | "Cast Iron Care" is close but doesn't promise cleaning. |
| 5 | Headings | Fix | Cleaning is third of four H2s; history leads. |
| 6 | Answer first | Fix | First 100 words are history; no cleaning steps. |
| 7 | Coverage | Fix | Missing: rust removal, soap or no soap, stuck-on food. |
| 8 | Internal links | Fix | 0 in; 1 out with "click here". |
| 9 | Images | Fix | 3 images, no alt text. |
| 10 | Canonical | Pass | Self-referencing. |
| 11 | Structured data | Fix | None. BlogPosting fits; HowTo fits the cleaning steps. |
| 12 | Freshness | Can't check | No date given. |

Ranked fixes
1. Opening: replace the history intro with: "To clean a cast iron pan, rinse it with hot water while it's still warm, scrub off food with a brush or coarse salt, dry it completely on the stove, then wipe a thin layer of oil over the surface. A little mild soap is fine; soaking it is not."
2. Title: "How to Clean a Cast Iron Pan (Without Ruining It)" (49 characters).
3. H1: "How to Clean a Cast Iron Pan".
4. Meta description: "Clean cast iron in four steps: rinse warm, scrub, dry on the stove, oil lightly. Plus how to fix rust and stuck-on food." (120 characters)
5. Headings: lead with "How to clean cast iron, step by step", then "Can you use soap?", "Removing stuck-on food", "Fixing rust", "Seasoning after cleaning". Move history to a short closing section or cut it.
6. Internal links: link from any seasoning, cookware or recipe pages; replace "click here" with descriptive anchors.
7. Images: add alt text, for example "Scrubbing a cast iron skillet with coarse salt".
8. URL: change to /blog/how-to-clean-cast-iron/ with a 301 redirect from /post-4471. A person approves the redirect before it goes live.
9. Schema: add BlogPosting. HowTo can describe the steps, but it earns no Google rich result (see the schema skill).

Couldn't check: page speed, updated date, the actual body text beyond the first 100 words.
```

![A real before and after for this skill.](https://lowob.com/assets/agents/on-page-seo-audit-3.svg)

A vague page gets specific fixes

Text version of this visual

1. Before (Before audit): A cast iron care post titled "Our Kitchen Blog | Tips and Tricks for Every Cook", with history first and no description.
2. After (After audit): 1 Pass, 10 Fix and 1 Can't check, with new copy for the title, description, H1 and opening.
3. Change: Replaced a vague title
4. Change: Added an answer-first opening

Two things to notice. Item 12 came back "Can't check" because no date was given, and the skill said so instead of guessing. And the redirect in fix 8 says a person approves it before it goes live.

## Make it yours

1. Add your CMS's limits, such as the length where it cuts off a title.
2. Add your house rules: "every post ends with two related links", "updated date on all guides".
3. Run it in Claude Code over a folder of Markdown posts to audit a whole blog, one report per file.
4. Edit the `description`: add the trigger words your team types, so the skill loads when it should.

## When it goes wrong

- **It recommends keyword stuffing.** Add: "Use the topic naturally once in title, H1 and opening. No repetition targets."
- **Character counts are off.** Models estimate them, so check the final counts in a counter or a spreadsheet.
- **It fixes things you didn't show it.** Tell it to write "can't check" for anything you didn't paste.

## Key facts

| Fact | Detail |
| --- | --- |
| Title length | Google says there is no limit on title length; it truncates to fit the device and may rewrite a title it judges poor ([Google](https://developers.google.com/search/docs/appearance/title-link)) |
| Description | Google uses the meta description only when it judges it more accurate than page text; no length limit; truncated to the device width ([Google](https://developers.google.com/search/docs/appearance/snippet)) |
| Links | Google follows `<a>` elements with an href; "Click here" and "Read more" are discouraged; every page you care about should be linked from at least one other page ([Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)) |
| Alt text and headings | Alt text should be short and descriptive; headings help users ([Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)) |
| Canonical | Redirects are a strong signal, rel=canonical a strong signal (not a command), sitemap inclusion a weak signal ([Google](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)) |
| Structured data | Google recommends JSON-LD, and markup must describe visible content ([Google](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)) |
| FAQ rich result | No longer appears in Google Search from May 7, 2026 ([Google](https://developers.google.com/search/docs/appearance/structured-data/faqpage)) |

## What is an on-page audit?

An on-page audit looks at what's on one page, as opposed to links from other sites or how the server behaves. You run it as a checklist against a single URL and a single target query, and you come out with a list of fixes.

It's worth running on the pages that matter and not your whole site. The skill works from what you paste in, or from the URL if your assistant can open it, and it never changes the page.

## What are the 12 checks?

Each check gets a Pass or Fix and one line of evidence, and anything you didn't paste in comes back as "Can't check".

| # | Item | Pass looks like |
| --- | --- | --- |
| 1 | Title | Main topic near the front, specific, matches the page |
| 2 | Meta description | Says what the reader gets, unique |
| 3 | URL | Short, readable, lowercase, hyphens |
| 4 | H1 | One, matching the title's promise |
| 5 | Headings | H2s cover the main subtopics in a logical order |
| 6 | Answer first | The first 100 words answer the query |
| 7 | Coverage | Related subtopics a reader expects are there |
| 8 | Internal links | Two in, two out, descriptive anchor text |
| 9 | Images | Meaningful images have alt text |
| 10 | Canonical | Present, pointing to itself |
| 11 | Structured data | A fitting, valid type is present |
| 12 | Freshness | A visible updated date, if the topic changes |

![Twelve checks, ranked fixes and ready-to-paste copy](https://lowob.com/assets/agents/on-page-seo-audit-1.svg)

Twelve checks, ranked fixes and ready-to-paste copy

Text version of this visual

1. Input: Page elements + target query
2. Agent step: Check 12 items: Pass or Fix
3. Agent step: Rank the fixes
4. Agent step: Write replacement copy
5. Person approves: You apply the fixes
6. Output: Audit table + new copy

In **lowob**'s sample, eleven items needed a fix or couldn't be checked, and only the canonical passed. That page was deliberately bad.

## Which rules are Google's, and which are rules of thumb?

Most of the famous numbers aren't Google's. The title and description figures are rules of thumb, and the table below puts what Google says and what **lowob** uses in separate columns.

| Item | What Google says | Rule of thumb **lowob** uses |
| --- | --- | --- |
| Title length | No limit; truncated to fit the device | About 60 characters |
| Description length | No limit; truncated to device width | About 155 characters |
| Internal links | Link every page you care about from at least one other page, and avoid "Click here" as link text | Two links in, two out |
| Answer first | Not a stated rule | First 100 words answer the query (**lowob**'s rule) |
| Freshness | Not covered in the sources **lowob** read | A visible updated date (**lowob**'s rule) |

## How do you write the replacement title and description?

Lead with the topic, be specific, and only promise what the page delivers. In the sample, "Our Kitchen Blog | Tips and Tricks for Every Cook" became "How to Clean a Cast Iron Pan (Without Ruining It)", which is 49 characters, and the description became 120 characters that name the four steps.

Counts matter less than they look, since Google may rewrite a title it judges vague or boilerplate, and it may use page text in place of your description when that's more accurate. Write each one for the page in front of you. If you're doing a batch, see [writing meta titles and descriptions in bulk](https://lowob.com/research/agents/write-meta-titles-and-descriptions/).

## How do you check internal links and canonical?

Count the links going in and out, and read the anchor text. Google asks for descriptive link text, and "click here" in the sample failed that. Then check that the canonical points to the page itself, unless you chose otherwise. It's a strong signal but it isn't a command, so Google may still pick another URL.

## Where does structured data fit?

It's item 11, and **lowob** treats it as optional. Google recommends JSON-LD, and the markup has to describe what a visitor can see. The old FAQ rich result ended on May 7, 2026, so don't add FAQ markup in the hope of one. **lowob**'s [schema markup skill](https://lowob.com/research/agents/write-schema-markup/) goes deeper.

## How do you rank the fixes?

Answer-first and the title go first, then coverage, then links, then the rest. That's **lowob**'s order, which puts the changes a reader sees ahead of the ones only a crawler sees.

## Where does a person step in?

A person applies the fixes to the site, including any redirect, and the skill only reads and drafts.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/on-page-seo-audit-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model audits.
2. Instructions, used. The target query.
3. Skills, used. audit-on-page-seo
4. Tools, not used
5. Memory, not used

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/on-page-seo-audit-4.svg)

The skill audits; a person edits the site

Text version of this visual

1. Runs alone: Check the items: Read only
2. Needs a person: Edit the page: Site owner
3. Never: Edit the live site: Not its job
4. Rule: Advice only.

Claude's free plan can run this within its usage limits. If you want a paid plan, Claude is $20 a month or $17 on annual billing ($200) and ChatGPT Go is $8 a month (per groundcontrol by **lowob**, checked December 20, 2026). Audit tools are optional. Rank Math is $8.99 a month billed yearly, Yoast SEO is $9.90 a month billed yearly, and Screaming Frog is £199 a user a year. **lowob** lists [SEOptimer](https://lowob.com/synapse/tools/seoptimer/) and [Seobility](https://lowob.com/synapse/tools/seobility/) too, at $29 a month and EUR 59.90 a month plus VAT to start. See the [SEO platforms and crawlers stack](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/) and [what SEO is now](https://lowob.com/research/what-seo-is-now/).

At Quillmoor, a made-up 12-person company, the marketing lead runs this on its five most important pages each quarter.

## What lowob would do

1. Pick your most important page and its target query.
2. Paste its title, description, URL, headings, first 100 words, links, alt text, canonical, schema and updated date into the skill.
3. Apply the top two fixes yourself, answer-first and the title.
4. Check the final character counts, and set a quarterly reminder to audit the next page.

## Common questions

### Is there a title length limit?

No, Google says there's no limit. It truncates titles to fit the device, so **lowob** keeps to about 60 characters as a rule of thumb.

### Does the meta description affect ranking?

Google's page covers how descriptions are used for snippets and doesn't say they affect ranking. It uses yours only when it judges it more accurate than the page text.

### Does Google rewrite titles?

Yes, when it judges a title poor, such as vague or boilerplate. Write one specific to the page.

### Should link text say "click here"?

No. Google discourages "Click here" and "Read more", and asks for link text that describes the target.

In this series · **lowob** AGENTS · Module 3: SEO and AI search skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to analyze Search Console data with AI (copy this skill)](https://lowob.com/research/agents/analyze-search-console/) SEO and AI search skills
- [How to cluster Search Console queries into topics with AI](https://lowob.com/research/agents/cluster-queries-into-topics/) SEO and AI search skills
- [How to find content gaps against the results page with AI](https://lowob.com/research/agents/find-content-gaps-against-the-results-page/) SEO and AI search skills
- [How to check your sitemap and canonicals with AI (technical SEO)](https://lowob.com/research/agents/technical-seo-audit-crawl-canonicals-sitemaps/) SEO and AI search skills
- [How to write schema markup with AI (JSON-LD, tested)](https://lowob.com/research/agents/write-schema-markup/) SEO and AI search skills
- [How to write meta titles and descriptions in bulk with AI](https://lowob.com/research/agents/write-meta-titles-and-descriptions/) SEO and AI search skills
- [How to suggest internal links with AI (find orphans first)](https://lowob.com/research/agents/suggest-internal-links/) SEO and AI search skills
- [How to track AI answer citations (ChatGPT, Perplexity, AI Overviews)](https://lowob.com/research/agents/track-ai-answer-citations/) SEO and AI search skills
- [How to make your pages readable by AI agents (without the llms.txt hype)](https://lowob.com/research/agents/make-pages-readable-by-ai-agents/) SEO and AI search skills
- [How to refresh decaying pages with AI (diagnose first)](https://lowob.com/research/agents/refresh-decaying-pages/) SEO and AI search skills
- [How to watch competitors' content with AI (a weekly report)](https://lowob.com/research/agents/competitor-content-watch/) SEO and AI search skills

## Next move

Paste your most important page into the skill with the search it's meant to answer, and fix the opening and the title before you touch anything else. If it still reads vague to you after that, bring the page and the audit table to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-on-page-seo-audit) Starts with a free one-hour consultation.

## Sources

- [Google: Title links](https://developers.google.com/search/docs/appearance/title-link)
- [Google: Snippets and meta descriptions](https://developers.google.com/search/docs/appearance/snippet)
- [Google: Crawlable links](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
- [Google: SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google: Consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google: Structured data introduction](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Google: FAQ structured data](https://developers.google.com/search/docs/appearance/structured-data/faqpage)
- [Anthropic: add a custom skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob** tool data, read December 20, 2026

Checked December 20, 2026, with Anthropic's skills article rechecked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to run an on-page SEO audit with AI (12 checks). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/on-page-seo-audit/](https://lowob.com/research/agents/on-page-seo-audit/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Listed everything to paste in so all 12 checks can run, and added starting prices for SEOptimer and Seobility.
- December 23, 2026: Added the third result the audit can give, Can't check, removed an unsourced title limit, and updated the steps for adding the skill to Claude.
- December 20, 2026: First published.
