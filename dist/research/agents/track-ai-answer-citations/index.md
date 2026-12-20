# How to track AI answer citations (ChatGPT, Perplexity, AI Overviews)

Source: https://lowob.com/research/agents/track-ai-answer-citations/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Distribution

> Summary: Copy a skill that logs whether ChatGPT, Perplexity and AI Overviews mention or cite you, using a fixed question set and free Google and Bing reports.

<section id="answer">

**To track AI answer citations, write 15 to 25 real buyer questions, ask each assistant on a schedule, log whether your brand is mentioned or cited, and compare the same set month to month. The skill below builds the question set, logs each answer and summarizes the mention and citation rates. It never scrapes an assistant, and it starts with two free reports from Google and Bing.**

</section>

**IN SHORT:** An AI citation is when an assistant's answer names your site as a source, usually with a link. You can't see that in one report, so you ask a fixed set of real questions by hand and write down what comes back. One run is a sample, not a fact, so you track rates over months.

## Want this? Copy this skill

Want to know whether AI assistants mention or cite your site? This skill builds a fixed set of real buyer questions, logs each answer (mentioned, cited, how described, which competitors), and summarizes the mention and citation rates. It also points you to the free first-party reports before you pay for a tracker.

```markdown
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

This page covers the method. For strategy, see **lowob**'s guides on [how to measure AI search visibility](https://lowob.com/research/how-to-measure-ai-search-visibility/), [what AI answers cite](https://lowob.com/research/ai-search-citations-2027/), [why answer engine visibility needs a citation strategy](https://lowob.com/research/answer-engine-visibility-needs-a-citation-strategy/) and [what AI share of voice is](https://lowob.com/research/what-is-ai-share-of-voice/).

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `track-ai-answer-citations`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill" ([Anthropic](https://support.claude.com/en/articles/12512180)). Custom skills need code execution turned on. Whether the free plan can upload one is not confirmed as of December 20, 2026, and menu names move.
- **Claude Code:** save it to `.claude/skills/track-ai-answer-citations/SKILL.md` in a project, or `~/.claude/skills/track-ai-answer-citations/SKILL.md` for every project. Then type `/track-ai-answer-citations` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.
- **First message:** Paste a one-line description of your business, then write: "Build the question set." Later, paste answers to log them.

## What you should see

The skill was run on the invented sample below (a made-up bookkeeping firm and two made-up answers), following its text exactly, on December 20, 2026. Tested by **lowob** on December 20, 2026. No real assistant was queried, so this shows the format and not real mention rates. Your assistant's wording will differ, and it hasn't yet been rerun in every app.

```text
Business: Ledgerline, bookkeeping for independent restaurants. Competitors: TableBooks, generic services.
Answer 1 (Assistant X, "best bookkeeping service for restaurants"): mentions TableBooks, Bench, and Ledgerline; cites tablebooks.example/pricing.
Answer 2 (Assistant Y, "what is Ledgerline"): calls Ledgerline payroll software for retailers; cites ledgerline.example/about.
```

And the output:

```text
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

## Make it yours

1. Keep the question set and the log in one sheet: one tab for questions, one row per answer.
2. Tracking tools such as Profound, Peec AI and Otterly.AI run prompt sets on a schedule. Paste their exports into Parts B and C.
3. Add a "local" column if location changes answers for your business.
4. Edit the `description`: add the trigger words your team types, so the skill loads when it should.

## When it goes wrong

- **Results swing wildly between runs.** That's normal. Run each question two or three times per month and track rates, not single answers.
- **It fills in answers it didn't see.** Part B says record only what the answer says. Paste the answer text, or use a tool's export.
- **It suggests scraping.** Don't. Asking assistants questions is fine, and automating scraping against their terms is not.

## Key facts

| Fact | Detail |
|---|---|
| Search Console AI report | The Generative AI performance report shows clicks, impressions and CTR for AI Overviews and AI Mode, rolled out to all properties by August 31, 2026; it does not show citations ([Google](https://support.google.com/webmasters/answer/16984139?hl=en)) |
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

Write 15 to 25 questions real buyers would ask, in the words people type, not keywords. Mix five kinds: category ("best X for Y"), problem ("how do I..."), comparison ("A vs B", "alternatives to A"), brand ("what is A") and local or niche, if it applies. Then freeze the set, so months compare.

**lowob**'s measurement guide suggests 30 to 50 prompts for a monthly panel across engines. Start with 15 to 25 to learn the method, and grow the set once you trust the log.

## How do you log answers?

One row per answer: date, assistant, question, mentioned (yes or no), cited (yes or no, with the URL), position (first, middle, late, not mentioned), how the brand is described, competitors mentioned and any accuracy issues. Record only what the answer says. Don't guess what an assistant "would" say.

Visual: A fixed question set shows whether AI answers mention you

1. Input: Business description
2. Agent step: Build 15-25 questions
3. Agent step: Ask assistants; log answers
4. Agent step: Summarize mentions and citations
5. Person approves: You pick the fixes
6. Output: Monthly AI visibility log

## What do Google and Bing report for free?

Check these before you pay for a tracker, and say which you used and their dates.

| Report | What it shows | What it doesn't |
|---|---|---|
| Google Search Console, Generative AI performance | Clicks, impressions and CTR for AI Overviews and AI Mode | Citations |
| Bing Webmaster Tools, AI Performance (preview) | Total Citations, average cited pages, grounding queries, page-level citation counts | Other assistants |

Both tools are free (per groundcontrol by **lowob**, checked December 20, 2026): Google Search Console has no paid tier and Bing Webmaster Tools has no paid plan. Google's report lists pages only, with no queries. **lowob**'s own export is small: 208 pages, 834 impressions and 4 clicks in 7 days. See the [AI search visibility stack](https://lowob.com/synapse/stack/ai-search-visibility-aeo-geo/) for the wider toolset.

## When is a paid tracker worth it?

When you outgrow a spreadsheet: many questions, many assistants, a schedule. Prices below are per groundcontrol, checked December 20, 2026. **lowob** hasn't tested any of these trackers.

| Tool | Price |
|---|---|
| Semrush AI Visibility | $99 a month |
| Ahrefs Brand Radar | $50 a month |
| AthenaHQ | $295 a month |
| HubSpot AEO | $50 a month standalone |
| Writesonic GEO | $79 a month, billed yearly |
| [Peec AI](https://lowob.com/synapse/tools/peec-ai/), [Otterly.AI](https://lowob.com/synapse/tools/otterly-ai/), Scrunch | Price not rechecked, so not quoted here |
| [Profound](https://lowob.com/synapse/tools/profound/) | Not published; one Enterprise plan at a custom price |

## How reliable is one run?

Not very. Answers vary by session, location and account, so one run is a sample, not a fact. **lowob**'s share-of-voice guide reports a SparkToro and Gumshoe study in which the same brand list came back from one prompt in under 1 in 100 runs. Track rates over months, and run each question two or three times.

## What do you fix when you're missing?

Fix the source the assistant used. If an answer is wrong, check the page it cited and rewrite its opening to say plainly what you are and who you serve. If a competitor is cited and you aren't, publish a clearer page for that question. Google's AI features need an indexed page eligible for a snippet, so check that first.

To let AI crawlers in, **lowob**'s [guide to making pages readable by AI agents](https://lowob.com/research/agents/make-pages-readable-by-ai-agents/) covers it. For now: OpenAI, Anthropic and Perplexity publish their crawler names. **lowob** couldn't confirm what each Perplexity crawler does, so check its bots page yourself.

## Where does a person step in?

A person decides which gaps to act on and publishes any fix. The skill logs and summarizes only.

Visual: The five parts of this agent

1. Model, used. A chat model builds the set and summarizes the log.
2. Instructions, used. Business description.
3. Skills, used. track-ai-answer-citations
4. Tools, not used
5. Memory, used. The log sheet.
Visual: The skill logs; a person acts on the findings

1. Runs alone: Build questions and log answers: Read only
2. Needs a person: Fix pages that get facts wrong: Editor
3. Never: Scrape assistants against their terms: Breaks terms
4. Rule: A fixed set, logged by hand.
Manual tracking is covered by chat plans: Claude is $20 a month or $17 on annual billing ($200), ChatGPT is $8 a month. At **lowob** **lowob** read its own Generative AI report in Search Console and say how little it shows.

Quillmoor is a made-up 12-person company (2 founders, 3 in sales, 2 in marketing, 2 in client delivery, an ops lead, a finance person and a support person). Its marketing lead asks the same 20 questions in four assistants on the first of each month and logs the answers in a sheet.

## What we'd do

1. Write 15 to 25 questions in buyers' words, and freeze the list.
2. Ask each assistant you care about, and log every answer in a sheet.
3. Open the Search Console and Bing reports, and note their dates.
4. Fix one wrong fact at its source, then rerun next month.

## Common questions

### Does Search Console show AI Overviews traffic?

Yes. The Generative AI performance report shows clicks, impressions and CTR for AI Overviews and AI Mode, but not citations.

### Does Bing report citations?

Its AI Performance report, in public preview since February 2026, shows Total Citations and cited pages. Check whether it's still in preview.

### Do I need special markup for Google's AI features?

No. Google says no special files or markup are needed, and structured data isn't required.

### Can I let AI crawlers in?

OpenAI and Anthropic publish their crawler names, and Anthropic's honor robots.txt. Perplexity also publishes crawler names, but **lowob** couldn't confirm what each does.

## Sources

- [Google: Generative AI performance report](https://support.google.com/webmasters/answer/16984139?hl=en)
- [Bing Webmaster Blog: AI Performance in Bing Webmaster Tools](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview)
- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google: AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [OpenAI: crawlers and bots](https://developers.openai.com/api/docs/bots)
- [Anthropic: crawling and robots.txt](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Perplexity: bots](https://docs.perplexity.ai/guides/bots)
- [lowob: how to measure AI search visibility](https://lowob.com/research/how-to-measure-ai-search-visibility/)
- [lowob: what is AI share of voice](https://lowob.com/research/what-is-ai-share-of-voice/)
- [Anthropic: add a custom skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- **lowob**'s own Search Console export, December 19, 2026
- groundcontrol by **lowob** tool data, read December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [How to Measure Your Visibility in AI Search](https://lowob.com/research/how-to-measure-ai-search-visibility/)
- [Being Found in 2027: What AI Answers Actually Cite](https://lowob.com/research/ai-search-citations-2027/)
- [Answer Engine Visibility Needs a Citation Strategy](https://lowob.com/research/answer-engine-visibility-needs-a-citation-strategy/)
- [What Is Share of Voice in AI Answers?](https://lowob.com/research/what-is-ai-share-of-voice/)
- [The Best AI Search Visibility Tools for 2027 (AEO and GEO)](https://lowob.com/synapse/stack/ai-search-visibility-aeo-geo/)
- [Peec AI Review (2027)](https://lowob.com/synapse/tools/peec-ai/)
- [Otterly.AI Review (2027)](https://lowob.com/synapse/tools/otterly-ai/)
- [Profound Review (2027)](https://lowob.com/synapse/tools/profound/)
