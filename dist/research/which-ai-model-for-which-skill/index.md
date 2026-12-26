# Which AI model to use for which skill

Source: https://lowob.com/research/which-ai-model-for-which-skill/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: For each of lowob's 60 free AI skills, which model tier to start on and when to step up, with the evidence for each pick and what lowob has not tested yet.

**For most of lowob's 60 skills, a budget or mid-tier model is the right place to start; premium models are worth their cost mainly for long research, coding and multi-step agent work.** Model-to-skill matching is choosing, for each repeatable AI task, the cheapest model tier that does it acceptably, and stepping up only when the task fails. On **lowob**'s map, 30 skills start on budget, 29 on mid and 1 on a private setup, and each one has a step-up tier, all based on dated public evidence. All 60 skills were tested on Claude on December 20, 2026, but no cross-model tests have been run yet, so take every pick below as a starting point and not a result.

**IN SHORT:** Start each task on the cheapest model that might work, and only move up if it doesn't. If the data is sensitive, use a private setup. Every pick on this page is **lowob**'s judgment from public evidence, and it hasn't been tested across models yet.

## Key facts

| Fact | Value | Source |
| --- | --- | --- |
| Skills mapped | 60 across 14 jobs | [groundcontrol skills data](https://lowob.com/research/ground-control/data/skills.json), Dec 20, 2026 |
| Skills needing a person's approval | 22 of 60 | same file, `approval_needed` field |
| Cross-model tests | None yet; every skill was tested by **lowob** on December 20, 2026 | same file, `tested_on` field |
| Start-tier split | Budget 30, Mid 29, Private 1, Premium 0 | **lowob** mapping, this page |
| Step-up tier split | Mid 41, Premium 18, Private 1 | **lowob** mapping, this page |
| Top-tier cost vs budget | Up to 80 times more per token (Fable 5.2 at $8 / $40 vs Haiku 5.5 at $0.10 / $0.50, per 1M tokens) | [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), Dec 20, 2026 |

## What are the four tiers?

When this page says tier, it means a model's price level and not a subscription plan. The models and prices below come from the makers' pricing pages, checked December 20, 2026, and are listed per 1M tokens (input / output). Claude Sonnet 5.6 and Opus 5.6 came out the next day, December 21, at the same prices as the 5.5 models they replaced.

| Tier | Use for | Models to try first | Evidence |
| --- | --- | --- | --- |
| **Budget** | Short, checkable, high-volume work | Claude Haiku 5.5 ($0.10 / $0.50, prompts up to 100K), GPT-6 Luna ($0.10 / $0.50), Gemini 3.5 Flash-Lite ($0.30 / $2.50), DeepSeek Flash ($0.30 / $1.20 at peak), Mistral Small 4 ($0.15 / $0.60) | Price only. Not yet tested by **lowob** on skills |
| **Mid** | Judgment, tone, longer drafts, tool use | Claude Sonnet 5.6 ($2 / $10), GPT-6.2 Sol ($2 / $10), Gemini 4 Hydrogen ($1.50 / $7.50), GPT-6.1 Terra ($1 / $5) | See the current ranking on Artificial Analysis. Not yet tested by **lowob** |
| **Premium** | Hardest reasoning, big codebases, long agent runs | Claude Fable 5.2 or Opus 5.6, GPT-6.3 Astra, Gemini 4 Neon or Carbon | See the current ranking on Artificial Analysis. Arena Agent index on December 20, 2026: Fable 5.2 #1, Astra #2, Neon #4. Not yet tested by **lowob** |
| **Private** | Contracts, client or personal data | A closed model in your own cloud account (Claude on AWS, Google Cloud or Microsoft Foundry; Gemini on Vertex AI) or a self-hosted open model (Qwen4-35B-A3B, gpt-oss) | See [the privacy guide](https://lowob.com/research/best-ai-models-for-privacy-and-self-hosting/) |

Mistral Small 4's price also matches [Mistral's own rate card](https://docs.mistral.ai/inference/pricing), read December 23, 2026. The model names in this table go stale monthly while the tiers don't, which is why this page gives each skill a tier first and then maps the tiers to today's models.

![Which AI model to use for which skill. The five parts of an agent and which ones are used here.](https://lowob.com/assets/research/visuals/which-ai-model-for-which-skill-2.svg)

Which AI model to use for which skill

Text version of this visual

1. Model, used. Tier from this page
2. Instructions, used
3. Skills, used. The **lowob** skill
4. Tools, used
5. Memory, not used

## What rules decide the tier?

**lowob** applies five rules, and the fourth one overrides the first three:

1. **Checkable and high-volume goes to budget.** If a wrong answer is easy to spot (tags, categories, a draft cut to length), start cheap.
2. **Full pieces, analysis and judgment go to mid.** This is **lowob**'s judgment, not a test result. A newsletter, a case study or a metric explanation gets read closely, so a model with a little more range is the better place to start. Short copy you'll edit anyway, such as ad variants or a cold email, starts on budget.
3. **Long sources, multi-step tools and code go to mid, then step up to premium.**
4. **Sensitive data goes to private,** no matter what the task is.
5. **Never skip the person-approves step** the skill names. 22 of the 60 skills require one before anything is sent, published or changed.

Here's a plain example. The `categorize-business-expenses` skill starts on a budget model since each category is easy to check, while the `research-brief-with-citations` skill starts on a mid model and steps up to premium for long, contested topics.

## Which model for each of the 60 skills?

Find your skill and start on the tier shown, then step up only if the skill's own checks fail. Each name links to its skill page. The tiers assume the data isn't sensitive, so check that first with skills like cleaning CRM records, triaging support tickets or triaging an inbox. If yours hold client files or personal data you can't take out, start on a private setup whatever the table says.

| # | Skill | Job | Start on | Step up to | Person approves? |
| --- | --- | --- | --- | --- | --- |
| 01 | [Humanize AI drafts](https://lowob.com/research/ground-control/skills/humanize-ai-drafts/) | Editing and voice | Budget | Mid | no (read and draft only) |
| 02 | [Write in your brand voice](https://lowob.com/research/ground-control/skills/write-in-brand-voice/) | Editing and voice | Budget | Mid | no (read and draft only) |
| 03 | [Fact-check a draft against sources](https://lowob.com/research/ground-control/skills/fact-check-against-sources/) | Editing and voice | Budget | Mid | no (read and draft only) |
| 04 | [Tighten a draft to a word count](https://lowob.com/research/ground-control/skills/tighten-to-length/) | Editing and voice | Budget | Mid | no (read and draft only) |
| 05 | [Build a voice guide from your best writing](https://lowob.com/research/ground-control/skills/build-voice-guide-from-samples/) | Editing and voice | Budget | Mid | no (read and draft only) |
| 06 | [Write a content brief](https://lowob.com/research/ground-control/skills/write-a-content-brief/) | Content writing | Mid | Premium | no (read and draft only) |
| 07 | [Turn one article into five posts](https://lowob.com/research/ground-control/skills/one-article-to-five-posts/) | Content writing | Mid | Premium | yes |
| 08 | [Write a newsletter from rough notes](https://lowob.com/research/ground-control/skills/newsletter-from-notes/) | Content writing | Mid | Premium | yes |
| 09 | [Write a beginner how-to guide](https://lowob.com/research/ground-control/skills/write-a-how-to-guide/) | Content writing | Mid | Premium | no (read and draft only) |
| 10 | [Write an FAQ from real customer questions](https://lowob.com/research/ground-control/skills/faq-from-real-questions/) | Content writing | Mid | Premium | no (read and draft only) |
| 11 | [Write a case study from interview notes](https://lowob.com/research/ground-control/skills/case-study-from-notes/) | Content writing | Mid | Premium | yes |
| 12 | [Cluster Search Console queries](https://lowob.com/research/ground-control/skills/cluster-search-console-queries/) | SEO | Budget | Mid | no (read and draft only) |
| 13 | [Find content gaps against the results page](https://lowob.com/research/ground-control/skills/find-content-gaps-serp/) | SEO | Budget | Mid | no (read and draft only) |
| 14 | [Write schema markup](https://lowob.com/research/ground-control/skills/write-schema-markup/) | SEO | Budget | Mid | yes |
| 15 | [Audit a page's on-page SEO](https://lowob.com/research/ground-control/skills/audit-on-page-seo/) | SEO | Budget | Mid | no (read and draft only) |
| 16 | [Check internal links](https://lowob.com/research/ground-control/skills/check-internal-links/) | SEO | Budget | Mid | yes |
| 17 | [Write meta titles and descriptions](https://lowob.com/research/ground-control/skills/write-meta-titles-descriptions/) | SEO | Budget | Mid | no (read and draft only) |
| 18 | [Refresh a page that's losing traffic](https://lowob.com/research/ground-control/skills/refresh-a-decaying-page/) | SEO | Budget | Mid | no (read and draft only) |
| 19 | [Track AI answer citations](https://lowob.com/research/ground-control/skills/track-ai-answer-citations/) | AI search visibility | Mid | Mid | no (read and draft only) |
| 20 | [Make a page quotable for AI answers](https://lowob.com/research/ground-control/skills/answer-first-rewrite/) | AI search visibility | Mid | Mid | no (read and draft only) |
| 21 | [Check which AI crawlers can read your site](https://lowob.com/research/ground-control/skills/ai-crawler-access-check/) | AI search visibility | Mid | Mid | yes |
| 22 | [Make your brand facts match everywhere](https://lowob.com/research/ground-control/skills/brand-facts-consistency/) | AI search visibility | Mid | Mid | no (read and draft only) |
| 23 | [Build a site change pack from live, with undo copies](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/) | Site and web dev | Mid | Premium | yes |
| 24 | [Map broken URLs to redirects](https://lowob.com/research/ground-control/skills/redirect-map-for-broken-urls/) | Site and web dev | Mid | Premium | yes |
| 25 | [Triage a slow page](https://lowob.com/research/ground-control/skills/page-speed-triage/) | Site and web dev | Mid | Premium | no (read and draft only) |
| 26 | [Run an accessibility quick check](https://lowob.com/research/ground-control/skills/accessibility-quick-check/) | Site and web dev | Mid | Premium | no (read and draft only) |
| 27 | [Check your sitemap and canonicals](https://lowob.com/research/ground-control/skills/sitemap-and-canonical-check/) | Site and web dev | Mid | Premium | yes |
| 28 | [Write ad copy variants that fit the limits](https://lowob.com/research/ground-control/skills/ad-copy-variants/) | Marketing and ads | Budget | Mid | no (read and draft only) |
| 29 | [Read weekly ad performance](https://lowob.com/research/ground-control/skills/weekly-ad-performance-read/) | Marketing and ads | Budget | Mid | yes |
| 30 | [Write a one-page campaign plan](https://lowob.com/research/ground-control/skills/one-page-campaign-plan/) | Marketing and ads | Budget | Mid | yes |
| 31 | [Write a launch email sequence](https://lowob.com/research/ground-control/skills/launch-email-sequence/) | Marketing and ads | Budget | Mid | yes |
| 32 | [Plan a month of social posts](https://lowob.com/research/ground-control/skills/social-calendar-month/) | Marketing and ads | Budget | Mid | yes |
| 33 | [Critique a landing page offer](https://lowob.com/research/ground-control/skills/landing-page-offer-critique/) | Marketing and ads | Budget | Mid | no (read and draft only) |
| 34 | [Research a prospect](https://lowob.com/research/ground-control/skills/research-a-prospect/) | Sales and CRM | Budget | Mid | no (read and draft only) |
| 35 | [Clean CRM records](https://lowob.com/research/ground-control/skills/clean-crm-records/) | Sales and CRM | Budget | Mid | yes |
| 36 | [Write a QBR](https://lowob.com/research/ground-control/skills/write-a-qbr/) | Sales and CRM | Budget | Mid | no (read and draft only) |
| 37 | [Write a cold email worth replying to](https://lowob.com/research/ground-control/skills/cold-email-first-draft/) | Sales and CRM | Budget | Mid | yes |
| 38 | [Turn call notes into a CRM update](https://lowob.com/research/ground-control/skills/call-notes-to-crm-update/) | Sales and CRM | Budget | Mid | yes |
| 39 | [Draft a meeting follow-up](https://lowob.com/research/ground-control/skills/meeting-follow-up-email/) | Sales and CRM | Budget | Mid | yes |
| 40 | [Watch competitors' pricing pages](https://lowob.com/research/ground-control/skills/watch-competitor-pricing/) | Research | Mid | Premium | no (read and draft only) |
| 41 | [Write a research brief with citations](https://lowob.com/research/ground-control/skills/research-brief-with-citations/) | Research | Mid | Premium | no (read and draft only) |
| 42 | [Synthesize customer interviews](https://lowob.com/research/ground-control/skills/customer-interview-synthesis/) | Research | Mid | Premium | no (read and draft only) |
| 43 | [Build a market map](https://lowob.com/research/ground-control/skills/build-a-market-map/) | Research | Mid | Premium | no (read and draft only) |
| 44 | [Pull every number out of a report](https://lowob.com/research/ground-control/skills/extract-numbers-from-a-report/) | Research | Mid | Premium | no (read and draft only) |
| 45 | [Write a weekly analytics summary](https://lowob.com/research/ground-control/skills/weekly-analytics-summary/) | Data and analytics | Mid | Mid | no (read and draft only) |
| 46 | [Explain why a metric changed](https://lowob.com/research/ground-control/skills/explain-a-metric-change/) | Data and analytics | Mid | Mid | no (read and draft only) |
| 47 | [Write a spreadsheet formula and test it](https://lowob.com/research/ground-control/skills/spreadsheet-formula-helper/) | Data and analytics | Mid | Mid | no (read and draft only) |
| 48 | [Code open-text survey responses](https://lowob.com/research/ground-control/skills/code-open-text-responses/) | Data and analytics | Mid | Mid | no (read and draft only) |
| 49 | [Run a monthly subscription audit](https://lowob.com/research/ground-control/skills/monthly-subscription-audit/) | Finance and ops | Budget | Mid | yes |
| 50 | [Categorize business expenses](https://lowob.com/research/ground-control/skills/categorize-business-expenses/) | Finance and ops | Budget | Mid | no (read and draft only) |
| 51 | [Turn a walkthrough into an SOP](https://lowob.com/research/ground-control/skills/write-an-sop/) | Finance and ops | Budget | Mid | no (read and draft only) |
| 52 | [Draft support replies from your help docs](https://lowob.com/research/ground-control/skills/support-reply-drafts/) | Support and community | Budget | Mid | yes |
| 53 | [Write a weekly community digest](https://lowob.com/research/ground-control/skills/weekly-community-digest/) | Support and community | Budget | Mid | yes |
| 54 | [Tag and triage support tickets](https://lowob.com/research/ground-control/skills/triage-support-tickets/) | Support and community | Budget | Mid | no (read and draft only) |
| 55 | [Triage an inbox (drafts only, never sends)](https://lowob.com/research/ground-control/skills/triage-an-inbox/) | Personal productivity | Mid | Mid | yes |
| 56 | [Plan a week from your calendar](https://lowob.com/research/ground-control/skills/plan-week-from-calendar/) | Personal productivity | Mid | Mid | yes |
| 57 | [Prep for a meeting in five minutes](https://lowob.com/research/ground-control/skills/meeting-prep-brief/) | Personal productivity | Mid | Mid | no (read and draft only) |
| 58 | [Write an agent brief](https://lowob.com/research/ground-control/skills/write-an-agent-brief/) | Agents and orchestration | Mid | Premium | no (read and draft only) |
| 59 | [Turn a prompt you keep pasting into a skill](https://lowob.com/research/ground-control/skills/turn-a-prompt-into-a-skill/) | Agents and orchestration | Mid | Premium | no (read and draft only) |
| 60 | [Summarize a contract's key terms](https://lowob.com/research/ground-control/skills/summarize-contract-key-terms/) | Legal and compliance | Private | Private | no (read and draft only) |

## What have we tested, and what haven't we?

**lowob** tested the skills on December 20, 2026, and your output will differ in wording. According to the skills file, the output was recorded by following each skill strictly on its sample input. Those runs say nothing about how other models do.

Nothing else has been tested, so there are no results yet for ChatGPT, Gemini or any open model. The planned test is 10 skills on 8 models with three runs each, and the results will add a `tested_models` list to each skill. Until then, treat the "Start on" column as a starting point.

**lowob** sells no model, so there's no reason to push you up a tier. For now the tiers live in the table on this page, and they haven't been added to the skills data file.

```
"suggested_models": {
  "start_tier": "budget",
  "step_up_tier": "mid",
  "basis": "lowob mapping, 2026-12-20; not yet tested across models",
  "see": "https://lowob.com/research/which-ai-model-for-which-skill/"
},
"tested_models": []
```

## What lowob would do

1. Pick one skill you'd use weekly. Find its tier in the table.
2. Run it on a model of the start tier, three times.
3. If two or more runs fail the skill's own checks, rerun it on the step-up tier and record the model, the date and the result.
4. Write down which model you used, since next month's model may be cheaper.
5. For anything with contracts, client files or personal data, go private first.

**The step-up rule, to copy:** "Run the skill on the start tier 3 times. If 2 or more runs fail the skill's own checks, rerun on the step-up tier. Record the model, date and result."

A skill is a set of instructions and the model is what follows them, so you can run the same skill on many models. Model-to-skill matching also isn't the same thing as model routing, which picks a model for each request automatically.

## Common questions

### Which AI model should I use for my skill?

Start on the tier shown in the table, and only step up if the skill's own checks fail.

### Do lowob's skills work on ChatGPT and Gemini?

They're written so you can paste them into any model, and the skills data lists Claude, ChatGPT and other agent builders under "works in". **lowob** has only tested them on Claude, though.

### Why not always use the best model?

For tasks you can check, the cheapest tier is often good enough, and top tiers cost up to 80 times more per token.

### What's the best AI model for writing a newsletter?

Start on a mid-tier model such as Claude Sonnet 5.6, GPT-6.2 Sol or Gemini 4 Hydrogen. Step up to a premium model if drafts need heavy edits. Not yet tested by **lowob** across models.

### What's the best AI model for categorizing expenses?

Try a budget model such as Claude Haiku 5.5 or GPT-6 Luna, because each category is easy to check, and keep a person reviewing the result.

### Which model for contract summaries?

Use one that runs where your data is allowed to go, which means a closed model in your own cloud account or a self-hosted open model. This is general information, not legal advice.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Try one skill you'd use every week on its starting tier, three times, and note how many runs fail its own checks. If two or more fail and the step-up tier doesn't fix it, bring the runs to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-which-ai-model-for-which-skill) Starts with a free one-hour consultation.

## Sources

- [groundcontrol skills data (skills.json)](https://lowob.com/research/ground-control/data/skills.json), built Dec 20, 2026
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [Google Gemini API pricing](https://aistudio.google.com/docs/pricing)
- [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)
- [Artificial Analysis](https://artificialanalysis.ai/), read Dec 20, 2026
- Related on **lowob**: [What AI agents can do, task directory](https://lowob.com/research/what-ai-agents-can-do-task-directory/), [What is model routing?](https://lowob.com/research/what-is-model-routing/), [How to compare two AI models on your own tasks](https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/), [groundcontrol](https://lowob.com/research/ground-control/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Which AI model to use for which skill. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/which-ai-model-for-which-skill/](https://lowob.com/research/which-ai-model-for-which-skill/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 24, 2026: Clarified that the tiers assume data that isn't sensitive, and that client or personal data goes to a private setup first.
- December 23, 2026: Corrected where the skill tiers are kept, matched the tier rules to the table, and noted that Sonnet 5.6 and Opus 5.6 came out on December 21 at the 5.5 prices.
- December 20, 2026: First published.
