# How to make charts from a draft with AI (without inventing data)

Source: https://lowob.com/research/agents/make-charts-and-visuals-from-a-draft/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Copy a skill that finds the numbers in your draft worth charting and writes a brief for each: title, exact data, source, alt text. Never invents data.

**To make charts from a draft, pick the few numbers that are compared, ranked or trended, write each chart's title as the point it makes, copy the exact data and source, and check that colors stay readable. The skill below finds those numbers and writes a brief for each chart, plus a CSV you can paste into a chart tool. It never changes, rounds or estimates a number.**

**IN SHORT:** Most numbers in an article belong in a sentence, but a few of them, the ones you compare, rank or track over time, deserve a chart. A chat assistant can find those and write the brief, and then a person builds the chart and checks it against the draft.

## Want this? Copy this skill

If you want charts for your article without inventing data, this skill finds the numbers in your draft that deserve one, picks the simplest form, and writes a brief for each. The brief has a title that states the point, the exact data with its source, readable colors, alt text and a caption. You also get a CSV you can paste into a chart tool.

```
---
name: charts-from-a-draft
description: "Reads a draft article, finds the numbers that deserve a chart or table, and writes a brief for each: the chart type, a title that states the point, the exact data with its source, colors that stay readable, alt text, and a caption. Never invents or rounds data. Use when asked to add charts or visuals to an article, find chartable numbers in a draft, or prepare data for a chart tool."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
---
# Charts from a draft

## Step 1: Find chartable numbers
List every number in the draft that is compared, ranked, trended or split into parts. Skip a single number, which belongs in a sentence. Give each a line: what, value, where in the draft.

## Step 2: Pick at most 3
Choose the three that carry the main argument. For each, pick the simplest form:
- Compare a few items: horizontal bars.
- Change over time: a line.
- Parts of a whole (five or fewer parts): a stacked bar or a table, not a pie.
- Exact values matter: a table.

## Step 3: Write a chart brief for each
- Title: states the point ("Plan B costs half as much"), not the topic.
- Data: a table with the exact values and units, copied from the draft. If a value is missing, write [MISSING] and stop for that chart.
- Source line: the source and date, copied from the draft.
- Colors: one color for the thing the reader should look at, grey for the rest. Label the values on the chart so color is not the only signal. Graphics need at least 3:1 contrast against the background.
- Alt text: one or two sentences saying what the chart shows and the conclusion.
- Caption: one line.

## Step 4: Output
The briefs, then a CSV block for each chart the user can paste into a chart tool.

## Rules
Never change, round or estimate a number. If two numbers in the draft disagree, stop and say so.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `charts-from-a-draft`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills are available on every Claude plan, including Free, once code execution is turned on, though a Team or Enterprise owner can switch them off ([Anthropic](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/charts-from-a-draft/SKILL.md` in a project, or `~/.claude/skills/charts-from-a-draft/SKILL.md` for every project. Then type `/charts-from-a-draft` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.
- **First message:** Paste your draft, then write: "Find the numbers that deserve a chart and write a brief for each."

## What you should see

The skill was run on one sentence from a draft on December 20, 2026, following its text exactly. It hasn't been rerun in every app yet, and your assistant's wording will differ. The numbers are Cloudflare's own, from its own blog post.

The input:

```
Cloudflare says its own blog post took 16,180 tokens as HTML and 3,150 tokens as Markdown, an 80% reduction. (Source: Cloudflare blog, Feb 12, 2026.)
```

And the output:

```
Chartable numbers: one comparison (HTML vs Markdown tokens).
Not charted: "80%" (a derived figure; keep it in the sentence).

Chart 1: horizontal bars, two items
Title: "The same page takes about a fifth of the tokens as Markdown"
Data:
format,tokens
HTML,16180
Markdown,3150
Source line: Cloudflare, "Markdown for Agents", Feb 12, 2026 (vendor's own page).
Colors: Markdown bar in one strong color, HTML in grey; value labels on both bars so color isn't the only signal; graphics need at least 3:1 contrast.
Alt text: "Two bars: HTML at 16,180 tokens and Markdown at 3,150 tokens for the same page. Markdown is about a fifth."
Caption: "One Cloudflare page, two formats."
Check: 3,150 / 16,180 = 0.195, so "about a fifth" holds. No second chart: the draft has no other comparison.
```

![A real before and after for this skill.](https://lowob.com/assets/agents/make-charts-and-visuals-from-a-draft-3.svg)

From two numbers in a sentence to a chart brief

Text version of this visual

1. Before (Paragraph): A paragraph with two numbers inside a sentence.
2. After (Chart brief (real run)): One bar chart brief titled "The same page takes about a fifth of the tokens as Markdown", with exact data, source, alt text and a CSV.
3. Change: Found the one chartable comparison
4. Change: Stated the point in the title
5. Change: Kept the exact numbers

It found one chart, not three, and said so instead of padding. It also left "80%" in the sentence, since that figure is derived from the other two. Check its arithmetic yourself: 3,150 divided by 16,180 is 0.195, so "about a fifth" holds.

## Make it yours

1. Set your own palette and ask for hex codes with the 3:1 check.
2. Add "max 2 charts per 1,000 words" to your house rules.
3. Ask for Vega-Lite or a Python plotting script if you want code instead of a CSV.
4. Edit the `description`: add the chart tools your team uses, so the skill loads when it should.

## When it goes wrong

- **It rounds or "cleans" a number to make the chart look neater.** The rule is never to change, round or estimate a number. Add: "Show the draft's exact figure next to every value, and list any value you changed."
- **Two numbers in the draft disagree.** It should stop and say so, and if it picks one quietly, tell it to stop.
- **It proposes five charts.** Remind it of Step 2: at most three, and fewer if the draft has fewer comparisons.

## Key facts

| Fact | Detail |
| --- | --- |
| Graphic contrast | WCAG 2.2 criterion 1.4.11 (Level AA): graphical objects needed to understand content need 3:1 contrast; text inside a graphic must meet 1.4.3 ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)) |
| The sample's source | Cloudflare's Markdown for Agents returns Markdown when a client sends an Accept header with text/markdown. No cost on Pro, Business and Enterprise ([Cloudflare docs](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/)) |
| The sample's numbers | Its own page fell from 16,180 tokens as HTML to 3,150 as Markdown, published February 12, 2026. It's a vendor's own figure, and the product was in beta at the time ([Cloudflare](https://blog.cloudflare.com/markdown-for-agents/)) |
| Skill format | A skill is a folder with a SKILL.md file ([Agent Skills spec](https://agentskills.io/specification)) |

## Which numbers deserve a chart?

Numbers that are compared, ranked, trended or split into parts. A single number belongs in a sentence, and a chart of one number is decoration. The skill lists every candidate with what it is, its value and where it sits in the draft, and then keeps at most three, the ones that carry the main argument.

Derived figures usually stay in the sentence too. In the sample, "80%" was computed from the other two numbers, and charting it would add nothing.

## Which chart type fits which comparison?

Use the simplest form that shows the comparison.

| You want to show | Use |
| --- | --- |
| A few items compared | Horizontal bars |
| Change over time | A line |
| Parts of a whole (five or fewer parts) | A stacked bar or a table, not a pie |
| Exact values matter | A table |

![The skill briefs the chart; you check it against the draft](https://lowob.com/assets/agents/make-charts-and-visuals-from-a-draft-1.svg)

The skill briefs the chart; you check it against the draft

Text version of this visual

1. Input: Draft
2. Agent step: Find chartable numbers
3. Agent step: Pick the simplest form
4. Agent step: Write brief, CSV, alt text
5. Person approves: You check data and build
6. Output: Chart on the page

## How should a chart title read?

It should state the point of the chart rather than name the topic. "Plan B costs half as much" tells the reader what to see, and "Pricing comparison" doesn't. In the sample the title was "The same page takes about a fifth of the tokens as Markdown", and **lowob** holds its own charts to the same rule.

## How do you keep the data exact?

Copy the values and units from the draft, add the source and date, and never edit them. If a value is missing, the skill writes [MISSING] and stops for that chart. The source line in the sample reads: Cloudflare, "Markdown for Agents", Feb 12, 2026 (vendor's own page).

Say where a figure comes from, and say when it's the vendor's own. Cloudflare's numbers are for one page of its own, on a product that was in beta when it published them, so a chart of them shows you what's being claimed and can't tell you what you'll get.

## How do you make charts readable?

Use one strong color for the thing the reader should look at and grey for the rest. Label the values on the chart so color isn't the only signal. WCAG 2.2 asks graphical objects needed to understand the content to have at least 3:1 contrast against the background ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)), and text inside a graphic must meet the text-contrast criterion, 1.4.3. **lowob**'s own build fails any text under 4.5:1.

## What goes in alt text and the caption?

Alt text is one or two sentences saying what the chart shows and the conclusion, for readers who can't see it. The sample's reads: two bars, HTML at 16,180 tokens and Markdown at 3,150 for the same page, Markdown about a fifth. The caption is one line: "One Cloudflare page, two formats."

## Which tools build the chart?

The skill gives you the briefs and CSVs, and a chart tool builds the chart. **lowob** has pages on [Canva](https://lowob.com/synapse/tools/canva/) and [Gamma](https://lowob.com/synapse/tools/gamma/), and the rest are in the [image and design stack](https://lowob.com/synapse/stack/image-and-design/). These prices are from groundcontrol by **lowob**, checked December 20, 2026:

| Tool | Price |
| --- | --- |
| Napkin AI | Free plan, then $12 a user a month |
| Canva | Free plan, then $18 a person a month on monthly billing |
| Gamma | Free plan, then $12 a month paid monthly ($9 paid annually) |
| Figma | Free plan, then $20 a user a month |

For this page **lowob** checked prices and not how each tool draws charts, so build one chart on a free plan before you pay. For the numbers behind the charts, see [analytics and attribution](https://lowob.com/synapse/stack/analytics-and-attribution/) and [content with a job](https://lowob.com/research/content-with-a-job/).

## Where does a person step in?

A person builds each chart, checks it against the draft before it's published, and publishes it. The skill only writes the brief.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/make-charts-and-visuals-from-a-draft-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model finds numbers and writes briefs.
2. Instructions, used. House color rules.
3. Skills, used. charts-from-a-draft
4. Tools, used. A chart tool builds the chart (manual).
5. Memory, not used

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/make-charts-and-visuals-from-a-draft-4.svg)

The skill briefs; a person builds and checks

Text version of this visual

1. Runs alone: Find chartable numbers: Read only
2. Runs alone: Write the brief and CSV: Exact data
3. Needs a person: Build and publish the chart: Editor
4. Never: Change or round a number: Changes the story
5. Rule: Exact numbers, always.

Claude's free plan will run the skill within its usage limits. If you need more, Claude is $20 a month or $17 on annual billing ($200), and ChatGPT Go is $8 a month. Chart tools add their own price, as in the table.

Quillmoor is a made-up 12-person company (2 founders, 3 in sales, 2 in marketing, 2 in client delivery, an ops lead, a finance person and a support person, on Google Workspace, Slack, HubSpot and a WordPress site). Its marketing lead adds one chart to each research article, built from numbers already in the text.

## What lowob would do

1. Take your next draft and run the skill on it.
2. Keep the one or two charts it proposes, and check every number against the draft.
3. Build each in your chart tool with the brief's title, colors, alt text and caption.
4. Check contrast on the finished chart before publishing.

## Common questions

### Should I use a pie chart?

Usually not. For parts of a whole, **lowob**'s rule is a stacked bar or a table, which is often clearer.

### What contrast do charts need?

WCAG 2.2 asks 3:1 for graphical objects needed to understand the content.

### Can AI make the chart for me?

It writes the brief and the CSV, but a chart tool builds the chart and a person checks it.

### Is the data safe to paste into a tool?

Check each tool's data policy first. The skill uses only data from your draft.

In this series · **lowob** AGENTS · Module 2: Content skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to humanize AI drafts without changing the facts](https://lowob.com/research/agents/humanize-ai-drafts/) Content skills
- [How to make AI write in your brand voice (voice card + skill)](https://lowob.com/research/agents/write-in-your-brand-voice/) Content skills
- [How to research with AI and get citations you can check](https://lowob.com/research/agents/research-with-citations/) Content skills
- [How to write a content brief with AI (copy this skill)](https://lowob.com/research/agents/write-a-content-brief/) Content skills
- [How to outline an article from search data (copy this skill)](https://lowob.com/research/agents/outline-from-search-data/) Content skills
- [How to draft long-form content with AI, one section at a time](https://lowob.com/research/agents/draft-long-form-in-sections/) Content skills
- [How to tighten a draft with AI (and keep every fact)](https://lowob.com/research/agents/edit-and-tighten-a-draft/) Content skills
- [How to fact-check an AI draft against your sources](https://lowob.com/research/agents/fact-check-a-draft-against-sources/) Content skills
- [How to turn one article into five social posts with AI](https://lowob.com/research/agents/repurpose-one-article-into-five-posts/) Content skills
- [How to write a newsletter from your notes with AI](https://lowob.com/research/agents/write-the-newsletter/) Content skills
- [How to write video and podcast scripts from your articles with AI](https://lowob.com/research/agents/write-video-and-podcast-scripts/) Content skills

## Next move

Go through your next draft, find the comparison readers would otherwise have to work out in their heads, and have the skill write a chart brief for it. A draft with so many numbers that you can't tell which ones deserve the space is a good one to bring to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-make-charts-and-visuals-from-a-draft) Starts with a free one-hour consultation.

## Sources

- [W3C: Understanding Non-text Contrast (WCAG 2.2)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- [Cloudflare: Markdown for Agents](https://blog.cloudflare.com/markdown-for-agents/)
- [Agent Skills specification](https://agentskills.io/specification)
- [Anthropic: add a custom skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob** tool data, read December 20, 2026

Checked December 20, 2026, with Cloudflare's docs and Anthropic's skills article rechecked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to make charts from a draft with AI (without inventing data). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/make-charts-and-visuals-from-a-draft/](https://lowob.com/research/agents/make-charts-and-visuals-from-a-draft/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added the free plans for Napkin AI, Figma and Claude.
- December 23, 2026: Added the free plans for Canva and Gamma, corrected the advice on pie charts, updated the status of Cloudflare's Markdown for Agents and updated the steps for adding the skill to Claude.
- December 20, 2026: First published.
