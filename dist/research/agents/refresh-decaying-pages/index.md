# How to refresh decaying pages with AI (diagnose first)

Source: https://lowob.com/research/agents/refresh-decaying-pages/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Copy a skill that diagnoses a page losing traffic from two Search Console exports, names the pattern and writes a refresh plan. Checks update dates first.

**To refresh a page that is losing traffic, compare two periods in Search Console, name the pattern (lost position, fewer searches, lost clicks, new intent or two pages competing), check Google's update dates, and only then rewrite.** Most "traffic is down, rewrite it" hunches skip the step where you name what happened, and the fix depends on the pattern. Sometimes the right move is to merge two pages or leave one alone.

**IN SHORT:** Content decay means a page slowly gets fewer clicks, so before you touch it, find out whether it lost rank, lost searches or lost the click. The skill below works that out from two exports and writes a plan a person can approve.

## Key facts

| Fact | Detail |
| --- | --- |
| Google's traffic-drop steps | View the last 16 months, compare periods, split by search type, check position, find affected pages, check technical reports, then check ranking updates and Google Trends (page updated December 10, 2025) ([Google](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)) |
| CTR and position | Search Console defines CTR as clicks divided by impressions, and average position as the topmost result's average. The newest data is preliminary, and the report shows three months by default ([Google](https://support.google.com/webmasters/answer/7576553)) |
| Helpful content test | Google asks whether the page offers original information, reporting, research or analysis (page updated October 5, 2026) ([Google](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| AI-written content | Google doesn't say AI-written content is penalized; many pages made without adding value may break its scaled-content spam policy (page updated December 1, 2026) ([Google](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)) |
| Scaled content abuse | Many pages made mainly to manipulate rankings. Violations can lead to lower rank, removal or a manual action (page updated November 23, 2026) ([Google](https://developers.google.com/search/docs/essentials/spam-policies)) |
| AI features | Normal SEO still applies; no need to chunk content or rewrite for language models; structured data is not required (page updated December 2, 2026) ([Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)) |
| Google's update dates | As of December 23, 2026: November 2026 core update (from November 10, 13 days 20 hours), December 2026 core update (from November 24, 23 days 19 hours), December 2026 spam update (December 8, 1 day 4 hours), and a January 2027 core update entry dated December 16 with no duration yet ([Google's dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)) |

## Copy the skill and try it

### Want this? Copy this skill

If a page is losing traffic, copy this skill and give it a Search Console date comparison and the page's outline. It names the pattern, says how sure it is and writes a refresh plan.

```
---
name: refresh-a-decaying-page
description: "Diagnoses content decay for one page from a Search Console date comparison (clicks, impressions, position by query) plus the page outline and last updated date, then writes a refresh plan: what changed, likely causes (outdated facts, new intent, competitors, cannibalization), and specific edits. Use for traffic drops, content refreshes and 'why is this page declining' questions."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/refresh-a-decaying-page/
---
# Refresh a page that's losing traffic

## Step 1: Read the comparison
For each query: clicks, impressions and position, before and after. Compute the change for each. Sort by lost clicks.
Also check the dates against Google's ranking-updates dashboard and Google's own traffic-drop steps. If the drop starts inside a known update window, say so before blaming the page.

## Step 2: Diagnose
Name the pattern:
- **Position fell, impressions steady:** others now outrank you. Likely: outdated content, thinner coverage, a fresher competitor.
- **Impressions fell, position steady:** fewer people searching, or the results page changed (AI answers, more ads, new features). Check whether a query is seasonal.
- **Clicks fell, position and impressions steady:** your snippet lost appeal, or an AI answer or feature now takes the click. Rewrite title and description; make the answer quotable.
- **New queries appearing:** the intent is shifting. Cover the new angle.
- **Two of your pages trading positions:** cannibalization. Merge or split clearly.
Say which pattern fits and how sure you are. Don't claim a cause the data can't show.

## Step 3: Refresh plan
- Facts or dates to update (list them; mark `[check]` where you need current data).
- Sections to add, rewrite or cut, with one line each.
- Title and description rewrite if clicks fell.
- An "Updated [month year]" note, only if the refresh is substantial.
- How to measure: the same comparison, four to six weeks after the refresh.
```

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `refresh-a-decaying-page`, ZIP the folder, and upload it under Plugins > Add > Upload plugin (if your sidebar still says Customize, it's Customize > Skills > + > Create skill > Upload a skill) ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/refresh-a-decaying-page/SKILL.md` in a project, or `~/.claude/skills/refresh-a-decaying-page/SKILL.md` for every project, then type `/refresh-a-decaying-page` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** Attach two Search Console exports for the page (before and after, with dates) and its headings, then: "Why is this page losing traffic?"

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly on the made-up sample below. It was one run, so other chat apps may word it differently.

Input:

```
Page: /guides/best-budget-laptops/ (last updated March 2025)
Outline: Intro / Top 5 picks (2025 models) / What to look for / FAQ
best budget laptop: clicks 420 -> 150, impr 9,000 -> 8,700, pos 3.2 -> 7.9
cheap laptop for students: clicks 180 -> 60, impr 4,100 -> 4,000, pos 4.0 -> 8.5
budget laptop 2026: clicks 0 -> 12, impr 0 -> 2,900, pos n/a -> 14.0
```

Output:

```
What changed (same two months, year over year)
| Query | Clicks | Impressions | Position |
|---|---|---|---|
| best budget laptop | -270 (420 to 150) | -300 | 3.2 to 7.9 |
| cheap laptop for students | -120 (180 to 60) | -100 | 4.0 to 8.5 |
| budget laptop 2026 | +12 | +2,900 (new) | new at 14.0 |
Net: -378 clicks.

Diagnosis: position fell while impressions held steady, on both main queries. Others now outrank the page. The page's picks are 2025 models and it hasn't been updated since March 2025, while searchers now add "2026". Most likely cause: the content is outdated. Confidence: fairly high on "outranked", medium on "outdated" being the whole reason (competitor pages aren't in this data).

Refresh plan
1. Replace "Top 5 picks (2025 models)" with current models. [check: current models and prices on the refresh date]
2. Add a "Best for students" pick and a short section, since that query lost 120 clicks.
3. Update "What to look for" with current spec baselines (RAM, storage, battery). [check]
4. Retitle: "Best Budget Laptops (2026): 5 Picks Under [price] [check]" and update the meta description to match.
5. Add a dated line: "Updated [month] 2026: new picks and prices."
6. Keep the URL; don't add a year to it, so next year's refresh is easy.
Measure: rerun this comparison 4 to 6 weeks after the refresh.
```

It's worth noticing what it won't do. It says "most likely", gives a confidence level, and marks every current fact `[check]` instead of guessing a laptop model from memory. It did slip once, though. The output calls the comparison "same two months, year over year", but the sample never said which periods it covers. Without those dates it also couldn't check the drop against Google's updates, so always put both date ranges in your message.

![Before, a hunch that traffic is down and the page needs a rewrite. After, a diagnosis that others now outrank the page, with a plan to add one section, update the picks and specs, and measure again in 4 to 6 weeks.](https://lowob.com/assets/agents/refresh-decaying-pages-3.svg)

A hunch becomes a diagnosis and a plan

Text version of this visual

1. Before (A hunch): "Traffic is down; rewrite the page."
2. After (A diagnosis): "Position fell, impressions steady: others outrank you. Add one section, update the picks and specs, re-measure in 4 to 6 weeks."
3. Change: Named a pattern
4. Change: Said how sure it is
5. Change: Wrote a plan

### Make it yours

1. Add your refresh cadence, for example "buying guides every 6 months, how-tos every 12".
2. Paste competitor headings too, and chain it with the content-gap skill ([find content gaps against the results page](https://lowob.com/research/agents/find-content-gaps-against-the-results-page/)).
3. Keep a refresh log in a sheet: page, date, what changed, result at six weeks.
4. Add the trigger words your team types to the `description`, so the skill loads when it should ([Agent Skills specification](https://agentskills.io/specification)).

### When it goes wrong

The usual failure is blaming an algorithm update with no evidence, even though step 2 already says not to claim causes the data can't show. Ask it to rate its confidence and say what data would confirm the cause. The other thing to watch for is current product names filled in from memory. Those are marked `[check]`, so replace them with your own research on the refresh date.

## What is content decay?

Content decay is a page's traffic sliding down over months because something around it changed, whether the facts aged, searchers' wording moved or other pages caught up. It isn't a Google penalty, and rewriting won't always fix it. The honest first question is "what exactly fell?"

## How do you compare two periods?

Export the same page's queries for two equal stretches of time, then put clicks, impressions and position side by side. Google's own traffic-drop guide starts the same way: a 16-month view, compare periods, split by search type ([Google](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)). Remember the newest days in Search Console are preliminary, so end your range a few days back ([Google](https://support.google.com/webmasters/answer/7576553)). For the tool itself, see [Google Search Console](https://lowob.com/synapse/tools/google-search-console/).

## What are the five patterns?

Each pattern is a different combination of position, impressions and clicks, and each points to a different fix. The table sets the skill's patterns beside the steps of Google's own check.

| Pattern | What the numbers do | What it usually means | Google's step it maps to |
| --- | --- | --- | --- |
| Lost position | Position falls, impressions steady | Others outrank you: older facts, thinner coverage | Check position |
| Fewer searches | Impressions fall, position steady | Less demand, or the results page changed; may be seasonal | Google Trends |
| Lost clicks | Clicks fall, position and impressions steady | Weaker snippet, or an answer box takes the click | Split by search type |
| New intent | New queries appear | Searchers want a different angle | Find affected pages |
| Two pages competing | Your pages trade positions | Cannibalization: merge or split clearly | Find affected pages |

The skill must say which pattern fits and how sure it is. If the data can't show a cause, the answer is "can't tell yet".

## How do you check Google's update dates?

Open Google's ranking-updates dashboard and see whether your drop starts inside a listed update window ([Google](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)). As of December 23, 2026, the latest entries were a core update from November 10, another from November 24, a spam update on December 8 and a January 2027 core update entry dated December 16. If the drop does line up with an update, say so in your plan before you blame the page, and if it doesn't, look at the page and at search demand first.

Those dates make late 2026 a hard stretch to read. The November core update took 13 days and 20 hours and the December one took 23 days and 19 hours, so one or the other was rolling out almost without a break from November 10 to about December 18. If your page started falling in that window, the date alone can't tell you whether the update or the page is to blame. Compare a stretch from before November 10 with an equal one that starts after the rollouts end, and let the query data name the pattern. Before you pick that second period, check the January 2027 core update entry, which was dated December 16 and showed no duration on December 23. If it's still rolling out, wait, because your numbers can move again before it finishes.

## When should you not refresh?

Don't refresh when the page didn't lose position and the searches themselves shrank, or when two of your pages are splitting one query. Here's **lowob**'s rule of thumb, an opinion and not a Google statement:

| Pattern | **lowob**'s call |
| --- | --- |
| Lost position with outdated facts, or new queries showing up | Refresh, and cover the new angle if there is one |
| Two pages trading places | Merge, then redirect the weaker one |
| Fewer searches, position steady | Leave it, and check seasonality |
| Lost clicks only | Rewrite title and description, not the page |

Rewriting a page that wasn't broken risks making it worse. Google also warns that many pages made without adding value may break its scaled-content policy, so a refresh needs to add something original, not swap in paraphrase ([Google](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content), [Google](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)).

## What goes in the refresh plan?

The refresh plan lists facts and dates to update, sections to add, rewrite or cut, a new title and description if clicks fell, and a measurement date. Add an "Updated" note only when the refresh is substantial. **lowob** never overwrites silently, and [supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/) shows how it dates updates. For broader context, read [what SEO is now](https://lowob.com/research/what-seo-is-now/).

## How do you measure the refresh?

Rerun the same comparison four to six weeks after you publish, a window that's **lowob**'s rule of thumb and not a Google statement. Compare like with like, which means the same page, the same length of time and the same search type.

## Where does a person step in?

A person steps in to decide whether to refresh, merge or leave the page, and a person does the editing. The skill never edits.

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/refresh-decaying-pages-4.svg)

The skill diagnoses; a person edits the page

Text version of this visual

1. Runs alone: Compare periods: Read only
2. Needs a person: Rewrite or merge the page: Editor
3. Never: Overwrite a page silently: Hides the history
4. Rule: Diagnose first; a person edits.

![Diagnose the drop before you rewrite the page](https://lowob.com/assets/agents/refresh-decaying-pages-1.svg)

Diagnose the drop before you rewrite the page

Text version of this visual

1. Input: Two periods + page outline
2. Agent step: Compare clicks, impressions, position
3. Agent step: Check update dates
4. Agent step: Name the pattern
5. Person approves: You decide: refresh, merge or leave
6. Output: Refresh plan

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/refresh-decaying-pages-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model diagnoses and plans.
2. Instructions, used. Page, dates, outline.
3. Skills, used. refresh-a-decaying-page
4. Tools, not used
5. Memory, used. Last refresh date and notes.

Picture Quillmoor, a made-up 12-person firm. Its marketing lead takes the three guides that lost the most clicks since the last core update, runs this skill on each, and decides refresh, merge or leave. The model diagnoses, the skill gives the steps, you supply two exports as the only "tool", and memory is just the last refresh date and notes. Search Console is free, per groundcontrol by **lowob**, and Claude's free plan can run this within its usage limits. If you want a paid plan, Claude is $20 a month or $17 on annual billing ($200) and ChatGPT Go is $8 a month. Ahrefs is $29 a month, Semrush is from $139 a month and Surfer is $49 a month billed yearly. See **lowob**'s [SEO platforms and crawlers](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/) stack.

## What lowob would do

1. Pick the three pages that lost the most clicks and export two equal periods for each.
2. Run the skill, and read the pattern before the plan.
3. Check Google's update dashboard against the date the drop began.
4. Decide refresh, merge or leave for each page, and write down why.
5. Edit one page, date the change, and set a reminder for four to six weeks out.
6. Want a quarterly refresh plan for your key pages? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

To find the page in the first place, see [analyze Search Console](https://lowob.com/research/agents/analyze-search-console/).

## Common questions

### How far back can I look?

About 16 months, going by the view Google's traffic-drop guide uses.

### Was it a Google update?

Check Google's ranking-updates dashboard against the date your drop began. If it lines up, say so before you blame the page.

### Should I always refresh?

No. Sometimes the answer is to merge two pages or leave one alone.

### How long until I see results?

The skill suggests re-measuring four to six weeks later. That's a rule of thumb, not a Google statement.

In this series · **lowob** AGENTS · Module 3: SEO and AI search skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to analyze Search Console data with AI (copy this skill)](https://lowob.com/research/agents/analyze-search-console/) SEO and AI search skills
- [How to cluster Search Console queries into topics with AI](https://lowob.com/research/agents/cluster-queries-into-topics/) SEO and AI search skills
- [How to find content gaps against the results page with AI](https://lowob.com/research/agents/find-content-gaps-against-the-results-page/) SEO and AI search skills
- [How to run an on-page SEO audit with AI (12 checks)](https://lowob.com/research/agents/on-page-seo-audit/) SEO and AI search skills
- [How to check your sitemap and canonicals with AI (technical SEO)](https://lowob.com/research/agents/technical-seo-audit-crawl-canonicals-sitemaps/) SEO and AI search skills
- [How to write schema markup with AI (JSON-LD, tested)](https://lowob.com/research/agents/write-schema-markup/) SEO and AI search skills
- [How to write meta titles and descriptions in bulk with AI](https://lowob.com/research/agents/write-meta-titles-and-descriptions/) SEO and AI search skills
- [How to suggest internal links with AI (find orphans first)](https://lowob.com/research/agents/suggest-internal-links/) SEO and AI search skills
- [How to track AI answer citations (ChatGPT, Perplexity, AI Overviews)](https://lowob.com/research/agents/track-ai-answer-citations/) SEO and AI search skills
- [How to make your pages readable by AI agents (without the llms.txt hype)](https://lowob.com/research/agents/make-pages-readable-by-ai-agents/) SEO and AI search skills
- [How to watch competitors' content with AI (a weekly report)](https://lowob.com/research/agents/competitor-content-watch/) SEO and AI search skills

## Next move

Pull two equal periods from Search Console for the page that's lost the most clicks, and name what fell before anyone rewrites a word. If the drop overlaps a Google update and you can't tell which of the two is to blame, bring both exports to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-refresh-decaying-pages) Starts with a free one-hour consultation.

## Sources

- [Google: debugging traffic drops](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)
- [Google: ranking updates dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)
- [Google Search Console help: performance report](https://support.google.com/webmasters/answer/7576553)
- [Google: helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [Google: spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [Google: AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to refresh decaying pages with AI (diagnose first). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/refresh-decaying-pages/](https://lowob.com/research/agents/refresh-decaying-pages/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added the January 2027 core update entry to the list of recent updates, what to do when new queries appear, and a mistake to watch for in the sample output.
- December 23, 2026: Added Google's ranking update dates for November and December 2026, with how to compare periods around them, and updated the steps for adding a skill in the Claude app.
- December 20, 2026: First published.
