# How to Price an AI Product: A Decision Tree, a Margin Model and Real Pricing Pages

Source: https://lowob.com/research/how-to-price-an-ai-product/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-16
Function: Revenue
Research checked: 2026-11-28

> Summary: How to price an AI product in seven steps: cost per task, a seat, usage, outcome or hybrid decision tree, a gross-margin worked example and real pricing pages.

<section id="answer">

**To price an AI product, measure what one finished task costs you to serve, pick a billing unit that grows with customer value, and set the price between that cost and the buyer's next best alternative.** Then choose seat, usage, outcome or hybrid pricing with the decision tree below, check margin on your heaviest users, and test on new customers first.

</section>

**IN SHORT:** AI pricing breaks the old software habit of near-zero cost per user, because every task burns model time and often human review. Start from cost per task, not from a competitor's price. Most teams land on a hybrid of a fixed fee plus a variable part, and the hard work is making that one sentence a buyer can repeat.

## Key facts

| | |
| --- | --- |
| Companies using hybrid pricing | 37%, up from 25% a year earlier (Poyar, 230+ companies, May 2026) |
| Median AI gross margin target | About 50% (Poyar, May 2026); 12% of companies aim for 80% or more |
| Average AI product gross margin | 45% in 2025, projected 53% in 2026 (ICONIQ, July 2026) |
| Pricing models blended per AI company | 1.7 on average (ICONIQ, July 2026) |
| Companies that changed pricing or packaging | Three in four, in the year to May 2026 (Poyar) |
| Top factor in AI pricing decisions | Internal costs and margins, ranked first by 54% (Poyar) |
| Public outcome prices | Fin $0.99 per outcome ($1.99 voice); Agentforce $2 per conversation |
| Last checked | November 28, 2026 |

## What are the steps to price an AI product?

There are seven steps, and the order matters: a price set before you know the cost is a guess.

| Step | What you do |
| --- | --- |
| 1. Cost per task | Measure what one completed task costs to serve, including human review |
| 2. Value metric | Pick one billing unit that grows as the customer gets more value |
| 3. Next best alternative | Put a dollar value on what the buyer would do without you |
| 4. Price band | Set a list price between cost floor and value ceiling, with a margin floor |
| 5. Packaging | Decide what's fixed, what's variable and what's included |
| 6. Margin check | Run the price against your real usage distribution, by segment |
| 7. Test | Write a hypothesis and a stop rule, then try it on new customers |

## Why start with cost per task?

Because AI has a real cost every time it runs, and that cost is uneven across customers. Classic software costs almost nothing to serve one more user. An AI product pays for tokens, tool calls, retrieval and, very often, a person checking the output.

Cost per task is model tokens (with retries), tools and retrieval, infrastructure, and human review or correction, divided by tasks completed. Human time is the line teams forget, and it's often the largest. Count completed tasks, not attempts: a task retried three times costs four runs.

**If you already know this:** the number that breaks your model isn't the average, it's the tail. Poyar's own estimate (from experience, not survey data) is that the top 10% of power users drive more than 70% of token consumption. Price on the median and the tail will eat your margin.

## Seat, usage, outcome or hybrid? A decision tree

Answer three questions in order and stop at the first yes.

```
1. Can you count a finished result that the buyer agrees is worth paying for,
   and can you prove your product produced it?
      Yes -> Outcome pricing (usually with a platform fee: hybrid)
      No  -> go to 2

2. Does your cost per customer swing widely with how much they use it,
   or does value come from volume (documents, calls, runs)?
      Yes -> Usage or credit pricing (usually with a platform fee: hybrid)
      No  -> go to 3

3. Is the value tied to a named person using the product most days,
   with usage fairly even across people?
      Yes -> Seat pricing, with a usage allowance and a fair-use cap
      No  -> Platform fee plus usage: the default hybrid
```

| Model | Bill on | Works when | Breaks when |
| --- | --- | --- | --- |
| [Seat](https://lowob.com/research/what-is-seat-based-pricing-for-ai/) | Users per month | People use it daily, usage is even, buyers budget per head | A few heavy users cost more than their seat; agents replace the people you charge for |
| [Usage or credits](https://lowob.com/research/what-is-usage-based-pricing-for-ai/) | Tokens, runs, documents, credits | Cost and value both scale with volume | Buyers can't forecast the bill and slow adoption to control it |
| [Outcome](https://lowob.com/research/what-is-outcome-based-pricing-for-ai/) | Resolved tickets, booked meetings, finished tasks | The result is countable, attributable and trusted by both sides | You and the buyer disagree on what counts |
| [Hybrid](https://lowob.com/research/what-is-hybrid-pricing-for-ai/) | A fixed fee plus one variable unit | Most AI products past their first customers | It takes more than one sentence to explain |

The data says hybrid is where most people end up. Poyar found 37% of companies on hybrid models, up from 25% the year before, and 29% now let customers choose among models (up from 21%). ICONIQ found the average AI company blends 1.7 pricing models. Metronome's review of 50+ AI pricing models describes single-track pricing as the minority.

The three common hybrid shapes, each as the one sentence a buyer should be able to repeat:

- **Seat plus usage allowance:** "$X per user per month, including Y tasks; extra tasks at $Z each." Fits daily human use with occasional heavy work.
- **Platform fee plus credits:** "$X per month, plus credits at $Z per thousand." Fits agents whose volume changes month to month.
- **Platform fee plus outcome fee:** "$X per month, plus $Z per resolved conversation." Fits countable results the buyer trusts.

## What does the gross margin look like? A worked example

Gross margin is revenue minus the cost of serving it, divided by revenue. Here's how a seat price and a hybrid price behave on the same product. **All numbers below are illustrative, not from a real company.**

A product drafts research memos. Per completed memo:

| Cost line | Per memo |
| --- | --- |
| Model tokens, including retries | $0.08 |
| Retrieval and tool calls | $0.02 |
| Human review: 10% of memos, 4 minutes each at a $60 an hour loaded cost ($4.00 per reviewed memo) | $0.40 |
| **Cost per task** | **$0.50** |

Review costs five times the model here, which is why cost per task beats token cost as a starting point.

Option A is a flat seat at $50 per user per month. Option B is a hybrid: $40 per user per month including 50 memos, then $1.00 per extra memo.

| User type | Memos a month | Cost to serve | A: revenue | A: margin | B: revenue | B: margin |
| --- | --- | --- | --- | --- | --- | --- |
| Light | 20 | $10 | $50 | 80% | $40 | 75% |
| Typical | 60 | $30 | $50 | 40% | $50 | 40% |
| Heavy | 200 | $100 | $50 | -100% | $190 | 47% |

The light and typical users barely notice the change. The heavy user goes from losing you $50 a month to earning you $90. Now blend it: if your customer base is 50% light, 40% typical and 10% heavy, Option A earns $50 per user against $27 of cost (46% margin), and Option B earns $59 against the same $27 (about 54%). Same product, same costs, different packaging.

Before you trust a model like this, run it on 90 days of your real task counts per account. And don't bank on falling model prices: ICONIQ reports two thirds of companies saw per-query unit economics improve, but agentic features can multiply tasks per request.

## What do real AI pricing pages look like?

Public pricing pages are the best free research you'll get. From the vendors' own pages, as of November 28, 2026:

| Vendor and product | Model | Published price | What it teaches |
| --- | --- | --- | --- |
| Fin AI Agent | Outcome | $0.99 per outcome; Fin Voice $1.99. At most once per conversation; nothing if Fin can't answer or act | Outcome pricing needs a sharp definition and a no-charge rule |
| Salesforce Agentforce | Conversation, credits or user | $2 per conversation; Flex Credits $500 per 100,000; add-ons $125 per user per month; Agentforce 1 Editions from $550 per user per month | Offer several models and let the buyer choose; unused Flex Credits don't roll over |
| Microsoft 365 Copilot Business | Seat add-on | $21 per user per month list on a yearly plan; $18 as a first-year promotion that ends December 31, 2026; $25.20 on monthly billing | Basic Copilot Chat is included; heavier AI is sold on top |
| Claude Team (Anthropic) | Seat with usage tiers | Standard $20 per seat per month annually ($25 monthly); Premium $100 annually ($125 monthly) with 5x the usage of standard | Two seat prices separated by usage, not features |
| Google Workspace | Bundled | Gemini included in Business and Enterprise plans from January 15, 2025; Google's example: $32 per user with the add-on became $14 | When AI is table stakes, the add-on folds into the base price |

A note on Fin: it's the company formerly called Intercom. Salesforce agreed on June 15, 2026 to buy it for about $3.6 billion and completed the deal on September 10, 2026. Fin now sits inside Salesforce's AI Labs. The prices above are still the ones on Intercom's pricing page, but expect them to move as Salesforce folds Fin into its own packaging.

For a deeper read of how agent vendors package all this, see our [AI agent pricing teardown](https://lowob.com/research/ai-agent-pricing-teardown-2026/) and the numbers in [AI pricing statistics 2026](https://lowob.com/research/ai-pricing-statistics-2026/).

## How do you set the price level?

Set it between your cost floor and the buyer's next best alternative, closer to the alternative when you can prove the value. The alternative is whatever the buyer would do without you: hire a contractor, use a cheaper tool, or do nothing.

- **Floor:** cost per task divided by (1 minus your margin floor). At $0.50 and a 50% floor, that's $1.00.
- **Ceiling:** what the alternative costs per task. If a contractor charges $15 a memo (illustrative), you have room.
- **List price:** in between, well below the ceiling so the saving is obvious.

If the floor sits above the ceiling, pricing can't save you. Fix cost first: cache more, route easy tasks to cheaper models, or cut review time.

## Should you charge for AI separately or include it?

Charge separately when the AI does work the customer would otherwise pay a person or another tool to do, and when cost varies a lot by customer. Include it when it mainly keeps the core product competitive. Microsoft includes Copilot Chat with eligible plans but sells Copilot Business on top; Google folded Gemini into Workspace and nudged the base price up instead. And since Poyar found 70% of companies say AI spend comes from technology or software budgets, you're usually competing for the same software line, not a new one.

## How do you test a new AI price?

Test on new customers first, with a written hypothesis and a stop rule; existing customers on a working contract are not your lab.

- [ ] Hypothesis with a target, for example win rate within 5 points and new-account margin above 50% (set your own)
- [ ] New deals only, for a fixed window
- [ ] Track win rate, time to close, first-90-day usage and margin by account
- [ ] Stop rule and review date written down before you start

See [pricing experiments in B2B](https://lowob.com/research/pricing-experiments-in-b2b/) for test designs.

## What we'd do

1. This week, calculate cost per completed task for your top three use cases, including human review time.
2. Pull 90 days of usage per account and find what your top 10% of users cost to serve.
3. Run your product through the decision tree and write your price as one sentence.
4. Rebuild the margin table above with your own numbers for light, typical and heavy users.
5. Launch the new price to new customers only, with a stop rule and a review date.

## Common questions

**How do you price an AI product?**
Measure what one finished task costs you to serve, pick a billing unit that grows with the customer's value, price between your cost floor and the buyer's next best alternative, check margin on your heaviest users, then test on new customers with a written stop rule.

**What is a good gross margin for an AI product?**
There's no fixed number, but the benchmarks cluster around 45 to 55%. ICONIQ reports AI product gross margins averaged 45% in 2025 and are projected at 53% for 2026, and Kyle Poyar's 2026 survey found a median target of about 50%.

**Should AI features be priced separately?**
Charge separately when the AI does work a customer would otherwise pay a person or another tool to do, and when its cost varies a lot by customer. Include it when it mainly protects the core product. Microsoft and Google have both moved basic AI into the base plan while selling heavier AI on top.

**What is hybrid pricing for AI?**
A price with a fixed part and a variable part, such as a seat with a usage allowance, a platform fee with credits, or a platform fee with a per-outcome charge. Poyar's survey found 37% of companies use hybrid models, up from 25% a year earlier.

**Should I use seat, usage or outcome pricing?**
Use seats when a person uses the product daily and usage is fairly even. Use usage or credits when cost per customer swings widely. Use outcomes when you can count a finished result the buyer trusts. Most AI products end up combining two of these.

**How do I calculate cost per task for an AI product?**
Add model and token costs, retrieval and tool calls, infrastructure, and the human time spent reviewing or fixing output, then divide by the number of tasks completed. Human review is often the biggest line, so don't leave it out.

**What does outcome pricing for AI cost today?**
Public examples sit around $1 to $2 per result. Fin charges $0.99 per outcome and $1.99 per voice outcome, at most once per conversation. Salesforce Agentforce lists $2 per conversation.

**Will falling model prices fix my AI margins?**
Not on their own. ICONIQ found two thirds of companies saw per-query unit economics improve, but agentic features can multiply the work behind each request. Model your margin at today's costs and treat price drops as upside.

## Next move

Work out your cost per completed task this week, then read [what hybrid pricing for AI looks like](https://lowob.com/research/what-is-hybrid-pricing-for-ai/) and compare your sentence to the vendors in our [AI agent pricing teardown](https://lowob.com/research/ai-agent-pricing-teardown-2026/).

## Changelog

- 2026-11-28: Edited and fact-checked before launch: rechecked all vendor prices and survey figures against sources; updated the Fin note (Salesforce completed the acquisition on September 10, 2026) and added the completion release as a source; flagged that the Microsoft Copilot Business promotion ends December 31, 2026; added Fin Voice pricing; added two Common questions to reach eight; added visual direction.
- 2026-11-28: Added a seat, usage, outcome and hybrid decision tree; a gross-margin worked example comparing seat and hybrid packaging; a pricing-page table (Fin, Intercom seats, Agentforce, Microsoft, Claude, Google); updated Microsoft Copilot Business to show the 2026 promotional price; added ICONIQ and Poyar figures on pricing-model mix; expanded Common questions; linked the pricing statistics page and agent pricing teardown.
- 2026-11-16: Prices checked.

## Sources

- [Kyle Poyar, Growth Unhinged: The state of B2B monetization in 2026 (May 13, 2026)](https://growthunhinged.com/p/the-state-of-b2b-monetization-in-2026)
- [ICONIQ: 2026 State of AI Report (July 2026)](https://iconiq.com/growth/reports/state-of-ai-2026)
- [Metronome: 2026 trends from cataloging 50+ AI pricing models (April 2, 2026)](https://metronome.com/blog/2026-trends-from-cataloging-50-ai-pricing-models)
- [Intercom: Pricing](https://www.intercom.com/pricing)
- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Salesforce: Salesforce signs definitive agreement to acquire Fin (June 15, 2026)](https://www.salesforce.com/news/press-releases/2026/06/15/salesforce-signs-definitive-agreement-to-acquire-fin/)
- [Salesforce: Salesforce completes acquisition of Fin (September 10, 2026)](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/)
- [Microsoft 365 Copilot plans and pricing](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing)
- [Anthropic: Claude pricing](https://claude.com/pricing)
- [Google Workspace blog: The future of AI-powered work for every business (January 15, 2025)](https://workspace.google.com/blog/product-announcements/empowering-businesses-with-AI)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
