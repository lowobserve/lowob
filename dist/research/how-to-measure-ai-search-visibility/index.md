# How to Measure Your Visibility in AI Search

Source: https://lowob.com/research/how-to-measure-ai-search-visibility/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Distribution

> Summary: Measure AI search visibility with a fixed prompt set run monthly across engines, plus GA4, Search Console and Bing citation data. Templates included.

**To measure AI search visibility, run a fixed set of 30 to 50 buyer prompts every month across the main AI engines, and record whether you're mentioned, cited and recommended.** Then set three free reports beside it: AI referral traffic in GA4 (Google Analytics), Google's AI report in Search Console, and citation counts in Bing Webmaster Tools. The prompts show where you appear. The reports show what it brings.

**IN SHORT:** No single tool shows your AI visibility, so you build the picture from three parts: a prompt panel you control, referral traffic in your analytics, and the first-party citation data that Microsoft and Google publish. Keep the prompts fixed, run them on a schedule, and judge the trend across runs.

## Key facts

|  |  |
| --- | --- |
| Core method | Fixed prompt set, run monthly, same engines, same settings |
| Suggested prompt set size | 30 to 50 prompts (recommended) |
| GA4 AI Assistant channel | Added May 13, 2026; rolled out to most properties by early June 2026 |
| What GA4's AI channel excludes | Google AI Overviews and AI Mode (counted as Organic Search) |
| Google's AI features in Search Console | Their own generative AI performance report: impressions for all sites since August 31, 2026; clicks and click-through rate from December 1, 2026 |
| Bing AI Performance report | Public preview from February 10, 2026; Citation Share added June 16, 2026 |
| AI share of traffic | 0.28% in Ahrefs' tracker for March 2026 and 1.08% of sessions in Conductor's 2025 study; both likely undercount |
| ChatGPT search access | Sites that block OAI-SearchBot won't appear in ChatGPT search answers |

![To measure AI search visibility, run a fixed set of 30 to 50 prompts every month with the same engines and settings, which is lowob's recommendation. GA4's AI Assistant channel, added May 13, 2026, leaves out Google AI Overviews and AI Mode.](https://lowob.com/assets/research/visuals/how-to-measure-ai-search-visibility-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## What does AI search visibility actually mean?

It means how often AI assistants name you, link to you and recommend you when someone asks a question you should be the answer to. You can break that into four measures:

| Measure | Question it answers | How to score it |
| --- | --- | --- |
| **Mention rate** | Does the answer name your brand? | Answers that mention you ÷ all answers |
| **Citation rate** | Does it link to your site as a source? | Answers that cite your domain ÷ all answers |
| **Recommendation rate** | Are you suggested as an option to choose? | Answers that recommend you ÷ answers that recommend anyone |
| **Share of voice** | How often are you named compared with competitors? | Your mentions ÷ all brand mentions in the set |

Mentions and citations are different things, so track both. An assistant can name you without linking, or link to your blog for a definition without ever recommending you.

## How do you build a prompt set?

Write the questions a real buyer would type, since the keywords you'd like to rank for miss how buyers ask. Settle on the wording and then don't change it for at least six months, or you can't compare month to month.

### Prompt set template

| ID | Prompt | Type | Stage | Competitors expected | Target page |
| --- | --- | --- | --- | --- | --- |
| P01 | What is [category]? | Category | Learn | None | Definition page |
| P02 | Best [category] tools for [audience] | Category | Compare | A, B, C | Comparison page |
| P03 | [Your brand] vs [Competitor A] | Comparison | Compare | A | Versus page |
| P04 | How do I fix [problem you solve]? | Problem | Learn | Varies | How-to guide |
| P05 | How much does [category] cost? | Commercial | Decide | A, B | Pricing page |
| P06 | Is [your brand] any good? | Brand | Decide | None | Reviews or case study |
| P07 | Alternatives to [Competitor A] | Comparison | Compare | A, B, C | Alternatives page |

Aim for a mix of about 40% category and problem prompts (where new buyers find you), 40% comparison and commercial prompts (where they choose) and 20% brand prompts (where they check you out). That split is only a starting point, so adjust it to your own data and shift it toward wherever your pipeline is weakest.

**For a more reliable read:** run each prompt in a logged-out or fresh session, note the model and mode (search on or off), and run the panel at least twice. Answers vary from run to run, so a prompt that mentions you in one of two runs is a 50% result. Gumshoe, an AI tracking vendor, puts one pass at about five points either way ([more on sampling](https://lowob.com/research/what-is-ai-share-of-voice/)).

## What should the tracking sheet look like?

Use one row per prompt, per engine, per month, and keep it in a spreadsheet so anyone can audit it.

| Month | Prompt ID | Engine | Mode | Mentioned | Cited | Cited URL | Recommended | Position | Competitors named | Sentiment | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-11 | P02 | ChatGPT | Search on | Y | Y | /compare/ | Y | 2 of 5 | A, B, C | Neutral | Cited old pricing |
| 2026-11 | P02 | Gemini | Default | Y | N |  | N |  | A, C | Neutral |  |
| 2026-11 | P02 | Perplexity | Default | N | N |  | N |  | A, B |  | Cited a review site |

Engines to cover: ChatGPT, Gemini, Perplexity, Microsoft Copilot, and Google Search with AI Overviews or AI Mode. Add Claude or others if your buyers use them.

Then roll it up monthly:

```
mention rate      = prompts where mentioned ÷ prompts run
citation rate     = prompts citing your domain ÷ prompts run
share of voice    = your mentions ÷ (your mentions + competitor mentions)
```

### Worked example (illustrative numbers)

You run 40 prompts across 5 engines: 200 answers. You're mentioned in 62, cited in 31 and recommended in 18. In 90 of the answers, the engine recommended someone. Competitors are mentioned 240 times in total.

- Mention rate: 62 ÷ 200 = 31%
- Citation rate: 31 ÷ 200 = 15.5%
- Share of voice: 62 ÷ (62 + 240) = about 21%
- Recommendation rate: 18 ÷ 90 = 20%

Say that next month you publish a proper comparison page and fix your pricing page. If citation rate moves to 20% while GA4's AI referrals rise, you've got a story you can show a board. If citations rise but visits don't, you're being used as a source without being chosen, and the fix is on the page, so changing the prompt set won't help.

## How do you set up GA4 to track AI referrals?

Use the built-in channel first, then add your own on top, because the built-in one misses traffic.

**Step 1: check the default channel.** Since May 13, 2026, GA4's default channel group includes **AI Assistant**, for traffic from chat tools such as ChatGPT, Gemini, Copilot and Grok. Google's rule assigns sessions with medium "ai-assistant", and GA4 sets that medium when the referrer matches its list of AI assistants. Go to Reports, Acquisition, Traffic acquisition, and look for the AI Assistant row.

**Step 2: know what it misses.** As Search Engine Journal and MarTech report:

- Sessions where the app strips the referrer show up as Direct or Unassigned.
- Some platforms aren't on Google's list and land in Referral. SEJ reported in July 2026 that Perplexity isn't on it and that Claude was dropped by June.
- Sessions before the rollout reached your property sit in Referral.
- Google's own AI Overviews and AI Mode count as Organic Search. They don't appear under AI Assistant.

**Step 3: build a custom channel group.** In Admin, Data display, Channel groups, copy the default group and add a channel called "AI (all)" with the condition Source partially matches regex. Place it above Referral. A suggested starting pattern (review it every quarter):

```
(chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|deepseek\.com|grok\.com|you\.com)
```

Avoid bare words like "google" or "gpt", which catch unrelated traffic.

**Step 4: add landing page and conversions.** Build an exploration with session source, landing page, engaged sessions and your key events. The landing page tells you which content AI tools are sending people to, and that's usually the page you want to improve first.

## What first-party citation data exists?

Google and Microsoft both report on this directly, so use both.

| Source | What you get | What you don't get |
| --- | --- | --- |
| **Google Search Console, generative AI performance report** | Impressions, clicks and click-through rate for AI Overviews and AI Mode together, by page, country, device and date ([Google](https://support.google.com/webmasters/answer/16984139)) | Individual queries; AI Overviews and AI Mode split apart; the Gemini app |
| **Bing Webmaster Tools, AI Performance** | Total citations, average cited pages per day, sample grounding queries (the phrases the AI used to retrieve your page), page-level citations, trends; since June 2026, intents, topics, Citation Share and period comparison | Clicks or traffic from citations; competitor domains; placement in the answer |
| **ChatGPT, Perplexity, Gemini apps** | Nothing first-party for publishers | Everything; use your prompt panel and GA4 |

### How to read Google's AI report

Open Search Console and pick the generative AI performance report from the list of performance reports. Start with pages instead of totals, and if you sort by impressions you'll have the list of pages Google's AI already uses. The ones with plenty of impressions and few clicks are being used as a source without winning the visit.

Then look at two newer pieces Google announced on December 1, 2026 ([Search Engine Roundtable](https://seroundtable.com/google-search-console-generative-ai-data-42650.html)). Query groups bundle searches into themes, and were due to roll out over the following weeks. AI impression share shows how often AI answers for a group linked to you, as a range such as 20% to 40%, for groups with more than 100 impressions. If you don't see them yet, your prompt panel fills the gap.

Bing's Citation Share is the closest thing to a published share-of-voice number: the percentage of citations for a grounding query that went to your site, out of all citations shown for it. Microsoft says plainly that it's observational and not a ranking.

## Is anything blocking you from being cited?

Check access before you measure. OpenAI says sites that opt out of OAI-SearchBot won't be shown in ChatGPT search answers, apart from navigational links, and that's a different bot from GPTBot, which collects training data. If your site blocked every AI crawler when GPTBot arrived in 2023, nobody may have gone back to it, so open your robots.txt and confirm you're only blocking what you mean to block.

## What's a good benchmark?

Right now your own baseline is the only benchmark worth much, because published averages are thin and they disagree. Ahrefs' tracker of 74,752 websites put all AI chatbots at [0.28% of traffic](https://ahrefs.com/blog/ai-chatbot-traffic/) in March 2026, and Ahrefs says AI tools often withhold referral data, so the real share is likely higher. Conductor's 2025 study put AI referrals at [1.08% of sessions](https://lowob.com/research/ai-search-statistics-2026/), nearly four times that. Different sites and different methods give different answers, so neither tells you what's normal for you.

These are the internal targets worth tracking:

- **Citation rate** on your category and comparison prompts, rising quarter over quarter
- **Share of voice** against your three closest competitors
- **AI referral sessions** and their conversion rate against organic search
- **Accuracy**: share of answers that describe your pricing and product correctly

## What lowob would do

1. This week, write 40 buyer prompts using the template above and freeze the wording.
2. Run them twice across five engines, fill in the tracking sheet and average the two runs, and that's your baseline.
3. Check GA4 for the AI Assistant row, then add the custom "AI (all)" channel.
4. Open the generative AI performance report in Search Console and list your ten most-shown pages.
5. Verify your site in Bing Webmaster Tools and open the AI Performance report.
6. Check robots.txt for OAI-SearchBot and other search crawlers.
7. Put a monthly reminder in the calendar and report mention rate, citation rate, share of voice and AI sessions on one slide.

## Common questions

### How do I measure my visibility in AI search?

Run the same fixed set of prompts every month across ChatGPT, Gemini, Perplexity, Copilot and Google's AI features, and record whether you're mentioned, cited and recommended. Pair that with referral traffic from GA4 and citation data from Bing Webmaster Tools.

### Does GA4 track ChatGPT traffic?

Partly. Since May 2026, GA4 has a default AI Assistant channel for traffic from chat tools such as ChatGPT, Gemini and Copilot. It misses visits where the referrer is stripped, which then show as Direct, and some platforms land in Referral, so build a custom channel group as well.

### Is AI Overviews traffic counted as AI traffic in GA4?

No. Google counts AI Overviews and AI Mode traffic as Organic Search in GA4. To see it separately, open the generative AI performance report in Search Console. The same activity is also counted in the main Performance report, under Web.

### Can I see how often AI cites my site?

Partly. Bing Webmaster Tools' AI Performance report shows total citations, cited pages and sample grounding queries for Copilot and Bing's AI summaries, and since June 2026 a Citation Share figure per query. Google's generative AI report shows how often links to your site appeared in AI Overviews and AI Mode, and the clicks they got. ChatGPT and Perplexity offer publishers nothing equivalent.

### How many prompts should I track?

Start with 30 to 50 that a real buyer would type, split across category, comparison, problem and brand questions. That's enough to see a trend and still possible to do by hand, since one pass of 40 prompts across five engines is 200 answers, or most of a working day at two minutes each. Allow a second day for the second pass.

### How much traffic comes from AI search?

Still a small share for most sites. Ahrefs' tracker put all AI chatbots at 0.28% of traffic in March 2026, and Conductor's 2025 study found 1.08% of sessions. Both likely undercount, because AI tools often hide the referrer. Measure your own baseline rather than relying on an average.

### Why do AI answers change from run to run?

The models sample their answers, personalize them, and pull from live search results that change. That's why you track the same prompts monthly and read trends across many prompts, since single answers mislead.

### Does blocking GPTBot stop ChatGPT from citing my site?

No. GPTBot collects training data. OAI-SearchBot is the crawler for ChatGPT search, and OpenAI says sites that opt out of it won't be shown in ChatGPT search answers, apart from navigational links. Check which one your robots.txt blocks.

## Next move

Write and run your 40-prompt baseline this week. To turn it into a single number, read [what AI share of voice is](https://lowob.com/research/what-is-ai-share-of-voice/). To automate the runs, compare the [AI search visibility tools](https://lowob.com/synapse/stack/ai-search-visibility-aeo-geo/). If you'd rather have someone run it and act on it, that's part of [**lowob** VOICE](https://lowob.com/voice/), which starts with a free one-hour call.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Google Analytics Help: default channel group, including AI Assistant (accessed November 2026)](https://support.google.com/analytics/answer/9756891?hl=en)
- [Search Engine Journal: GA4's AI Assistant channel undercounts your AI traffic (Jul 15, 2026)](https://searchenginejournal.com/ga4s-ai-assistant-channel-undercounts-your-ai-traffic-how-to-build-one-that-doesnt/580133)
- [MarTech: GA4 now tracks AI chatbot traffic automatically (May 19, 2026)](https://martech.org/ga4-now-tracks-ai-chatbot-traffic-automatically/)
- [Google Search Central: Google's guide to optimizing for generative AI features on Google Search (updated December 2, 2026; accessed December 14, 2026)](https://developers.google.com/search/docs/appearance/ai-features)
- [Google Search Console Help: Generative AI performance report](https://support.google.com/webmasters/answer/16984139)
- [Search Engine Roundtable: Search Console adds AI clicks, query groups and impression share](https://seroundtable.com/google-search-console-generative-ai-data-42650.html)
- [Bing Webmaster Blog: Introducing AI Performance in Bing Webmaster Tools (Feb 10, 2026)](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview)
- [Bing Search Blog: New AI visibility insights, including Citation Share (Jun 16, 2026)](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare)
- [OpenAI: overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Ahrefs: How to track and analyze AI traffic (updated May 31, 2026)](https://ahrefs.com/blog/track-analyze-ai-traffic)

*Google guide citation updated December 14, 2026; other details last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to Measure Your Visibility in AI Search. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-measure-ai-search-visibility/](https://lowob.com/research/how-to-measure-ai-search-visibility/)

BibTeX

```
@online{lowob2026howtomeasureaisearchvisi,
  author  = {{lowob RESEARCH}},
  title   = {How to Measure Your Visibility in AI Search},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-28},
  url     = {https://lowob.com/research/how-to-measure-ai-search-visibility/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Updated Ahrefs' AI traffic share to its March 2026 tracker figure of 0.28%, and matched the scoring table to the worked example.
- December 23, 2026: Made the baseline advice consistent: run the prompt set twice and average the two.
- Nov 29, 2026: First published.
- Dec 14, 2026: Google source updated to its December 2, 2026 guide.
