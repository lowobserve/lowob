# How AI Companies Should Budget for Inference in 2027

Source: https://lowob.com/research/ai-inference-budget-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Revenue

> Summary: Token prices keep falling while inference spend keeps rising. A task-based 2027 budget model with scenarios, a model retirement buffer and GPU supply risk.

**Budget inference by task, not by token: work out what each task costs, multiply by how many you'll run, then add a growth factor, a buffer for model retirements and a buffer for GPU supply shocks.** Token prices keep falling, but total spend keeps rising because agents use far more tokens per task and teams keep moving to newer models.

**IN SHORT:** Per-token prices fell again in 2026, and enterprise spend still grew more than fivefold. The gap is usage, which means more calls per task, more tasks and a steady drift toward frontier models. A 2027 budget that only assumes cheaper tokens will be wrong. Build it from cost per task, plan for at least one forced model migration and keep a second source of capacity.

## Key facts

|  |  |
| --- | --- |
| Enterprise AI deployment spend | $177B by September 2026, up 5.4x from $33B in 2025 (Menlo Ventures) |
| Blended closed-model token price | Down 24% to $0.70 per million tokens (Menlo Ventures, 2026) |
| Average open-source token price | Down 3.3x to $0.13 per million tokens (Menlo Ventures, 2026) |
| Frontier models' share of tokens | 18% in Q3 2025 to 42% in Q3 2026 (Menlo Ventures) |
| Price decline at fixed capability | 9x to 900x a year depending on benchmark (Epoch AI, Mar 2025) |
| Anthropic retirement notice | At least 60 days for publicly released models |
| OpenAI tier pricing | Batch 50% below Standard; background requests 30% below (up to 2 hours) or 40% below (up to 8 hours); Fast 2x Standard ([OpenAI](https://developers.openai.com/api/docs/pricing.md), December 23, 2026) |
| Nvidia shipment pause | Reported Nov 26, 2026: server shipments to Malaysia, Singapore, Thailand, Indonesia on hold |

## Why does inference spend rise when token prices fall?

Spend rises because usage grows faster than prices drop. If you're new to the mechanics, the explainer on [what AI inference cost is](https://lowob.com/research/what-is-ai-inference-cost/) covers the basics.

Three things are pushing usage up at once. First, agents. Menlo Ventures, which is an investor in Anthropic, reports that agents now generate about 80% of tokens on OpenRouter, around seven times human-driven usage. To picture why, think of an agent calling a model ten times to finish one job a chatbot did in one (that's an illustration, not Menlo's figure). Second, mix shift. The frontier share of tokens more than doubled in a year, from 18% to 42%, because teams tend to move to the newest model instead of staying on the cheap old one. Third, volume, where Menlo puts enterprise deployment spend at $177 billion by September 2026, up from $33 billion.

Meanwhile the price of a fixed level of capability falls fast. Epoch AI's March 2025 analysis found the cost to reach a set benchmark score fell between 9x and 900x a year, though the fastest drops are the most recent and the least certain to last. The catch is in "fixed level." You only bank that saving if you're happy with last year's capability, and most product teams aren't.

> **If you already know this:** the number to watch is cost per finished task. Price per million tokens hides retries and review. Menlo estimates that an agent session on Claude Opus 5.5 blends to about $0.70 per million tokens, which happens to match its average for all closed models. It gets there because cache reads make up about 95% of the tokens, at $0.20 per million against $4 for fresh input, so it only holds if your prompts are built to cache.

## What does a task-based inference budget look like?

It's a short chain of multiplications that you do once per task type. List every task your product runs on a model, such as a support reply, a nightly summary or a coding session, and for each one write down the tokens it uses and the model it runs on.

![Inference budget model](https://lowob.com/research/ai-inference-budget-2027/lowob-inference-budget-model.svg)

1. **Cost per call** = fresh input tokens × input price + cached input tokens × cached price + output tokens × output price.
2. **Cost per task** = cost per call × calls per task × a retry factor (use 1.1 until you've measured it).
3. **Base monthly spend** = cost per task × tasks per month, summed across task types.
4. **2027 run-rate** = base × volume growth × price change.
5. **Budget** = run-rate + retirement buffer + supply buffer.

Keep each task on its own row, so when a price changes or a model retires you change one cell and the plan updates. It also lines up with how you sell, which is what [AI gross margin](https://lowob.com/research/ai-gross-margin-explained/) depends on.

## A worked example

**Illustrative numbers from a made-up company.** Prices are OpenAI's Standard list prices per million tokens, checked again on December 23, 2026: GPT-6.2 Sol at $2.00 input, $0.10 cached input and $10.00 output, and GPT-6.2 Astra at $8.00, $0.40 and $40.00 (GPT-6.3 Astra, the newer model, costs the same). Batch is half of Standard. Input above 272,000 tokens costs more, and every call here stays under that. The retry factor is left out here to keep the math easy to follow.

| Task | Model and tier | Tokens per call | Calls per task | Cost per task | Tasks a month | Monthly cost |
| --- | --- | --- | --- | --- | --- | --- |
| Support reply | GPT-6.2 Sol, Standard | 1,000 fresh, 5,000 cached, 800 out | 3 | $0.0315 | 200,000 | $6,300 |
| Nightly document summary | GPT-6.2 Sol, Batch | 20,000 in, 1,000 out | 1 | $0.025 | 100,000 | $2,500 |
| Coding session | GPT-6.2 Astra, Standard | 20,000 fresh, 180,000 cached, 10,000 out | 1 | $0.632 | 10,000 | $6,320 |
| **Total** |  |  |  |  |  | **$15,120** |

Two things stand out. The coding session is 3% of tasks and 42% of spend, so that's where routing and caching pay off first. And output tokens are about 76% of the cost of the support reply even though input is larger, because output is priced at 5x input on this model. The main lever is sending simple tasks to a cheaper model, and the piece on [model routing](https://lowob.com/research/what-is-model-routing/) covers how.

## What scenarios should a 2027 budget cover?

Cover at least three, because the two inputs that matter (volume and price) can move in opposite directions. The table below starts from the $15,120 monthly base above. The growth and price assumptions are **lowob**'s own, picked to give you a range, so don't read them as a forecast.

| Scenario | Volume by Dec 2027 | Price per task | Run-rate a month | What would cause it |
| --- | --- | --- | --- | --- |
| Low | 1.5x | Down 30% | $15,876 | Slow adoption; you stay on current models and they get cheaper |
| **Base** | **2x** | **Down 20%** | **$24,192** | Steady growth; you upgrade once and cheaper small models absorb simple tasks |
| High | 3x | Flat | $45,360 | Agent features take off, and moving up to newer models uses up the price cuts |

Even the low case doesn't fall, because a 30% price cut doesn't beat 50% more volume. Menlo's data shows the same pattern at market scale, with a 24% drop in blended closed-model prices against a 5.4x jump in spend. Plan your pricing and margins against the base case, and make sure the high case doesn't sink you.

**What the high case leaves out.** It holds the cost per task flat, so it doesn't cover moving everything to a frontier model. In the worked example GPT-6.2 Astra costs four times what Sol does on input, cached input and output, so running the support replies and nightly summaries on it, with the same tokens, would take the monthly bill from $15,120 to $41,520 with no growth at all. Support replies would go to $25,200 and summaries to $10,000, while coding sessions stay at $6,320. That's most of the way to the high case from one model decision, so settle who has to approve an upgrade before you spend long on the growth rate.

## Why add a model retirement buffer?

Because the model you priced could well be retired before the end of 2027, and moving costs money. Anthropic's deprecation page shows the rhythm: Claude Sonnet 4.5 was deprecated on September 30, 2026 and retired on November 30, 2026. Claude Opus 4.5 was deprecated on November 23, 2026 and retires January 22, 2027. Anthropic commits to at least 60 days' notice for public models, and after retirement, requests to the old model fail.

Sixty days is enough to switch, but switching isn't free. You re-test prompts, run old and new side by side, and absorb any price difference. There's one more trap, which is that partner clouds such as Amazon Bedrock and Google Cloud set their own retirement dates, so the same model can retire on different days depending on where you call it.

Tiers and prices retire too. When this page was checked in November, OpenAI's Flex processing guide said Flex, priced about 50% below Standard, was being wound down and wouldn't be added to future models. On December 23, OpenAI's price list didn't offer Flex for GPT-6.2 Sol, GPT-6.2 Astra or GPT-6.3 Astra. It also lists Ultrafast pricing for GPT-6.2 Astra and Sol at 3x Standard through February 28, 2027, then 6x from March 1. If a feature depends on a discount or a premium tier, check its end date.

**How to size it:** for every model in your budget with a retirement date or "not sooner than" date inside 2027, add one month of that task's spend (for side-by-side running) plus a few days of engineering time for re-testing. It's only a rule of thumb, and no standard sets it.

## How should GPU supply risk change the budget?

Treat supply as a risk and set a buffer for it, because nobody can forecast the price. On November 26, 2026, TechCrunch, citing the Wall Street Journal, reported that Nvidia told server makers including Dell and Super Micro to pause shipments to Malaysia, Singapore, Thailand and Indonesia for an unspecified period while it checks partners' compliance with US export rules. The report links it to a Commerce Department move earlier in November closing a route for Chinese companies to use advanced chips remotely in the region. Nvidia hadn't commented in the article.

This only hits you directly if you rent GPUs there, or planned to. If you buy through model APIs, there's no sign yet of price increases from this. The wider lesson is that new capacity can stall for policy reasons on short notice. When capacity is tight, you pay more to get served fast, through premium tiers like OpenAI's Fast mode at 2x Standard, or by failing over to a pricier provider.

**How to size it:** use a supply buffer of 10% to 20% of the run-rate for tasks users wait on, and none for batch work that can slip a day. Again, that's **lowob**'s assumption and not an industry figure.

**Adding it up for the base case.** The base run-rate is $24,192 a month. Support replies and coding sessions are the tasks people wait on, and at the same mix they're $20,192 of that, so a 10% to 20% supply buffer comes to about $2,019 to $4,038 a month. Nightly summaries can slip a day, so they get none. That puts the monthly budget at roughly $26,200 to $28,200 by December 2027. Then if the support reply model gets a retirement date in 2027, set aside one month of that task, about $10,080 at the base rate, plus the engineering days for re-testing.

## Budget checklist

- Every production task is listed with model, tier, tokens per call and calls per task.
- Cached and fresh input tokens are counted separately.
- Each model has its retirement or "not sooner than" date next to it.
- Any scheduled price change (promos, tier changes) is dated.
- Three scenarios, with the high case stress-tested against your pricing.
- A named fallback model and provider for every user-facing task.

## What lowob would do

1. This week, list your top five tasks by volume and measure real tokens per call from your logs, because a guess can miss retries and repeated context.
2. Build the cost-per-task table above in a spreadsheet, one row per task.
3. Move every task that can wait to a batch tier.
4. Check your providers' deprecation pages and write retirement dates next to each model.
5. Set the three scenarios, price your product against the base case and confirm the high case still leaves gross margin.
6. Pick a fallback provider for each user-facing task and test it once a quarter.

## Common questions

### How much should an AI company budget for inference?

Work it out per task, because a percentage guess hides the expensive ones. Multiply the tokens each task uses by the model's prices, multiply by calls per task and monthly task volume, then add a growth factor and two buffers, one for model retirements and one for supply shocks.

### Why does inference spend keep rising if token prices are falling?

Because usage grows faster than prices fall. Menlo Ventures reports blended closed-model token prices fell 24% while enterprise AI deployment spend grew 5.4x, driven by agents that make many calls per task and a shift toward frontier models.

### How fast are LLM prices falling?

It depends on the capability level. Epoch AI found the price of reaching a fixed performance level fell between 9x and 900x a year across benchmarks, but you only get that saving if you stay on the older capability level instead of moving to the newest model.

### What is a model retirement buffer?

Money and time set aside for when a model you depend on is retired and you must move to its replacement. It covers re-testing prompts, running both models side by side and any price difference. Anthropic gives at least 60 days' notice before retiring a public model.

### Does batch processing cut inference costs?

Yes, for work that can wait. OpenAI's Batch tier is priced 50% below Standard on its pricing page. Use it for overnight summaries, enrichment and evaluation runs, and keep it away from anything a user is waiting on. If a job can only wait a few hours, OpenAI also sells background requests at 30% below Standard for up to 2 hours and 40% below for up to 8.

### How does the Nvidia Southeast Asia pause affect inference budgets?

Directly, only if you rent or plan to rent GPUs in Malaysia, Singapore, Thailand or Indonesia. Indirectly, it's a reminder that new capacity can stall for policy reasons, so budget a supply buffer and keep a second provider ready.

### Should I budget by token or by task?

By task. A token price tells you nothing about how many tokens a task burns, and agents can make many model calls per task. Budgeting on cost per task ties the number to the unit you sell, which is what your gross margin depends on.

### What scheduled price changes should I watch in 2027?

Start with your provider's pricing page and look for end dates. OpenAI lists Ultrafast pricing for GPT-6.2 Astra and Sol at 3x Standard through February 28, 2027, then 6x, and its Flex tier isn't offered on its newest models.

## Next move

Pull last month's token logs for your single most expensive task and work out what it costs you per task today. Then read [what AI inference cost is](https://lowob.com/research/what-is-ai-inference-cost/) and [AI gross margin explained](https://lowob.com/research/ai-gross-margin-explained/) to tie it to your pricing.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Menlo Ventures: State of Generative AI in the Enterprise 2026 (Nov 3, 2026; investor research)](https://menlovc.com/wp-content/uploads/2026/11/menlo_ventures_enterprise_ai_report-2026-110326.pdf)
- [HPCwire: Menlo Ventures says enterprise AI spending hits $177B (Nov 3, 2026)](https://www.hpcwire.com/aiwire/2026/11/03/menlo-venturest-enterprise-ai-spending-hits-177b-up-5-4x-in-one-year-as-agents-take-over/)
- [Epoch AI: AI inference price trends (data insight, Mar 12, 2025)](https://epoch.ai/data-insights/ai-inference-price-trends)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing.md)
- [Anthropic: Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations.md)
- [TechCrunch: Nvidia hits pause on chip shipments to Southeast Asia (Nov 26, 2026, citing the WSJ)](https://techcrunch.com/2026/11/26/nvidia-hits-pause-on-chip-shipments-to-southeast-asia/)

*Last checked November 28, 2026, with OpenAI prices checked again December 23, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How AI Companies Should Budget for Inference in 2027. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/ai-inference-budget-2027/](https://lowob.com/research/ai-inference-budget-2027/)

BibTeX

```
@online{lowob2026aiinferencebudget2027,
  author  = {{lowob RESEARCH}},
  title   = {How AI Companies Should Budget for Inference in 2027},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-14},
  url     = {https://lowob.com/research/ai-inference-budget-2027/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Fixed the reason given for the high scenario, and added what moving every task to a frontier model would cost and how the two buffers add up in the base case.
- December 23, 2026: Rechecked OpenAI's prices, added its background request rates, updated what it says about Flex, and explained what Menlo's $0.70 figure measures.
- Nov 29, 2026: First published.
