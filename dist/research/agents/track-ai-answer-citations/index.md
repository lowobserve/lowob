# How to track AI answer citations (ChatGPT, Perplexity, AI Overviews)

Source: https://lowob.com/research/agents/track-ai-answer-citations/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Distribution

> Summary: Copy a skill that logs whether ChatGPT, Perplexity and AI Overviews mention or cite you, using a fixed question set and free Google and Bing reports.

**To track AI answer citations, write 15 to 25 real buyer questions, ask each assistant on a schedule, log whether your brand is mentioned or cited, and compare the same set month to month. The skill below builds the question set, logs each answer and summarizes the mention and citation rates. It never scrapes an assistant, and it starts with two free reports from Google and Bing.**

**IN SHORT:** An AI citation is when an assistant's answer names your site as a source, usually with a link. You can't see that in one report, so you ask a fixed set of real questions by hand and write down what comes back. A single run is only a sample, so what you're tracking is the rates over months.

## Want this? Copy this skill

Want to know whether AI assistants mention or cite your site? This skill builds a fixed set of real buyer questions, logs each answer (mentioned, cited, how described, which competitors), and summarizes the mention and citation rates. It also points you to the free first-party reports before you pay for a tracker.

```
---
name: track-ai-answer-citations
description: "Sets up and runs AI search visibility tracking: builds a fixed prompt set of real buyer questions, logs answers from assistants like ChatGPT, Claude, Gemini, Perplexity and Copilot, records whether the brand is mentioned, cited (with URL), how it's described and which competitors appear, and summarizes share of answers over time. Use for AEO and GEO tracking, AI visibility reports and checking what AI says about a brand."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/track-ai-answer-citations/
---
# Track AI answer citations

## Part A: Build the question set (once)
From the business description, write 15 to 25 questions real buyers would ask an assistant. Mix:
- Category ("best [category] for [use case]")
- Problem ("how do I [problem the product solves]")
- Comparison ("[brand] vs [competitor]", "alternatives to [competitor]")
- Brand ("what is [brand]", "is [brand] any good")
- Local or niche, if it applies.
Write them the way people type, not as keywords. Keep the set fixed so months compare.

## Part B: Log answers (each run)
For each answer the user pastes or a connected tool returns, record one row:
date / assistant / question / brand mentioned (Y/N) / cited (Y/N, with URL) / position (first, middle, late, not mentioned) / how the brand is described / competitors mentioned / accuracy issues.
- Record only what the answer says. Don't guess what an assistant "would" say.
- Note that answers vary by session, location and account. One run is a sample, not a fact.

## Part C: Summarize
- Mention rate: answers mentioning the brand / total answers, overall and per assistant.
- Citation rate: answers citing a brand URL / total.
- Top competitors by mentions.
- Any wrong facts about the brand, and which page should be fixed to correct them.
- Three actions (for example: create a page answering a question where competitors are cited and you aren't; fix inaccurate facts at the source; get listed on pages assistants cite).

## Rules
Asking assistants questions is fine. Don't automate scraping of any assistant against its terms; use official tools, APIs, or tracking products that do this properly.
## Free first-party data
Before paying for a tracker, check two free reports and add them to the summary: Google Search Console's Generative AI performance report (clicks, impressions and CTR for AI Overviews and AI Mode; it shows no citations) and Bing Webmaster Tools' AI Performance report (citations, in preview at last check). Say which you used and their dates.
```

This page covers the method, and if you're after strategy, **lowob** has guides on [how to measure AI search visibility](https://lowob.com/research/how-to-measure-ai-search-visibility/), [what AI answers cite](https://lowob.com/research/ai-search-citations-2027/), [why answer engine visibility needs a citation strategy](https://lowob.com/research/answer-engine-visibility-needs-a-citation-strategy/) and [what AI share of voice is](https://lowob.com/research/what-is-ai-share-of-voice/).

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `track-ai-answer-citations`, ZIP the folder, and upload it under Plugins (Add, then "Upload plugin"), or at Customize > Skills > + > Create skill > "Upload a skill" if your sidebar still shows Customize ([Anthropic](https://support.claude.com/en/articles/12512180)). Custom skills need code execution turned on. As of December 23, 2026, Anthropic's help page lists uploads on every plan, including Free, though an owner can turn them off on Team and Enterprise.
- **Claude Code:** save it to `.claude/skills/track-ai-answer-citations/SKILL.md` in a project, or `~/.claude/skills/track-ai-answer-citations/SKILL.md` for every project. Then type `/track-ai-answer-citations` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.
- **First message:** Paste a one-line description of your business, then write: "Build the question set." Later, paste answers to log them.

## What you should see

The skill was run on the invented sample below (a made-up bookkeeping firm and two made-up answers), on December 20, 2026. No real assistant was queried, so this shows the format and not real mention rates. Your assistant's wording will differ, and it hasn't yet been rerun in every app.

```
Business: Ledgerline, bookkeeping for independent restaurants. Competitors: TableBooks, generic services.
Answer 1 (Assistant X, "best bookkeeping service for restaurants"): mentions TableBooks, Bench, and Ledgerline; cites tablebooks.example/pricing.
Answer 2 (Assistant Y, "what is Ledgerline"): calls Ledgerline payroll software for retailers; cites ledgerline.example/about.
```

And the output:

```
Part A: question set (test size: 6)
1. What's the best bookkeeping service for restaurants?
2. How do I do bookkeeping for a small restaurant?
3. Ledgerline vs TableBooks
4. Alternatives to TableBooks for an independent restaurant
5. What is Ledgerline?
6. Do restaurants need a specialist bookkeeper or will a general one do?

Part B: log
| Date | Assistant | Question | Mentioned | Cited | Position | Described as | Competitors | Accuracy issues |
|---|---|---|---|---|---|---|---|---|
| 2026-12-20 | Assistant X | best bookkeeping service for restaurants | Y | N (cited tablebooks.example/pricing) | late | "smaller firm" focused on independent restaurants | TableBooks, Bench | none |
| 2026-12-20 | Assistant Y | what is Ledgerline | Y | Y (ledgerline.example/about) | first | "payroll software company for retailers" | none | Wrong: Ledgerline is a bookkeeping service for restaurants |

Part C: summary (2 answers, sample only)
- Mention rate: 2 of 2. Citation rate: 1 of 2.
- Competitor mentions: TableBooks 1, Bench 1.
- Wrong fact: Assistant Y describes Ledgerline as payroll software for retailers and cites ledgerline.example/about. Check that page first: if it is vague or out of date, rewrite its first paragraph to say plainly what Ledgerline is and who it serves.
Actions
1. Fix the about page's opening line so it states the category and customer.
2. Assistant X cites TableBooks' pricing page. Publish a clear Ledgerline pricing or "how it works" page.
3. Run the full 15-to-25 question set monthly on each assistant you care about.
```

The second row is the useful one: an assistant described the business wrongly, and the skill pointed to the page it cited as the place to fix first. That's the pattern worth looking for.

The first row needs a look too. It says the assistant called Ledgerline a "smaller firm", and that phrase isn't anywhere in the sample input, so the skill added a detail it was told not to. Compare each row with the answer you pasted before you count it.

## Make it yours

1. Keep the question set and the log in one sheet: one tab for questions, one row per answer.
2. Tracking tools such as Profound, Peec AI and Otterly.AI run prompt sets on a schedule. Paste their exports into Parts B and C.
3. Add a "local" column if location changes answers for your business.
4. Edit the `description`: add the trigger words your team types, so the skill loads when it should.

## When it goes wrong

- **Results swing wildly between runs.** That's normal. Run each question two or three times per month and track rates, not single answers.
- **It fills in answers it didn't see.** Part B says record only what the answer says. Paste the answer text, or use a tool's export.
- **It suggests scraping.** Don't let it. Asking assistants questions is fine, but automating scraping against their terms isn't.

## Key facts

| Fact | Detail |
| --- | --- |
| Search Console AI report | The Generative AI performance report shows impressions for AI Overviews and AI Mode (all properties by August 31, 2026), with clicks and CTR rolling out from December 1, 2026, so your property may not show them yet. It doesn't report citations ([Google](https://support.google.com/webmasters/answer/16984139?hl=en)) |
| Bing AI Performance | Public preview since February 10, 2026; reports Total Citations, Average Cited Pages, grounding queries and page-level citation counts for Copilot, Bing AI summaries and select partners ([Bing](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview)); still preview at last check, per **lowob**'s [measurement guide](https://lowob.com/research/how-to-measure-ai-search-visibility/) updated December 14, 2026 |
| Google's AI features | No special files, AI text files, markup or Markdown are needed; a page must be indexed and eligible for a snippet ([Google](https://developers.google.com/search/docs/appearance/ai-features)) |
| Google's guide | Normal SEO still applies; structured data is not required ([Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)) |
| OpenAI crawlers | OAI-SearchBot surfaces sites in ChatGPT search; GPTBot is for training; ChatGPT-User fetches pages when a user asks, and robots.txt rules may not apply to it ([OpenAI](https://developers.openai.com/api/docs/bots)) |
| Anthropic crawlers | ClaudeBot (training), Claude-User (user requests) and Claude-SearchBot (search quality) honor robots.txt ([Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)) |
| **lowob**'s own AI report | 7 days to December 19, 2026: 208 pages, 834 impressions, 4 clicks; top page `/research/ai-credits-explained/` with 73 impressions and 1 click (**lowob**'s Search Console export) |

## What is an AI citation?

It's a source an AI answer points to, usually a link beside or inside the answer. A mention is different: the assistant names your brand but may not link you. The skill logs both, because they can come apart. In **lowob**'s sample, one answer named the firm but cited only a competitor's pricing page.

It also logs how the brand is described and which competitors appear, since a wrong description is often the first thing you can fix.

## How do you build the question set?

Write 15 to 25 questions real buyers would ask, in the words people type, not keywords. Mix five kinds: category ("best X for Y"), problem ("how do I..."), comparison ("A vs B", "alternatives to A"), brand ("what is A") and local or niche, if it applies. Then freeze the set, so you can compare one month with the next.

**lowob**'s measurement guide suggests 30 to 50 prompts for a monthly panel across engines. Start with 15 to 25 to learn the method, and grow the set once you trust the log.

## How do you log answers?

One row per answer: date, assistant, question, mentioned (yes or no), cited (yes or no, with the URL), position (first, middle, late, not mentioned), how the brand is described, competitors mentioned and any accuracy issues. Record only what the answer says. Don't guess what an assistant "would" say.

![A fixed question set shows whether AI answers mention you](https://lowob.com/assets/agents/track-ai-answer-citations-1.svg)

A fixed question set shows whether AI answers mention you

Text version of this visual

1. Input: Business description
2. Agent step: Build 15-25 questions
3. Agent step: Ask assistants; log answers
4. Agent step: Summarize mentions and citations
5. Person approves: You pick the fixes
6. Output: Monthly AI visibility log

## What do Google and Bing report for free?

Check these before you pay for a tracker, and say which you used and their dates.

| Report | What it shows | What it doesn't |
| --- | --- | --- |
| Google Search Console, Generative AI performance | Impressions for AI Overviews and AI Mode, plus clicks and CTR as they roll out from December 1, 2026 | Citations |
| Bing Webmaster Tools, AI Performance (preview) | Total Citations, average cited pages, grounding queries, page-level citation counts, and Citation Share since June 2026 | Other assistants |

Both tools are free (per groundcontrol by **lowob**, checked December 20, 2026): Google Search Console has no paid tier and Bing Webmaster Tools has no paid plan. Google's report breaks the numbers down by page, country, device and date, and it doesn't list queries. Bing's Citation Share is the percentage of citations for a query that went to your site, so it's a good free check on the rates you log by hand. **lowob**'s own export is small: 208 pages, 834 impressions and 4 clicks in 7 days. See the [AI search visibility stack](https://lowob.com/synapse/stack/ai-search-visibility-aeo-geo/) for the wider toolset.

## When is a paid tracker worth it?

It's worth it once you've outgrown a spreadsheet, with many questions, many assistants and a schedule to keep. Prices below are per groundcontrol, checked December 20, 2026, and **lowob** hasn't tested any of these trackers.

| Tool | Price |
| --- | --- |
| Semrush AI Visibility | $99 a month per domain, billed annually |
| Ahrefs Brand Radar | Custom prompts from $50 a month; AI Visibility Index $199 |
| AthenaHQ | $295 a month, with a $0 Essential plan below it |
| HubSpot AEO | $50 a month standalone |
| Writesonic GEO | $79 a month, billed yearly |
| [Peec AI](https://lowob.com/synapse/tools/peec-ai/), [Otterly.AI](https://lowob.com/synapse/tools/otterly-ai/), [Scrunch](https://lowob.com/synapse/tools/scrunch/) | Peec AI Starter $95 a month, Otterly.AI Lite €29 a month, Scrunch Core $250 a month (**lowob**'s tool pages, checked December 14, 2026) |
| [Profound](https://lowob.com/synapse/tools/profound/) | Not published; one Enterprise plan at a custom price |

Check the prompt count before the price, because that's what decides whether a plan fits the set you wrote. Otterly.AI's Lite plan tracks 16 prompts, which only just covers the low end of a 15 to 25 question set, and Semrush's standalone plan tracks 25. Peec AI's Starter covers 50, so it's the one of the three with room to grow into the 30 to 50 prompts **lowob** suggests for a monthly panel.

## How reliable is one run?

One run isn't very reliable. Answers vary by session, location and account, so treat it as a sample and not a fact. **lowob**'s share-of-voice guide reports a SparkToro and Gumshoe study in which the same brand list came back from one prompt in under 1 in 100 runs, so track rates over months and run each question two or three times.

## What do you fix when you're missing?

Fix the source the assistant used. If an answer is wrong, check the page it cited and rewrite its opening to say plainly what you are and who you serve. If a competitor is cited and you aren't, publish a clearer page for that question. Google's AI features need an indexed page eligible for a snippet, so check that first.

If you want to let AI crawlers in, **lowob**'s [guide to making pages readable by AI agents](https://lowob.com/research/agents/make-pages-readable-by-ai-agents/) covers it. The short version for now is that OpenAI, Anthropic and Perplexity publish their crawler names. PerplexityBot surfaces sites in Perplexity search, while Perplexity-User fetches pages when a user asks and generally ignores robots.txt.

## Where does a person step in?

A person decides which gaps to act on and publishes any fix, and all the skill does is log and summarize.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/track-ai-answer-citations-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model builds the set and summarizes the log.
2. Instructions, used. Business description.
3. Skills, used. track-ai-answer-citations
4. Tools, not used
5. Memory, used. The log sheet.

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/track-ai-answer-citations-4.svg)

The skill logs; a person acts on the findings

Text version of this visual

1. Runs alone: Build questions and log answers: Read only
2. Needs a person: Fix pages that get facts wrong: Editor
3. Never: Scrape assistants against their terms: Breaks terms
4. Rule: A fixed set, logged by hand.

Manual tracking is covered by chat plans: Claude has a free plan with usage limits, and Pro is $20 a month or $17 on annual billing ($200), ChatGPT Go is $8 a month. **lowob** reads its own Generative AI report in Search Console, and it shows little so far.

Here's what that looks like at a small company. Quillmoor is a made-up 12-person company (2 founders, 3 in sales, 2 in marketing, 2 in client delivery, an ops lead, a finance person and a support person). Its marketing lead asks the same 20 questions in four assistants on the first of each month and logs the answers in a sheet. That's 80 answers for one pass, and 160 to 240 if every question gets two or three runs. If that's more than one person can keep up with, start with the two assistants your buyers use most, and it drops to between 80 and 120.

## What we'd do

1. Write 15 to 25 questions in buyers' words, and freeze the list.
2. Ask each assistant you care about, and log every answer in a sheet.
3. Open the Search Console and Bing reports, and note their dates.
4. Fix one wrong fact at its source, then rerun next month.

## Common questions

### Does Search Console show AI Overviews traffic?

Yes. The Generative AI performance report shows impressions for AI Overviews and AI Mode, and clicks and CTR have been rolling out since December 1, 2026, so your property may not have them yet. It doesn't show citations.

### Does Bing report citations?

Its AI Performance report, in public preview since February 2026, shows Total Citations and cited pages. Check whether it's still in preview.

### Do I need special markup for Google's AI features?

No. Google says no special files or markup are needed, and structured data isn't required.

### Can I let AI crawlers in?

Yes, through your robots.txt file. OpenAI and Anthropic publish their crawler names, and Anthropic's honor robots.txt. Perplexity's PerplexityBot is for its search results; its Perplexity-User fetcher generally ignores robots.txt.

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
- [How to make your pages readable by AI agents (without the llms.txt hype)](https://lowob.com/research/agents/make-pages-readable-by-ai-agents/) SEO and AI search skills
- [How to refresh decaying pages with AI (diagnose first)](https://lowob.com/research/agents/refresh-decaying-pages/) SEO and AI search skills
- [How to watch competitors' content with AI (a weekly report)](https://lowob.com/research/agents/competitor-content-watch/) SEO and AI search skills

## Next move

Pick 15 questions your buyers would ask, in their own words, and put them to the two assistants they use most. Whenever an answer gets your business wrong, save it with the page it cited, and bring those to a call so you know what to fix first.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-track-ai-answer-citations) Starts with a free one-hour consultation.

## Sources

- [Google: Generative AI performance report](https://support.google.com/webmasters/answer/16984139?hl=en)
- [Bing Webmaster Blog: AI Performance in Bing Webmaster Tools](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview)
- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google: AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [OpenAI: crawlers and bots](https://developers.openai.com/api/docs/bots)
- [Anthropic: crawling and robots.txt](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Perplexity: bots](https://docs.perplexity.ai/guides/bots)
- [**lowob**: how to measure AI search visibility](https://lowob.com/research/how-to-measure-ai-search-visibility/)
- [**lowob**: what is AI share of voice](https://lowob.com/research/what-is-ai-share-of-voice/)
- [Anthropic: add a custom skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- **lowob**'s own Search Console export, December 19, 2026
- groundcontrol by **lowob** tool data, read December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to track AI answer citations (ChatGPT, Perplexity, AI Overviews). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/track-ai-answer-citations/](https://lowob.com/research/agents/track-ai-answer-citations/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added Bing's Citation Share, the monthly workload for a 20-question set, and a detail to watch for in the sample log.
- December 23, 2026: Added the Create skill step to the older menu path for uploading a skill to Claude.
- December 23, 2026: Added prices for Peec AI, Otterly.AI and Scrunch, confirmed that Claude's free plan can upload skills, and noted that Search Console's AI clicks and CTR are still rolling out.
- December 20, 2026: First published.
