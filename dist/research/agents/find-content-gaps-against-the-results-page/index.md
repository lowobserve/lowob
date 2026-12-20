# How to find content gaps against the results page with AI

Source: https://lowob.com/research/agents/find-content-gaps-against-the-results-page/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Distribution

> Summary: Copy a skill that compares your headings with the top results and sorts what's missing: table stakes, differentiators, your edge and open gaps.

<section id="answer">

**To find content gaps, list the subtopics in the top-ranking pages, mark which ones your page covers, and sort what's missing into table stakes, differentiators and open gaps nobody covers. The skill below builds that coverage grid from your headings and the results' headings, then ranks up to seven changes. You paste the headings in, and a person writes the new sections.**

</section>

**IN SHORT:** A content gap is a subtopic readers expect that your page doesn't cover. Compare your outline with the top results, and the missing pieces show up as a grid. Anything most results cover is something you probably need, and anything none of them cover is your chance to say something new.

## Want this? Copy this skill

Want to see what top-ranking pages cover that yours doesn't? This skill builds a coverage grid from your headings and the top results' headings, sorts gaps into table stakes, differentiators, your edge and open gaps, and ranks up to seven changes.

```markdown
---
name: find-content-gaps-serp
description: "Finds content gaps by comparing your page's outline with the top-ranking results for a query: subtopics most results cover that you don't, questions they answer, formats they use (tables, steps, tools), and gaps none of them cover. Works from pasted headings or, with a web tool, fetched pages. Use for SEO content updates, competitor content analysis and planning a better article."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/find-content-gaps-serp/
---
# Find content gaps against the results page

## Step 1: Inputs
- The target query.
- Your page's headings (H1 to H3), or its URL if you can fetch pages.
- The top results' headings, from 3 to 10 pages (pasted, or fetched with a web tool if one is connected). Note where they came from and the date.

## Step 2: Build a coverage grid
List every subtopic that appears in any result. For each, mark which pages cover it (yours and each result). Merge subtopics that are the same idea with different wording.

## Step 3: Classify
- **Table stakes:** covered by most results (more than half), missing from yours. Add these.
- **Differentiators:** covered by one or two results, missing from yours. Add if they fit your reader.
- **Your edge:** you cover it and they don't. Keep and make it prominent.
- **Open gap:** nobody covers it but the reader would want it. This is your angle.
- **Format gaps:** tables, steps, calculators, examples, visuals the results use that you don't.

## Step 4: Recommend
Up to seven changes, ranked by importance. Each says what to add, where in your outline, and roughly how long. Do not copy competitor wording.

## Output
The grid, the classified lists, and the ranked changes. Remind the user that results pages change, so date the analysis.
```

One reminder before you use it: read each result page yourself before you borrow a structure. Google's self-test for helpful content asks whether a page offers original information, reporting, research or analysis ([Google](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)), and a copied outline offers none of those.

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `find-content-gaps-serp`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill" ([Anthropic](https://support.claude.com/en/articles/12512180)). Custom skills need code execution turned on. Whether the free plan can upload one is not confirmed as of December 20, 2026, and menu names move.
- **Claude Code:** save it to `.claude/skills/find-content-gaps-serp/SKILL.md` in a project, or `~/.claude/skills/find-content-gaps-serp/SKILL.md` for every project. Then type `/find-content-gaps-serp` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.
- **First message:** Paste your page's headings and the headings of the top 3 to 5 results, then write: "Find content gaps for the query [query]."

## What you should see

The skill was run on the sample below, following its text exactly, on December 20, 2026. Tested by **lowob** on December 20, 2026. Your assistant's wording will differ, and it hasn't yet been rerun in every app.

```text
Our page: H1 Composting at Home / H2 What is composting / H2 Benefits of composting
Result 1: What you can compost / What not to compost / Step-by-step setup / Troubleshooting smells
Result 2: Choosing a bin / Greens and browns ratio / Step-by-step setup / What not to compost
Result 3: Benefits / What you can compost / Greens and browns / How long it takes
```

And the output:

```text
Coverage grid (Y = covers it)
| Subtopic | Ours | R1 | R2 | R3 |
|---|---|---|---|---|
| What composting is | Y | | | |
| Benefits | Y | | | Y |
| What you can compost | | Y | | Y |
| What not to compost | | Y | Y | |
| Greens and browns ratio | | | Y | Y |
| Step-by-step setup | | Y | Y | |
| Choosing a bin | | | Y | |
| Troubleshooting smells | | Y | | |
| How long it takes | | | | Y |

Table stakes (2 of 3 results, missing from ours): what you can compost; what not to compost; greens and browns; step-by-step setup.
Differentiators: choosing a bin (R2); troubleshooting smells (R1); how long it takes (R3).
Your edge: a definition section (only you), though it's thin on its own.
Open gap: none of the results cover composting with no yard (apartments, balconies) or what to do with finished compost.
Format gaps: results use step lists; none use a yes/no table for what goes in, which readers would scan.

Ranked changes
1. Add "Step-by-step setup" as the main section, right after the intro (400 to 500 words, numbered).
2. Add "What can and can't go in" as one yes/no table (combines two table-stakes topics).
3. Add "Greens and browns" with a simple ratio explanation (150 words).
4. Add "Troubleshooting" covering smells, pests and slow piles (200 words).
5. Add "No yard? Composting in an apartment" as your angle (250 words).
6. Add "How long it takes" and "Using finished compost" near the end (150 words each).
7. Shorten "Benefits" to a short paragraph in the intro.

Dated: analysis from the headings supplied on December 20, 2026. Results pages change; re-check before a rewrite.
```

Visual: From headings to a ranked gap list

1. Before (Page headings): My page has 3 headings.
2. After (Gap analysis): A grid shows 4 table-stakes gaps and 1 open gap, with 7 ranked changes.
3. Change: Found table stakes
4. Change: Found an open gap
5. Change: Ranked the changes
Notice the open gap. The three results say nothing about composting without a yard, so that's the angle no one has taken. It only calls something an open gap when you gave it the competitors' headings, so it can't claim a gap from thin air.

## Make it yours

1. Connect a web tool (Firecrawl, Exa or the built-in web fetch) and the skill can pull headings itself. Keep the date line.
2. Add your reader: "Our readers are renters" changes which gaps matter.
3. Hand the ranked changes to a content-brief skill to make a rewrite brief.
4. Edit the `description`: add the trigger words your team types, so the skill loads when it should.

## When it goes wrong

- **It suggests copying a competitor's section wholesale.** Step 4 says not to copy wording. Ask for your own angle on each section.
- **It treats different wording as different topics.** Ask it to merge subtopics that mean the same thing before it classifies them.
- **The grid is built from guesses.** If you didn't paste the results' headings, it should say so. Tell it to stop and ask.

## Key facts

| Fact | Detail |
|---|---|
| Google's helpfulness self-test | Asks whether the content provides original information, reporting, research or analysis ([Google](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| Content that sends readers away | Google warns about content that leaves readers needing to search again to get better information ([Google](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| AI search | Normal SEO still applies; Google says there's no need to chunk content or rewrite it for LLMs ([Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)) |
| AI-written content | Google doesn't say it's penalized; many pages made without adding value may break its scaled-content spam policy ([Google](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)) |
| Scaled content abuse | Many pages made mainly to manipulate rankings; violations can lead to lower rank, removal or a manual action ([Google](https://developers.google.com/search/docs/essentials/spam-policies)) |
| How Google finds pages | Primarily through links from other pages; sitemaps help but aren't required ([Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)) |

## What is a content gap?

A content gap is a subtopic that readers of a query expect and your page leaves out. It's measured against the pages already ranking, not against a keyword list. If three of four results explain the ratio of greens to browns and yours doesn't, that's a gap.

It's a different idea from a competitor map built from lost deals, which [lowob has written about separately](https://lowob.com/research/a-competitor-map-built-from-lost-deals-not-logos/). This page is about one article's outline.

## How do you collect the top results' headings?

Search your target query, open the top 3 to 10 results, and copy each page's H1, H2 and H3 headings into your chat. Note where they came from and the date. If a web tool is connected, the skill can fetch them, but you should still skim the pages.

Headings are a quick proxy for what a page covers. Google's starter guide says headings help users ([Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)).

## How does the coverage grid work?

List every subtopic that appears in any result, then mark which pages cover it, yours included. Merge subtopics that are the same idea in different words. The grid in **lowob**'s sample has nine rows and four columns (**lowob**'s plus three results), and a glance shows which rows you're missing.

Visual: A coverage grid shows what's missing and what's yours alone

1. Input: Your headings + top results
2. Agent step: Build the coverage grid
3. Agent step: Classify the gaps
4. Agent step: Rank up to 7 changes
5. Person approves: You choose what to add
6. Output: Ranked change list

## What are table stakes and differentiators?

Every gap lands in one of five buckets, and each tells you what to do.

| Bucket | Meaning | What to do |
|---|---|---|
| Table stakes | Covered by more than half the results, missing from yours | Add it |
| Differentiators | Covered by one or two results, missing from yours | Add it if it fits your reader |
| Your edge | You cover it, they don't | Keep it, make it prominent |
| Open gap | Nobody covers it, but the reader would want it | This is your angle |
| Format gaps | Tables, steps, calculators, examples or visuals they use and you don't | Add the format |

In the sample, four topics were table stakes (what goes in, what stays out, greens and browns, setup steps), and the only thing the page already had was a thin definition.

## How do you find an open gap?

An open gap is something none of the results cover but the reader would want. You find it by reading the grid for empty rows and asking what a reader in a different situation would need next. **lowob**'s sample's answer was composting in an apartment, plus what to do with finished compost.

A gap counts only if you were given the competitors' headings. That rule keeps the skill from making one up.

## How do you avoid copying competitors?

Take the subtopic, not the wording. Write your own explanation and your own example, and add something the page can't get elsewhere: your data, your process, a worked case.

There's a practical reason too. Google says it doesn't penalize AI-written content as such, but many pages made without adding value may break its scaled-content spam policy ([Google](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)). A page stitched from competitors' outlines adds no value. **lowob**'s practice at **lowob** is to date every comparison and write its own text.

## How do you date the analysis?

Put the date on the grid and on your notes. Results pages change, so a grid from this month may be wrong next quarter. Its output ends with a dated line. Keep it. Redo the analysis whenever you refresh the page, using a [refresh workflow](https://lowob.com/research/agents/refresh-decaying-pages/).

## Where does a person step in?

A person decides which gaps to fill and writes the content. Nothing here edits your site.

Visual: The five parts of this agent

1. Model, used. A chat model compares headings.
2. Instructions, used. The target query.
3. Skills, used. find-content-gaps-serp
4. Tools, used. Optional: a web fetch tool, read only.
5. Memory, not used
Visual: The skill finds gaps; a person writes the content

1. Runs alone: Compare headings: Read only
2. Needs a person: Write the new sections: Editor
3. Never: Copy competitor wording: Originality and trust
4. Rule: Gaps are advice. A person writes.
You can run this for the price of a chat plan: Claude is $20 a month or $17 on annual billing ($200), ChatGPT is $8 a month (per groundcontrol by **lowob**, checked December 20, 2026). Paid content tools are optional: Semrush from $139 a month, Ahrefs $29 a month, Surfer $49 a month billed yearly, Frase $69 a month, Clearscope $129 a month. **lowob** hasn't tested them against this skill. See the [SEO platforms and crawlers stack](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/), [Semrush](https://lowob.com/synapse/tools/semrush/) and [Ahrefs](https://lowob.com/synapse/tools/ahrefs/) for the tools, and [what SEO is now](https://lowob.com/research/what-seo-is-now/) for context.

Quillmoor is a made-up 12-person company (2 founders, 3 in sales, 2 in marketing, 2 in client delivery, an ops lead, a finance person and a support person). Its marketing lead checks its pricing guide against the top five results and adds the two table-stakes sections it missed. To plan a new article instead of auditing one, use an [outline from search data](https://lowob.com/research/agents/outline-from-search-data/).

## What we'd do

1. Pick one page that matters and its target query.
2. Copy your headings and the top 3 to 5 results' headings, and note the date.
3. Run the skill and add the table-stakes sections first.
4. Write the open-gap section from your own experience, then rerun the analysis at the next refresh.

## Common questions

### Does Google want different content?

Its guidance asks for original information, reporting, research or analysis. A gap analysis shows you where to add that.

### Do I need to rewrite my content for AI search?

Google's AI-features guide says normal SEO still applies, with no need to chunk content or rewrite it for LLMs.

### Do I need a paid tool?

No. Paste the headings. Paid tools automate collection, and **lowob** hasn't tested them here.

### How often should I redo it?

Results pages change, so redo it when you refresh the page.

## Sources

- [Google: Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: AI features optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google: Using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [Google: Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [Google: SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Agent Skills specification](https://agentskills.io/specification)
- [Anthropic: add a custom skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob** tool data, read December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best SEO Tools for 2027](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/)
- [Semrush Review (2027)](https://lowob.com/synapse/tools/semrush/)
- [Ahrefs Review (2027)](https://lowob.com/synapse/tools/ahrefs/)
- [What SEO Is Now: How Search Ranking Works Today](https://lowob.com/research/what-seo-is-now/)
