# How to make charts from a draft with AI (without inventing data)

Source: https://lowob.com/research/agents/make-charts-and-visuals-from-a-draft/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Growth

> Summary: Copy a skill that finds the numbers in your draft worth charting and writes a brief for each: title, exact data, source, alt text. Never invents data.

<section id="answer">

**To make charts from a draft, pick the few numbers that are compared, ranked or trended, write each chart's title as the point it makes, copy the exact data and source, and check that colors stay readable. The skill below finds those numbers and writes a brief for each chart, plus a CSV you can paste into a chart tool. It never changes, rounds or estimates a number.**

</section>

**IN SHORT:** Most numbers in an article belong in a sentence. A few, the ones you compare, rank or track over time, deserve a chart. A chat assistant can find them and write the brief, and a person builds the chart and checks it against the draft.

## Want this? Copy this skill

Want charts for your article without inventing data? This skill finds the numbers in your draft that deserve a chart, picks the simplest form, and writes a brief for each: a title that states the point, the exact data with its source, readable colors, alt text and a caption. It also gives a CSV you can paste into a chart tool.

```markdown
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

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `charts-from-a-draft`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill" ([Anthropic](https://support.claude.com/en/articles/12512180)). Custom skills need code execution turned on. Whether the free plan can upload one is not confirmed as of December 20, 2026, and menu names move.
- **Claude Code:** save it to `.claude/skills/charts-from-a-draft/SKILL.md` in a project, or `~/.claude/skills/charts-from-a-draft/SKILL.md` for every project. Then type `/charts-from-a-draft` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.
- **First message:** Paste your draft, then write: "Find the numbers that deserve a chart and write a brief for each."

## What you should see

The skill was run on one sentence from a draft, following its text exactly, on December 20, 2026. Tested by **lowob** on December 20, 2026. Your assistant's wording will differ, and it hasn't yet been rerun in every app. The numbers are Cloudflare's own, from its own blog post.

The input:

```text
Cloudflare says its own blog post took 16,180 tokens as HTML and 3,150 tokens as Markdown, an 80% reduction. (Source: Cloudflare blog, Feb 12, 2026.)
```

And the output:

```text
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

Visual: From two numbers in a sentence to a chart brief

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
- **Two numbers in the draft disagree.** It should stop and say so. If it picks one quietly, tell it to stop.
- **It proposes five charts.** Remind it of Step 2: at most three, and fewer if the draft has fewer comparisons.

## Key facts

| Fact | Detail |
|---|---|
| Graphic contrast | WCAG 2.2 criterion 1.4.11 (Level AA): graphical objects needed to understand content need 3:1 contrast; text inside a graphic must meet 1.4.3 ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)) |
| The sample's source | Cloudflare's Markdown for Agents returns Markdown when a client sends an Accept header with text/markdown; beta, no cost on Pro, Business and Enterprise ([Cloudflare](https://blog.cloudflare.com/markdown-for-agents/)) |
| The sample's numbers | Its own page fell from 16,180 tokens as HTML to 3,150 as Markdown, published February 12, 2026; a vendor's own figure for a beta product ([Cloudflare](https://blog.cloudflare.com/markdown-for-agents/)) |
| Skill format | A skill is a folder with a SKILL.md file ([Agent Skills spec](https://agentskills.io/specification)) |

## Which numbers deserve a chart?

Numbers that are compared, ranked, trended or split into parts. A single number belongs in a sentence, and a chart of one number is decoration. The skill lists every candidate with what it is, its value and where it sits in the draft, then keeps at most three, the ones that carry the main argument.

Derived figures usually stay in the sentence. In the sample, "80%" was computed from the other two numbers, so charting it would add nothing.

## Which chart type fits which comparison?

Use the simplest form that shows the comparison.

| You want to show | Use |
|---|---|
| A few items compared | Horizontal bars |
| Change over time | A line |
| Parts of a whole (five or fewer parts) | A stacked bar or a table, not a pie |
| Exact values matter | A table |

Visual: The skill briefs the chart; you check it against the draft

1. Input: Draft
2. Agent step: Find chartable numbers
3. Agent step: Pick the simplest form
4. Agent step: Write brief, CSV, alt text
5. Person approves: You check data and build
6. Output: Chart on the page

## How should a chart title read?

It should state the point, not name the topic. "Plan B costs half as much" tells the reader what to see, and "Pricing comparison" doesn't. In the sample the title was "The same page takes about a fifth of the tokens as Markdown". At **lowob**, the visual system works the same way: titles must state the point.

## How do you keep the data exact?

Copy the values and units from the draft, add the source and date, and never edit them. If a value is missing, the skill writes [MISSING] and stops for that chart. The source line in the sample reads: Cloudflare, "Markdown for Agents", Feb 12, 2026 (vendor's own page).

Say where a figure comes from, and say when it's the vendor's own. Cloudflare's numbers are for one page of its own, on a beta product, so a chart of them shows what's claimed, not what you'll get.

## How do you make charts readable?

Use one strong color for the thing the reader should look at and grey for the rest. Label the values on the chart so color isn't the only signal. WCAG 2.2 asks graphical objects needed to understand the content to have at least 3:1 contrast against the background ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)), and text inside a graphic must meet the text-contrast criterion, 1.4.3. **lowob**'s own build fails any text under 4.5:1.

## What goes in alt text and the caption?

Alt text is one or two sentences saying what the chart shows and the conclusion, for readers who can't see it. The sample's reads: two bars, HTML at 16,180 tokens and Markdown at 3,150 for the same page, Markdown about a fifth. The caption is one line: "One Cloudflare page, two formats."

## Which tools build the chart?

Briefs and CSVs come from the skill, and a chart tool builds the chart. Tools **lowob** lists: [Canva](https://lowob.com/synapse/tools/canva/) and [Gamma](https://lowob.com/synapse/tools/gamma/), and see the [image and design stack](https://lowob.com/synapse/stack/image-and-design/). Prices from groundcontrol by **lowob**, checked December 20, 2026:

| Tool | Price |
|---|---|
| Napkin AI | $12 a user a month |
| Canva | $18 a person a month on monthly billing |
| Gamma | $12 a month paid monthly ($9 paid annually) |
| Figma | $20 a user a month |

**lowob** hasn't read any of these tools' documentation, so **lowob** doesn't describe their features. For the numbers behind the charts, see [analytics and attribution](https://lowob.com/synapse/stack/analytics-and-attribution/) and [content with a job](https://lowob.com/research/content-with-a-job/).

## Where does a person step in?

A person checks every chart against the draft before it's published, builds it, and publishes it. The skill only briefs.

Visual: The five parts of this agent

1. Model, used. A chat model finds numbers and writes briefs.
2. Instructions, used. House color rules.
3. Skills, used. charts-from-a-draft
4. Tools, used. A chart tool builds the chart (manual).
5. Memory, not used
Visual: The skill briefs; a person builds and checks

1. Runs alone: Find chartable numbers: Read only
2. Runs alone: Write the brief and CSV: Exact data
3. Needs a person: Build and publish the chart: Editor
4. Never: Change or round a number: Changes the story
5. Rule: Exact numbers, always.
A chat plan covers the briefing: Claude is $20 a month or $17 on annual billing ($200), ChatGPT is $8 a month. Chart tools add their own price, as in the table.

Quillmoor is a made-up 12-person company (2 founders, 3 in sales, 2 in marketing, 2 in client delivery, an ops lead, a finance person and a support person, on Google Workspace, Slack, HubSpot and a WordPress site). Its marketing lead adds one chart to each research article, built from numbers already in the text.

## What we'd do

1. Take your next draft and run the skill on it.
2. Keep the one or two charts it proposes, and check every number against the draft.
3. Build each in your chart tool with the brief's title, colors, alt text and caption.
4. Check contrast on the finished chart before publishing.

## Common questions

### Should I use a pie chart?

Only for a few parts of a whole. A table or a stacked bar is often clearer.

### What contrast do charts need?

WCAG 2.2 asks 3:1 for graphical objects needed to understand the content.

### Can AI make the chart for me?

It writes the brief and the CSV. A chart tool builds the chart, and a person checks it.

### Is the data safe to paste into a tool?

Check each tool's data policy first. The skill uses only data from your draft.

## Sources

- [W3C: Understanding Non-text Contrast (WCAG 2.2)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- [Cloudflare: Markdown for Agents](https://blog.cloudflare.com/markdown-for-agents/)
- [Agent Skills specification](https://agentskills.io/specification)
- [Anthropic: add a custom skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob** tool data, read December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best AI Image and Design Tools for 2027](https://lowob.com/synapse/stack/image-and-design/)
- [Canva Review (2027)](https://lowob.com/synapse/tools/canva/)
- [Gamma Review (2027)](https://lowob.com/synapse/tools/gamma/)
- [The Best Analytics and Attribution Tools for 2027](https://lowob.com/synapse/stack/analytics-and-attribution/)
- [Content With a Job](https://lowob.com/research/content-with-a-job/)
