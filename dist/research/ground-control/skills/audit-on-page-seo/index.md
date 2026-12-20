# Audit a page's on-page SEO

groundcontrol by **lowob** BETA · Skills library · SEO · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Checks one page against a short on-page SEO checklist (title, description, headings, answer-first intro, links, images, schema, URL) and gives a ranked fix list with rewrites.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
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
1. **Title:** includes the main topic near the front, under about 60 characters, matches the page.
2. **Meta description:** under about 155 characters, says what the reader gets, unique.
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

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Audit a page's on-page SEO

## Step 1: Inputs
The page's target query, and the page itself: URL (if you can fetch it) or pasted elements: title, meta description, URL, H1, H2s and H3s, first 100 words, word count, internal links, image alt texts, canonical, any schema. Say what you couldn't see.

## Step 2: Check each item
Give each a **Pass** or **Fix** and one line of evidence.
1. **Title:** includes the main topic near the front, under about 60 characters, matches the page.
2. **Meta description:** under about 155 characters, says what the reader gets, unique.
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

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `audit-on-page-seo`; Claude packages it for you to add. Or make a folder named `audit-on-page-seo`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/audit-on-page-seo/` (for you) or `.claude/skills/audit-on-page-seo/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/audit-on-page-seo` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Audit this page for the query "how to clean a cast iron pan".

URL: https://example.com/blog/post-4471
Title: Our Kitchen Blog | Tips and Tricks for Every Cook
Meta description: (none)
H1: Cast Iron Care
H2s: A Brief History of Cast Iron / Why We Love It / Cleaning / Seasoning
First 100 words: "Cast iron has been around for centuries. Our grandmothers swore by it, and today more home cooks than ever are discovering its charms. In this post we'll take a look at the history of this beloved cookware before diving into..."
Internal links in: 0 known. Internal links out: 1 ("click here" to homepage)
Images: 3, alt text empty on all
Canonical: https://example.com/blog/post-4471
Schema: none
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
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

**After (the skill's output)**

```text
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
9. Schema: add BlogPosting, and HowTo for the steps (see the schema skill).

Couldn't check: page speed, updated date, the actual body text beyond the first 100 words.
```

**What changed and why:** The cleaning method in fix 1 is general kitchen knowledge rather than anything taken from the page, so treat it as a draft for the site's own expert to confirm before publishing.

## Make it yours

- Add your CMS's limits (some cut titles at 55 characters).
- Add your house rules: 'every post ends with two related links', 'updated date on all guides'.
- Run it in Claude Code over a folder of Markdown posts to audit a whole blog, one report per file.

## When it goes wrong

| What you see | What to do |
|---|---|
| It recommends keyword stuffing. | Add: 'Use the topic naturally once in title, H1 and opening. No repetition targets.' |
| Character counts are off. | Check the final counts in a counter; models estimate. |
| It writes new facts into the opening. | Ask it to mark any new factual claim [check] for a subject expert. |

## Tools this skill uses

- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)
- **Screaming Frog SEO Spider**: listed in the groundcontrol tool directory; [vendor site](https://screamingfrog.co.uk)
- **Google Search Console**: [groundcontrol entry](https://lowob.com/synapse/tools/google-search-console/)
- **Ahrefs**: [groundcontrol entry](https://lowob.com/synapse/tools/ahrefs/)
- **SE Ranking**: [groundcontrol entry](https://lowob.com/synapse/tools/se-ranking/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Check internal links](/research/ground-control/skills/check-internal-links/): Reads a list of your pages and the links between them, then finds orphan pages, broken links and weak spots, and suggests specific links with anchor text.
- [Cluster Search Console queries](/research/ground-control/skills/cluster-search-console-queries/): Groups a Search Console query export into topic clusters, totals clicks and impressions for each, and says which page should own each cluster and what to do next.
- [Find content gaps against the results page](/research/ground-control/skills/find-content-gaps-serp/): Compares your page with the pages that rank above it and lists the subtopics, questions and formats you're missing, plus one angle nobody covers.

## Record

| Field | Value |
|---|---|
| id | lowob/audit-on-page-seo |
| job | seo |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
