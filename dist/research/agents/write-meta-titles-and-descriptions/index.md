# How to write meta titles and descriptions in bulk with AI

Source: https://lowob.com/research/agents/write-meta-titles-and-descriptions/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Distribution

> Summary: Copy a skill that writes titles and descriptions for many pages at once, with character counts and no duplicates. Google may rewrite weak titles.

<section id="answer">

**To write meta titles and descriptions in bulk, give each page one specific title and one description that match what the page offers, put the topic first, avoid duplicates and show a character count. The skill below does that for a whole table of pages at once. Google says it sets no length limit and may rewrite weak titles, so write for the page, not for a number.**

</section>

**IN SHORT:** A meta title is the clickable headline for a page in search results, and a meta description is the short summary under it. Writing them for 50 pages by hand is slow, and a chat assistant can draft them with counts in minutes. A person reviews the table and updates the pages.

## Want this? Copy this skill

Need titles and descriptions for 50 pages? This skill writes one title (about 60 characters or less) and one description (about 155 or less) per page, front-loads the topic, matches search intent, avoids duplicates and shows character counts. The 60 and 155 are rules of thumb, not Google's rules, and the skill says to make each title specific because Google may rewrite vague ones.

```markdown
---
name: write-meta-titles-descriptions
description: "Writes SEO title tags and meta descriptions in bulk: one title (about 60 characters or less) and one description (about 155 characters or less) per page, front-loading the topic, matching search intent, avoiding duplicates, with character counts. Use when pages have missing, duplicate, truncated or generic titles and descriptions, or for a new site launch."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/write-meta-titles-descriptions/
---
# Write meta titles and descriptions

## Step 1: Per page, note
URL, what the page is, the main query or topic, and anything distinctive (a number, a free tool, a location). If a page is thin on detail, ask or mark the output `[check]`.

## Step 2: Write
**Title**
- Main topic in the first few words.
- About 60 characters or less (search engines cut by pixel width, so shorter is safer).
- Brand at the end only if there's room: " | Brand".
- No ALL CAPS, no keyword lists.
- Google may rewrite titles that are vague, stuffed or boilerplate, so make each one specific to its page.

**Description**
- About 155 characters or less.
- Say what the reader gets and one reason to click (a number, a step count, a free tool).
- Match the page. No promises it doesn't keep.
- Active voice; a soft verb at the start or end is fine ("See", "Learn", "Compare").

## Step 3: Check
- Count characters for each, including spaces. Show the count.
- No two pages share a title or description.

## Output
Table: URL / title / count / description / count. Then any `[check]` notes.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `write-meta-titles-descriptions`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill" ([Anthropic](https://support.claude.com/en/articles/12512180)). Custom skills need code execution turned on. Whether the free plan can upload one is not confirmed as of December 20, 2026, and menu names move.
- **Claude Code:** save it to `.claude/skills/write-meta-titles-descriptions/SKILL.md` in a project, or `~/.claude/skills/write-meta-titles-descriptions/SKILL.md` for every project. Then type `/write-meta-titles-descriptions` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.
- **First message:** Paste a table of URLs with each page's topic and main query, then write: "Write titles and descriptions."

## What you should see

The skill was run on the invented sample below (a made-up garden supply shop), following its text exactly, on December 20, 2026. Tested by **lowob** on December 20, 2026. Your assistant's wording will differ, and it hasn't yet been rerun in every app.

```text
1. /raised-beds/ : product category page, cedar raised bed kits, 4 sizes
2. /guides/when-to-plant-tomatoes/ : guide, planting dates by region, free planting calendar download
3. /delivery/ : delivery info, free delivery over $75 within 30 miles
```

And the output:

```text
1. /raised-beds/
Title (57): Cedar Raised Bed Kits in 4 Sizes | Fernwood Garden Supply
Description (123): Shop cedar raised bed kits in four sizes, from compact patio beds to full garden plots. Easy to assemble and built to last.

2. /guides/when-to-plant-tomatoes/
Title (39): When to Plant Tomatoes: Dates by Region
Description (112): Find the best time to plant tomatoes where you live, with planting dates by region and a free planting calendar.

3. /delivery/
Title (44): Delivery Info: Free Over $75 Within 30 Miles
Description (120): Free delivery on orders over $75 within 30 miles. See delivery areas, timing and what to expect when your order arrives.

Notes
- [check] "Easy to assemble" and "built to last": confirm the product pages support both claims.
- Titles 2 and 3 leave the brand off to stay short. The full " | Fernwood Garden Supply" would push title 2 to 64 characters; a short " | Fernwood" keeps it at 50.
- No duplicates across the three pages.
```

Visual: A page brief becomes a counted title and description

1. Before (Page brief): A garden shop page with no title or description yet: /raised-beds/.
2. After (Written copy): Cedar Raised Bed Kits in 4 Sizes | Fernwood Garden Supply (57 characters), plus a 123-character description.
3. Change: Put the topic first
4. Change: Made the title specific
5. Change: Counted characters
**lowob** rechecked the counts itself with a script: 57, 39 and 44 for the titles, 123, 112 and 120 for the descriptions, all matching. Models do drift on long batches, so keep checking. Notice, too, that the skill marked two claims `[check]` instead of letting "built to last" through unverified.

## Make it yours

1. Paste a Screaming Frog export of URL, title, meta description and H1, and have it rewrite only the missing, duplicate or over-length ones.
2. Set your brand suffix rule once in the skill.
3. Add local rules for location pages: city name in the first 30 characters.
4. Edit the `description`: add the trigger words your team types, so the skill loads when it should.

## When it goes wrong

- **Counts drift on long batches.** Ask it to recount, or check in a spreadsheet with `=LEN()`.
- **Descriptions overpromise.** Point to Step 2: match the page. Add banned words such as "best" and "guaranteed".
- **Two pages get the same title.** Step 3 checks for it. If it slips through, sort your table by title and look.

## Key facts

| Fact | Detail |
|---|---|
| Title length | Google says there is no limit on title length; it truncates to fit the device and may rewrite a title it judges poor ([Google](https://developers.google.com/search/docs/appearance/title-link)) |
| Description use | Google uses the meta description only when it judges it more accurate than page text; no length limit; truncated to the device width ([Google](https://developers.google.com/search/docs/appearance/snippet)) |

## What do titles and descriptions do?

The title is the headline people click in results. The description is the summary underneath. Google's page on snippets describes how descriptions are used for the snippet, and it doesn't claim they affect ranking.

Think of both as a promise about the page. A specific one earns the click from the right reader, and a vague one gets rewritten or ignored.

## Is there a length limit?

Google says no. It sets no limit on title length, truncates a title to fit the device, and sets no limit on descriptions either, truncating them to the device width. The numbers you see everywhere are rules of thumb.

| Item | What Google says | Rule of thumb **lowob** uses |
|---|---|---|
| Title | No limit; truncated to fit the device; may rewrite a poor title | About 60 characters or less |
| Description | No limit; truncated to device width; used only when more accurate than page text | About 155 characters or less |

Shorter is safer, because search engines cut by pixel width and a long title may lose its ending.

## How do you write a title that matches intent?

Put the main topic in the first few words, and make the title specific to its page. "When to Plant Tomatoes: Dates by Region" tells you what you get. "Home | Services | Company" tells you nothing. Add the brand at the end only if there's room: the sample dropped it from two titles to stay short.

For descriptions, say what the reader gets and add one reason to click, such as a number or a free tool. Match the page, and keep promises the page keeps.

## How do you avoid duplicates?

Step 3 of the skill checks that no two pages share a title or description. Duplicates often come from templates: every product page gets the same pattern with a different name. Give each page something that's true only of it, such as the size count, a region or a free download.

Visual: Specific titles and descriptions, counted, then approved

1. Input: URL table with topics
2. Agent step: Write title and description
3. Agent step: Count characters, check duplicates
4. Person approves: You review and apply in the CMS
5. Output: Updated titles

## What happens when Google rewrites a title?

It may show a different title than the one you wrote. Google says it may rewrite a title it judges vague, half-empty or inaccurate. You can't stop it, but you can make a rewrite less likely by writing a title that describes the page. **lowob** hasn't measured how often it happens on its own pages, so no rate is quoted.

## How do you roll out in bulk?

Work from a table: URL, page type, main query, one distinctive detail. Ask for output as a table with counts. Then review it before anything is published.

Batches of 20 to 50 pages are easier to check than 500. Apply them in your CMS (the skill never touches it), and keep the old titles in a sheet so you can compare. If you're not sure which pages need work first, run an [on-page audit](https://lowob.com/research/agents/on-page-seo-audit/) or [analyze your Search Console export](https://lowob.com/research/agents/analyze-search-console/).

## How do you measure the change?

Wait a few weeks, then compare clicks and CTR for the changed pages in [Google Search Console](https://lowob.com/synapse/tools/google-search-console/) against the period before, using equal-length date ranges. [Bing Webmaster Tools](https://lowob.com/synapse/tools/bing-webmaster-tools/) is free as well. Expect noise. A change in clicks could be a title, a ranking shift or the season, so treat it as a lead.

## Where does a person step in?

A person reviews the table and updates the pages. The skill never edits the CMS, and it drafts only.

Visual: The five parts of this agent

1. Model, used. A chat model writes the text.
2. Instructions, used. URL table with topic and main query.
3. Skills, used. write-meta-titles-descriptions
4. Tools, not used
5. Memory, not used
Visual: The skill writes the text; a person publishes it

1. Runs alone: Write titles and descriptions: Drafts only
2. Needs a person: Apply in the CMS: Site owner
3. Never: Edit the CMS: Not its job
4. Rule: Drafts only.
A chat plan covers the run: Claude is $20 a month or $17 on annual billing ($200), ChatGPT is $8 a month. Plugins add their own price: Rank Math is $8.99 a month billed yearly, Yoast SEO is $9.90 a month billed yearly, and Search Console is free (per groundcontrol by **lowob**, checked December 20, 2026). **lowob** hasn't tested the plugins' bulk tools. See the [SEO platforms and crawlers stack](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/) and [what SEO is now](https://lowob.com/research/what-seo-is-now/). At **lowob**, each page gets one specific title, and duplicates are checked.

Quillmoor is a made-up 12-person company (2 founders, 3 in sales, 2 in marketing, 2 in client delivery, an ops lead, a finance person and a support person, on a WordPress site). Its marketing lead rewrites the titles of 40 older pages and checks results a month later.

## What we'd do

1. List 20 pages with their URL, topic and main query.
2. Run the skill, recount a few titles yourself, and fix anything over your limit.
3. Update the pages in your CMS, and save the old titles in a sheet.
4. Check clicks and CTR in Search Console a month later.

## Common questions

### Is there a title length limit?

Google says no, but titles are truncated to fit the device. About 60 characters is a safe rule of thumb.

### Does Google always use my description?

No. It uses it only when it judges it more accurate than the page text.

### Do descriptions affect ranking?

Google's page covers how descriptions become snippets, and it doesn't say they affect ranking.

### Why does my title change in results?

Google may rewrite titles it judges vague, half-empty or inaccurate.

## Sources

- [Google: Title links](https://developers.google.com/search/docs/appearance/title-link)
- [Google: Snippets and meta descriptions](https://developers.google.com/search/docs/appearance/snippet)
- [Anthropic: add a custom skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob** tool data, read December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best SEO Tools for 2027](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/)
- [Google Search Console Review (2027)](https://lowob.com/synapse/tools/google-search-console/)
- [Bing Webmaster Tools Review (2027)](https://lowob.com/synapse/tools/bing-webmaster-tools/)
- [What SEO Is Now: How Search Ranking Works Today](https://lowob.com/research/what-seo-is-now/)
