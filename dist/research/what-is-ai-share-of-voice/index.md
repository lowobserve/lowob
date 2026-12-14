# What Is Share of Voice in AI Answers?

Source: https://lowob.com/research/what-is-ai-share-of-voice/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Distribution

> Summary: AI share of voice is how often AI assistants name you for your category's questions versus competitors. How to measure it, a prompt set and a report template.

<section id="answer">

**AI share of voice is the share of brand mentions you get when AI assistants answer your category's questions, compared with the competitors you track.** If ChatGPT, Gemini and Google's AI answers name brands 880 times across your prompt set and 132 of those are you, your AI share of voice is 15%.

</section>

**IN SHORT:** It's the old share-of-voice idea applied to AI answers instead of ads or search results. Measure it with a fixed set of real buyer questions, run each one several times per assistant, and count who gets named and who gets cited. Track the trend over many runs, because AI answers change from run to run.

## Key facts

| | |
|---|---|
| What it measures | Your share of brand mentions in AI answers for a set of category prompts |
| Basic formula (Ahrefs) | Responses mentioning your brand ÷ responses mentioning any tracked brand × 100 |
| Mention-share formula (Similarweb) | Your brand mentions ÷ all brand mentions in tracked answers |
| Related metrics | Visibility (share of answers naming you), citation share (share of linked sources that are your URLs) |
| Also called | Share of model (Conductor), Brand Mention Share (Similarweb) |
| Same brand list twice from one prompt | Under 1 in 100 runs (SparkToro and Gumshoe study, reported January 2026) |
| Sampling precision | About ±5 points from one pass; about 20 passes for ±1 point (Gumshoe method, cited by SparkToro, May 2026) |
| Last checked | November 28, 2026 |

## How does AI share of voice work?

AI share of voice counts how often assistants name you when buyers ask about your category, then divides by how often they name anyone you compete with. The hard part is choosing the questions and running enough of them.

There are two common ways to do the division, and they give different numbers, so pick one and keep it:

- **Response share.** Ahrefs defines the basic version as responses that mention your brand, divided by responses that mention any tracked brand, times 100. One answer that names you counts once, however many times you're named in it.
- **Mention share.** Similarweb calls its version Brand Mention Share: your brand mentions divided by all brand mentions across the tracked answers. It counts every brand that appears, including ones you never chose to track.

Ahrefs also offers a weighted version in its Brand Radar tool, which scales each prompt by modeled search demand so a popular question counts more than an obscure one. Ahrefs is clear that those impressions are a modeled estimate. Nobody counted the people who saw an answer.

> **If you already know this:** Conductor uses "share of model" for the same concept, and gives an example of one brand holding 60% for payroll prompts in ChatGPT but 15% for recruitment prompts in Gemini. Report by platform and by topic before you blend anything.

## What's the difference between share of voice, visibility and citations?

They answer three different questions, and you want all three on one page.

| Metric | Question it answers | Formula |
|---|---|---|
| Visibility | How often do assistants name us at all? | Answers naming you ÷ all answers |
| Share of voice | Of all the brand naming going on, how much is ours? | Your mentions ÷ all tracked brand mentions |
| Citation share | How often is our content the linked source? | Your cited URLs ÷ all cited URLs |

Similarweb's example shows why the split matters: in one campaign it reports a brand at 26.72% visibility but 11.87% mention share across 5,018 tracked answers. The brand showed up often, but so did plenty of competitors. Similarweb also separates mentions from citations, noting that an assistant can name a brand without linking its content, or link the content without naming the brand.

The **lowob** view: share of voice is the headline number for leadership, visibility is the one to diagnose with, and citation share tells your content team which pages are doing the work. That last one connects directly to [generative engine optimization](https://lowob.com/research/what-is-generative-engine-optimization/).

## Why do AI answers make this hard to measure?

Because the same prompt rarely gets the same answer twice. In research run by Rand Fishkin of SparkToro and Patrick O'Donnell of Gumshoe.ai (an AI tracking vendor, so treat it as vendor-involved and not peer-reviewed), volunteers ran 12 recommendation prompts through ChatGPT, Claude and Google's AI 2,961 times in late 2025. Search Engine Journal reported:

- Less than a 1 in 100 chance of getting the same brand list twice from ChatGPT or Google's AI.
- The same list in the same order less than 0.1% of the time.
- When 142 people wrote their own prompts for the same need (headphones), the prompts had an average semantic similarity of 0.081, meaning almost no two were phrased alike.
- Even so, Bose, Sony, Sennheiser and Apple appeared in 55% to 77% of 994 headphone answers.

That last point is the useful one. Rank is noise, but how often a brand appears holds up across many prompts and runs. Search Engine Land's write-up makes the same case: position tracking is close to meaningless, while visibility percentage is imperfect but closer to reality. In a May 2026 follow-up, SparkToro said consistency depended more on the category than on the assistant: cloud computing answers were fairly stable, sci-fi novel recommendations were all over the place.

**What this means for you:** never report a single answer, never report a rank, and run each prompt several times per assistant.

## How do you measure AI share of voice?

You need a prompt set, a run plan, a counting rule and a report. This is the method to use.

1. **List your competitors.** Five to eight brands your buyers actually compare you with. More than that and the denominator gets noisy.
2. **Write 30 to 100 prompts** in the buyer's words, grouped by intent (see the sample set below). Use wording from sales calls and support tickets. Your messaging doc speaks your language, which buyers don't use.
3. **Pick assistants.** Start with the two or three your buyers use most. Keep each one separate in the data.
4. **Run each prompt several times.** Per Gumshoe's methodology, as described by SparkToro, one pass supports roughly ±5 points of precision and about 20 passes are needed for ±1 point. For a monthly trend, five runs per prompt per assistant is a sensible floor.
5. **Count with a fixed rule.** For each answer, record every tracked brand named (yes or no), every URL cited, and whether the mention was positive, neutral or negative.
6. **Calculate** visibility, share of voice and citation share, per assistant and per intent group.
7. **Repeat on the same schedule**, with the same prompts, and change the set at most once a quarter so the trend stays comparable.

Doing this by hand works for a baseline. For weekly tracking across hundreds of prompts, a tool saves the labor; the options are compared in AI search visibility tools.

## Sample prompt set

Here's an illustrative set for a made-up company selling an expense management tool to startups. Replace the category and keep the structure.

| Intent group | Example prompts |
|---|---|
| Category discovery | "What's the best expense management software for a 20-person startup?" / "Which corporate cards work well for remote teams?" |
| Problem first | "How do I stop chasing employees for receipts?" / "How should a seed-stage startup handle expense reports?" |
| Comparison | "[Competitor A] vs [Competitor B] for startups" / "Alternatives to [Competitor A]" |
| Criteria | "Expense tools that integrate with QuickBooks and Slack" / "Cheapest expense software with card controls" |
| Brand check | "Is [your brand] good for startups?" / "What do people say about [your brand]'s support?" |
| Buying stage | "What should I ask an expense software vendor before signing?" / "How long does it take to switch expense tools?" |

Weight the set toward the first three groups. Brand-check prompts tell you about sentiment, not share of voice, because your own name is in the question.

## Worked example

![Illustrative bar chart: across 600 AI answers with 880 tracked brand mentions, Competitor A holds 34.1% share of voice, Competitor B 28.4%, Competitor C 22.5% and You 15.0%, while You appear in 22% of answers.](https://lowob.com/research/what-is-ai-share-of-voice/lowob-ai-share-of-voice-example.svg)

Using illustrative numbers: 40 prompts, 3 assistants, 5 runs each gives 600 answers. Across them, tracked brands are named 880 times.

| Brand | Mentions | Share of voice | Visibility |
|---|---|---|---|
| Competitor A | 300 | 34.1% | 50% |
| Competitor B | 250 | 28.4% | 42% |
| Competitor C | 198 | 22.5% | 33% |
| You | 132 | 15.0% | 22% |

You appear in 22% of answers but hold 15% of the conversation, last of four. Next, split by intent group. If you're strong on problem-first prompts and missing from category discovery, assistants know what you do but don't consider you a leading option. That points to third-party coverage and comparison content. More product pages won't help.

## Reporting template

Keep the monthly report to one table plus three lines of commentary.

| Field | This month | Last month | Change | Note |
|---|---|---|---|---|
| Prompts × assistants × runs | 40 × 3 × 5 | 40 × 3 × 5 | Same | Prompt set version 1.2 |
| Share of voice, all assistants | |  | |  |
| Share of voice, by assistant (one row each) | |  | |  |
| Share of voice, by intent group (one row each) | |  | |  |
| Visibility | |  | |  |
| Citation share | |  | | Your top 3 cited URLs |
| Top competitor and their share | |  | |  |
| Negative or inaccurate mentions | |  | | Example answer, date captured |

Commentary lines: what moved, why you think it moved, what you're doing about it. Only call a move real if it holds for two or more periods, which is also Ahrefs's advice for separating trend from run-to-run noise. For tying this to wider brand reporting, see [measuring brand in B2B](https://lowob.com/research/measuring-brand-in-b2b/).

## What **lowob** would do

1. **This week, write 30 prompts** from real buyer language and lock them as version 1.0.
2. **Run a manual baseline** in two assistants, five runs per prompt, and log every brand and cited URL in a spreadsheet.
3. **Calculate all three numbers** (visibility, share of voice, citation share) per assistant.
4. **Find the biggest gap** by intent group, and pick one content or PR move aimed at it.
5. **Decide on a tool** only after the baseline tells you the measurement is worth doing weekly.
6. **Report monthly**, never by rank, and only call trends that hold for two periods.

## Common questions

### What is AI share of voice?

The share of brand mentions in AI answers to your category's questions that belong to you, compared with the competitors you track. If assistants name you 132 times and all tracked brands 880 times, your AI share of voice is 15%.

### How is AI share of voice different from AI visibility?

Visibility is the share of answers that name you at all. Share of voice is your slice of all brand mentions across those answers. You can be visible in 22% of answers and still hold only 15% share of voice if competitors appear more often.

### Is a citation the same as a mention?

No. A mention is the assistant naming your brand. A citation is the assistant linking your page as a source. Track both, because a brand can be named without being cited and cited without being named.

### How many prompts do I need to measure AI share of voice?

Enough to cover the real questions in your category, usually 30 to 100 to start, each run several times. A single pass gives a rough number; per Gumshoe's method, cited by SparkToro, one pass supports about plus or minus 5 points and about 20 passes get to plus or minus 1.

### Should I track my rank in AI answers?

No. The SparkToro and Gumshoe research found the same list in the same order came back about once in a thousand runs, so position is close to random. Track how often you appear across many prompts and runs instead.

### Which AI assistants should I measure?

The ones your buyers use. ChatGPT, Google's AI Overviews and AI Mode, Gemini, Perplexity and Claude are the usual set. Report each one separately before you blend them, because shares differ a lot by platform.

### Can I measure AI share of voice without a tool?

Yes, for a first baseline. Run 30 prompts by hand in two or three assistants, record every brand named, and do the math in a spreadsheet. Move to a tool once you want weekly tracking and more runs.

### What's a good AI share of voice?

There's no universal benchmark. Compare yourself with your direct competitors and with your share of the market. If your AI share of voice is far below your market share, assistants are underrating you and that's the gap to work on.

On the calendar · **groundcontrol**

- Nov 30, 2026 [AWS re:Invent](https://lowob.com/research/ground-control/events/#aws-re-invent) Event

[See every date →](https://lowob.com/research/ground-control/)

## Next move

Write your 30-prompt set today and run it once in ChatGPT by hand. Then read AI search visibility tools to decide whether tracking it weekly is worth paying for.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Ahrefs: AI Share of Voice, what it is and how to measure it (vendor blog, Oct 22, 2026)](https://ahrefs.com/blog/ai-share-of-voice/)
- [Similarweb: What is AI share of voice? (vendor blog, May 10, 2026, updated Sep 22, 2026)](https://aisearch.similarweb.com/blog/ai-share-of-voice/)
- [Conductor Academy: Share of model (vendor explainer)](https://www.conductor.com/academy/share-of-model)
- [Search Engine Journal: AI recommendations change with nearly every query (Jan 30, 2026)](https://www.searchenginejournal.com/ai-recommendations-change-with-nearly-every-query-sparktoro/566242/)
- [Search Engine Land: AI recommendation lists rarely repeat, study](https://searchengineland.com/ai-recommendation-lists-rarely-repeat-study-468076)
- [SparkToro: Office Hours, can you actually track AI visibility? (May 7, 2026)](https://sparktoro.com/blog/office-hours-can-you-actually-track-ai-visibility/)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
