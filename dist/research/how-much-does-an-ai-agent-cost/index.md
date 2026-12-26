# How Much Does an AI Agent Cost? Build, Buy and Run Costs for 2027 Budgets

Source: https://lowob.com/research/how-much-does-an-ai-agent-cost/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Revenue

> Summary: An AI agent costs from $0.10 per action to $550 or more per user a month to buy, on December 2026 list prices. What building, running and review add.

An AI agent costs from about $0.10 per action to $550 or more per user per month to buy, on Salesforce's list prices checked December 23, 2026. Running your own can cost tens of dollars a month in tokens, plus far more in human review ($39 and $1,000 in the example below). The price on the page is rarely the largest cost, so budget on cost per successful task, with review time included.

This page prices one agent. **lowob**'s pricing hub, [Seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/), covers the choice of pricing model (seats, usage or outcomes), and [what AI inference cost is](https://lowob.com/research/what-is-ai-inference-cost/) covers the token arithmetic. The question here is narrower, which is what one agent will cost you a month, bought or built.

## How much does an AI agent cost per month?

For a team handling 2,000 conversations a month, Salesforce's published units put a bought agent at $800 to $4,000 a month, before review time. The table below shows the unit prices that drive that range.

| Product | Billing unit | Published price | Source and date checked |
| --- | --- | --- | --- |
| Salesforce Agentforce add-ons (Sales, Service, Field Service, Operations) | Per user per month, unmetered employee use | $150; Industries add-ons $175 | Salesforce pricing page, December 23, 2026 |
| Salesforce Agentforce Max Edition | Per user per month, with credits | From $550, including 2.75 million Flex Credits per org per year | Salesforce pricing page, December 23, 2026 |
| Salesforce Flex Credits | Per action | $500 per 100,000 credits; 20 credits per action, 30 per voice action | Salesforce pricing page, December 23, 2026 |
| Salesforce Conversations | Per conversation | $2 | Salesforce pricing page, December 23, 2026 |
| Fin (formerly Intercom, now part of Salesforce) | Per outcome | $0.99, or $1.99 per Fin Voice outcome | Fin help center, December 23, 2026 |
| Microsoft Copilot Studio | Credit capacity pack | $200 per pack of 25,000 Copilot Credits per month | Microsoft Copilot Studio pricing page, November 16, 2026 |
| Anthropic Claude Managed Agents | Session runtime, plus tokens | $0.08 per session-hour while running | Anthropic API pricing page, December 23, 2026 |

On Salesforce's own rates, 20 credits at $0.005 each works out to $0.10 per action, and 30 credits to $0.15 per voice action. So an agent that handles 2,000 support conversations a month would cost $4,000 at $2 a conversation, or $800 under Flex Credits if each conversation takes four actions. Salesforce's page also says Flex Credits and Conversations "will not be supported in the same org", so each org has to pick one.

Per-outcome pricing can come in lower at the same volume, because you only pay when the agent finishes the job. If it resolves half of those 2,000 conversations, Fin at $0.99 comes to $990 a month and HubSpot's Customer Agent, at about $0.50 per resolved conversation, comes to about $500, both before seats. The better the agent gets, the more of that advantage you give back, since at a 90% resolution rate Fin would cost $1,782. So ask for the resolution rate at a company like yours before you compare units, and check [what Fin counts as an outcome](https://lowob.com/research/fin-ai-agent-pricing/) and [how per-resolution pricing compares with seats](https://lowob.com/research/per-resolution-vs-per-seat-ai-support-pricing/).

## What does it cost to run an AI agent you build yourself?

If you build your own, the model bill is usually small but the review bill isn't. The example below is illustrative and uses Anthropic's list prices, checked again on December 23, 2026. Claude Sonnet 5.6 [replaced Sonnet 5.5](https://lowob.com/research/claude-sonnet-5-5/) on December 21 at the same price, so the numbers hold for both at the same token counts, though 5.6 can use more tokens per job.

Say you have a follow-up drafting agent that runs 500 times a month, takes 8 model steps per run, reads 10,000 input tokens per step (8,000 of them cached instructions and account history) and writes 500 output tokens. A person spends 3 minutes checking each draft, at an assumed $40 an hour.

| Line | Claude Sonnet 5.5 (November 2026 model) | Claude Haiku 5.5 |
| --- | --- | --- |
| Input, uncached (2,000 tokens a step) | $0.0040 per step at $2 per million | $0.0002 per step at $0.10 per million |
| Input, cached (8,000 tokens a step) | $0.0008 per step at $0.10 per million | $0.00008 per step at $0.01 per million |
| Output (500 tokens a step) | $0.0050 per step at $10 per million | $0.00025 per step at $0.50 per million |
| Model cost per run (8 steps) | $0.078 | $0.004 |
| Model cost per month (500 runs) | $39.20 | $2.12 |
| Review per month (500 runs, 3 minutes, $40 an hour) | $1,000 | $1,000 |
| Cost per successful run, if 80% are usable | $2.60 | $2.51 |

Three things follow from this. Review costs about 25 times the Sonnet token bill, so cutting review time matters more than switching model. The smaller model is about 18 times cheaper on tokens, but it's only worth it if it passes the same accuracy test. And you divide by successful runs, because a draft nobody can send still costs money. The example leaves out cache-write charges and the 286 to 406 system tokens Anthropic adds when tools are used, which are both small at this volume.

## What does it cost to build an AI agent?

Building an agent is mostly engineering time, and you keep paying for it, because model choice, prompts, tool connections, guardrails, logging and evaluation all need maintenance as models and vendor APIs change. **lowob** doesn't publish a build figure, since it depends on your team's rates and scope. You can estimate yours as build hours plus monthly upkeep hours, times your hourly rate. The more useful question is how many hours a month the agent will need after launch, so price those alongside the tokens.

**lowob**'s view is that most mid-size firms are better off buying or configuring, and the [build vs buy guide](https://lowob.com/research/build-vs-buy-ai-agents/) sets out the options. Whichever way you go, budget for the whole cost and not only the token line. In June 2025 Gartner predicted, as reported by Reuters, that more than 40% of agentic AI projects will be canceled by the end of 2027 because of "escalating costs and unclear business value".

## What hidden costs should you budget for?

The costs that surprise buyers are the ones that grow with how the agent behaves, not with headcount.

| Hidden cost | Why it grows | Evidence, with date |
| --- | --- | --- |
| Token growth from agent loops | Each step re-reads instructions, tools and history | Anthropic, June 2025: agents about 4 times the tokens of chat, multi-agent systems about 15 times |
| Tool charges | Search and runtime are billed beside tokens | Anthropic lists web search at $10 per 1,000 searches, December 23, 2026 |
| Unused prepaid credits | Commitments sized before usage is known | Salesforce: unused Flex Credits do not roll over, December 23, 2026 |
| Metered custom agents | Agents billed outside the seat | Microsoft lists organization-built custom agents as metered, November 16, 2026 |
| Human review | Every unchecked error costs more later | **lowob**'s illustrative example above: 96% of monthly cost |
| Failed runs | You pay for every attempt, whether it works or fails | Divide by successful runs only |

Put a spend cap on each agent before it goes live. An [LLM gateway](https://lowob.com/research/what-is-an-llm-gateway/) can enforce a cap for each agent, and if you want to save on input tokens, [prompt caching](https://lowob.com/research/what-is-prompt-caching/) is usually the quickest way.

## How do you estimate an AI agent's cost before you buy?

Multiply runs by steps by tokens or actions per step, add review time, and divide by expected successful runs.

Then ask each vendor for the billable event in one sentence, a sample month of usage from a customer your size, and what happens to the bill if your volume doubles. Before you commit to a prepaid amount, run 30 real cases through a trial.

## What lowob would do

- **The list price is rarely the largest line.** You'll usually spend more on review time, retries and engineering hours than on tokens.
- **Units are not comparable.** Convert actions, credits and conversations into cost per successful task.
- **Model choice changes tokens, but review costs stay the same.** A cheaper model only helps if it passes the same quality bar.
- **Cap every agent.** Set a monthly spend limit before launch, so it's in place ahead of the first invoice.

## Common questions

### How much does an AI agent cost per month?

Expect hundreds to a few thousand dollars a month for a team handling a few thousand conversations, before the cost of people reviewing the agent's work. On list prices checked December 23, 2026, Salesforce charges $2 per conversation, $0.10 per action under Flex Credits, or $150 per user per month for add-ons. Fin, formerly Intercom, charges $0.99 per outcome, or $1.99 for a voice outcome.

### How much does it cost to run an AI agent on an API?

Multiply tokens per step by steps per run, runs per month and the provider's per-million price. In **lowob**'s illustrative example, 500 runs a month cost $39.20 on Claude Sonnet 5.5 and $2.12 on Claude Haiku 5.5 at Anthropic's list prices, checked December 23, 2026. Review time added $1,000, far more than either token bill.

### Is it cheaper to build or buy an AI agent?

**lowob**'s view is that buying or configuring is usually cheaper for firms of 20 to 500 people, once you count engineering and maintenance hours. Building gives you control of the logic and data, but it adds recurring work as models and APIs change. Compare both on cost per successful task, including review, over twelve months and not just on the first invoice.

### What are the hidden costs of AI agents?

They include token growth from multi-step loops, tools billed separately such as web search, prepaid credits that expire unused, metered custom agents outside the seat price, failed runs and, often largest of all, human review. Anthropic reported in June 2025 that agents use about 4 times the tokens of chat, so don't budget an agent from your chat usage.

## In the news

- November 23, 2026 · Accel [Marlowe Raises $277 Million Seed Round for Multi-Chip Inference Infrastructure](https://lowob.com/news/marlowe-inference-workload-economics/) Accel led a $277 million seed round in Marlowe, which matches chip types to inference workloads. Buyers should price cost per accepted output. Chip-hours tell them little.
- November 9, 2026 · Anthropic [Anthropic Releases Claude Fable 5.2 at $8 In and $40 Out. Budget Escalation as Its Own Line](https://lowob.com/news/claude-fable-5-2-escalation-budget/) Anthropic launched Claude Fable 5.2 and Mythos 5.2 with $8 input and $40 output per million tokens. Use premium models for hard cases and price the escalation.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources and notes

- [Salesforce, Salesforce completes acquisition of Fin](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/), September 10, 2026. Vendor press release; Fin is the former Intercom.
- [Salesforce, Agentforce pricing](https://www.salesforce.com/agentforce/pricing/), accessed December 23, 2026. Vendor pricing page; Salesforce states it is for information and subject to change.
- [Salesforce, Agentforce flexible pricing announcement](https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/), May 15, 2025. Vendor press release; origin of the 20-credits-per-action rate.
- [Intercom, Pricing](https://www.intercom.com/pricing), accessed November 16, 2026. Vendor pricing page.
- [Fin help center, Fin outcomes](https://www.intercom.com/help/en/articles/8205718), accessed December 23, 2026. Vendor help page and source of the $0.99 and $1.99 prices.
- [Microsoft, Copilot Studio plans and pricing](https://www.microsoft.com/en-us/copilot/pricing/copilot-studio), accessed November 16, 2026. Vendor pricing page; per-feature credit rates not shown.
- [Microsoft, Microsoft 365 Copilot plans and pricing](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing), accessed November 16, 2026. Vendor pricing page; source of the metered custom agents note.
- [Anthropic, Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing), accessed December 23, 2026. Vendor list prices; change often.
- [Anthropic, How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system), June 13, 2025. Vendor engineering report on its own system.
- [Reuters via The Star, Over 40% of agentic AI projects will be scrapped by 2027, Gartner says](https://www.thestar.com.my/tech/tech-news/2025/06/25/over-40-of-agentic-ai-projects-will-be-scrapped-by-2027-gartner-says), June 25, 2025. News report of an analyst prediction.
- The worked example is **lowob**'s illustration; runs, steps, token counts, review time and the hourly rate are assumptions.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How Much Does an AI Agent Cost? Build, Buy and Run Costs for 2027 Budgets. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/how-much-does-an-ai-agent-cost/](https://lowob.com/research/how-much-does-an-ai-agent-cost/)

BibTeX

```
@online{lowob2026howmuchdoesanaiagentcost,
  author  = {{lowob RESEARCH}},
  title   = {How Much Does an AI Agent Cost? Build, Buy and Run Costs for 2027 Budgets},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-12-13},
  url     = {https://lowob.com/research/how-much-does-an-ai-agent-cost/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Updated Fin's price to $0.99 per outcome and $1.99 per voice outcome, and added what Fin and HubSpot would cost at the same 2,000 conversations.
- December 23, 2026: Rechecked Salesforce and Anthropic list prices on December 23, 2026, with no price changes, and noted that Salesforce completed its purchase of Fin on September 10, 2026.
- December 13, 2026: Salesforce per-user add-ons corrected from $125 to $150 a month and Industries add-ons from $150 to $175, per Salesforce's pricing page checked December 13, 2026. The worked costs use Flex Credits and conversations and are unchanged.

Nov 16, 2026: First published.

## Next move

Pick the agent you're closest to buying or building and write down runs per month, steps per run and minutes of review per run. Price it on two vendors' published units and one API model, then divide each total by the runs you expect to be usable.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
