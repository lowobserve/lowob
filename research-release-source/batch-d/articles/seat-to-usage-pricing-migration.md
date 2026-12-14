---
id: "BD-02"
title: "Seat to Usage Pricing: A Migration Plan With Examples"
slug: "seat-to-usage-pricing-migration"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "new"
datePublished: "2026-12-13"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/seat-to-usage-pricing-migration/"
primary_section: "Revenue"
search_query: "seat based to usage based pricing"
secondary_queries: ["seat based pricing", "understanding limitations of seat based pricing", "how do software companies usually price per seat", "moving from seat based to usage based pricing", "how to migrate customers to usage based pricing", "grandfathering pricing change"]
seo_title: "Seat to Usage Pricing Migration: A Plan With Examples"
meta_description: "Moving from seat to usage pricing? Keep the seat as a floor, shadow-bill real accounts, give notice and ship caps. GitHub gave 35 days, Replit 13, Cursor 0."
aeo_question: "How do you move a software product from seat-based to usage-based pricing?"
ai_summary: "A move off seats can keep the seat as a floor and meter the usage inside it, as GitHub did with Copilot on June 1, 2026. The migration runs in order: pick a meter customers can see, shadow-bill real accounts for two or three billing cycles without charging, give notice, let annual contracts finish on the old terms, change each subscription in the billing system deliberately, and ship budgets and caps on day one. GitHub gave 35 days of notice with a preview bill and three months of promotional credits; Replit gave 13 days; Cursor's change took effect the day it was announced and it later refunded unexpected charges."
social_description: "GitHub gave 35 days of notice and a preview bill. Cursor gave none and refunded charges. A step-by-step plan for moving customers from seats to usage pricing."
visual_alt: "GitHub gave 35 days of notice, the most of three forced switches. Bar chart of days between announcement and effective date: GitHub Copilot 35, Replit Agent 13, Cursor Pro 0, Salesforce Agentforce opt-in on request with no forced date."
robots: "index,follow"
language: "en-US"
reading_time: "12-minute read"
pillar: "Revenue"
charts: ["/assets/research/batch-d/seat-to-usage-pricing-migration-1.svg", "/assets/research/batch-d/seat-to-usage-pricing-migration-2.svg", "/assets/research/batch-d/seat-to-usage-pricing-migration-3.svg"]
related_services: ["lowob READ"]
cta_source: "batchd-bd-02"
---

# Seat to usage pricing: a migration plan with examples

*By [Chris Wells](https://lowob.com/about/#chris) · Published December 13, 2026 · Updated December 13, 2026 · 12-minute read · Revenue*

<section id="answer">

**A move from seat-based to usage-based pricing can keep the seat as a floor and meter the work inside it, which is what GitHub did with Copilot on June 1, 2026. Run the new price on real accounts for two or three billing cycles before you charge it, give notice, let annual contracts finish on their old terms, and ship budgets and caps on the first day. GitHub gave 35 days of notice and a preview bill. Cursor's change took effect the day it was announced, and it later refunded unexpected charges.**

</section>

**IN SHORT:** A seat is a fixed fee per named user. A usage price charges per unit of work, so the bill moves with volume. Switching is mostly an operations project: choose a meter the customer can check, find out who pays more before anyone is charged, and give those accounts time and tools. GitHub gave 35 days and a preview bill; Cursor gave none in 2025 and ended up apologizing and refunding charges.

This page is for a software company changing its own price list. If you're deciding which model to sell in the first place, start with [seats, usage or outcomes](/research/seats-usage-or-outcomes/). For what a seat is and where AI strains it, read the hub page on [seat-based pricing for AI](/research/what-is-seat-based-pricing-for-ai/), which also lists the vendors that have made this move. That list isn't repeated here; this page covers the steps.

## Key facts

| Fact | Detail |
|---|---|
| GitHub Copilot | Premium requests replaced by GitHub AI Credits, used up by tokens at each model's API rate. Announced April 27, 2026, effective June 1, 2026 (35 days). Seat prices unchanged ([GitHub](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/), read December 13, 2026) |
| GitHub transition help | Preview bill from early May; promotional credits of $30 (Business) and $70 (Enterprise) per user a month for June, July and August; annual plans keep the old pricing until they expire |
| Replit Agent | $0.25 per checkpoint replaced by effort-based pricing. Announced June 18, 2025; existing Core and Teams subscribers from July 1, 2025 (13 days) ([Replit](https://replit.com/blog/effort-based-pricing)) |
| Cursor Pro | 500 requests a month replaced by $20 of frontier-model usage at API pricing on June 16, 2025. Cursor apologized and refunded unexpected charges from June 16 to July 4, 2025 ([Cursor](https://cursor.com/blog/june-2025-pricing)) |
| Salesforce Agentforce | Flex Credits added on May 15, 2025 at $0.10 per action beside the $2 conversation price, with a "Flex Agreement" to convert user licenses into credits and back ([Salesforce](https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/)) |
| Hybrid adoption | 37% of about 230 B2B software and AI companies use hybrid pricing, up from 25% a year earlier ([Growth Unhinged](https://www.growthunhinged.com/p/the-state-of-b2b-monetization-in-2026), April to May 2026 survey) |
| Billing system trap | In Stripe, changing a subscription's price without naming the item being replaced adds a second item, and both bill ([Stripe docs](https://docs.stripe.com/billing/subscriptions/change-price)) |

## Why are software companies moving from seats to usage?

Because AI work costs the vendor money per task, and a seat charges the same whether a user runs ten tasks or ten thousand. A heavy user on a flat seat can cost more to serve than the seat brings in. The [seat-based pricing page](/research/what-is-seat-based-pricing-for-ai/) works through that break-even with the arithmetic shown.

The survey data points in one direction. In Kyle Poyar's 2026 survey of about 230 B2B software and AI companies, run April to May 2026, 37% use **hybrid pricing** (a fixed fee plus a usage charge), up from 25% twelve months earlier. Three in four changed their pricing or packaging in the last year. 29% use AI credits, and 33% plan to introduce them within 6 to 12 months. About one in two companies over $50M in annual recurring revenue plan to add AI credits this year ([Growth Unhinged](https://www.growthunhinged.com/p/the-state-of-b2b-monetization-in-2026)). One disclosure: the newsletter is sponsored by Metronome, a usage billing product now owned by Stripe, which sells the kind of system a migration needs.

![Hybrid pricing rose to 37% of surveyed companies, from 25%. Bar chart of survey shares: hybrid pricing 37% vs 25% a year earlier, 75% changed pricing, 29% use AI credits, 33% plan them, 29% let customers choose, up from 21%.](/assets/research/batch-d/seat-to-usage-pricing-migration-2.svg)
*Chart: **lowob** RESEARCH. Source: Kyle Poyar, Growth Unhinged, The state of B2B monetization in 2026 (survey April to May 2026)*

The move isn't for everyone. If your cost per user is flat and nobody uses ten times more than anyone else, a seat is still the simplest price to sell and to budget. A pricing change also costs you sales time, support time and some goodwill, so it needs a cost problem big enough to pay for that. The same survey found that 29% of companies let customers choose between several pricing models, up from 21%, which is one way to make the change without forcing it on anyone.

## Should you replace the seat or keep it as a floor?

Keep it, in most cases. Three of the four vendors on this page kept the subscription and changed what it buys. Salesforce started from a per-conversation price and added credits and user licenses beside it.

- **GitHub** left every Copilot seat price where it was and made the included credits equal the seat price in dollars, with anything past that metered. GitHub's blog gives that rule; GitHub's plans page lists different allowances for Pro and Pro+, so read the [Copilot pricing breakdown](/research/github-copilot-pricing-2027/) for the current figures.
- **Cursor** kept the Pro plan and turned its 500-request allowance into $20 a month of frontier-model usage at API pricing, with unlimited Tab and Auto and more usage at cost.
- **Salesforce** now sells an Agentforce User License at $5 per user a month that needs Flex Credits for metered use, and per-user add-ons at $150 per user a month with unmetered employee usage ([Salesforce pricing](https://www.salesforce.com/agentforce/pricing/), checked December 13, 2026). Its move ran from per-conversation pricing to credits plus seats.
- **Replit** kept its Core and Teams plans and changed how Agent work is priced.

A seat floor protects two things: the buyer's budget line and your minimum revenue per account. It also keeps the renewal conversation about headcount, which procurement already knows how to approve. The usage charge then picks up the heavy accounts.

Drop the seat entirely only when no person sits behind the work, such as an agent answering your customers' customers. In that case a seat has nothing to count. Salesforce's $2 per conversation price, which came before its Flex Credits, has no seat in it at all, and the [Agentforce pricing page](/research/salesforce-agentforce-pricing/) tracks how it has changed since. How the two parts fit together is covered in [what hybrid pricing for AI looks like](/research/what-is-hybrid-pricing-for-ai/).

## How do you pick the meter customers will accept?

Pick the unit a customer can see, predict and check against the work they asked for. The **meter** is the thing you count and charge for. The four vendors chose different ones.

| Vendor | Meter | Can the customer predict it? |
|---|---|---|
| GitHub Copilot | Tokens (input, output, cached) at each model's published API rate, drawn from AI Credits; code completions and Next Edit suggestions stay free | Partly. Rates are published, but token counts depend on the model and the task |
| Cursor Pro | Dollars of frontier-model usage at API pricing, in a $20 monthly pool | Partly, for the same reason |
| Salesforce Flex Credits | 20 credits ($0.10) per action, sold in packs of 100,000 for $500 | Yes, if the customer knows how many actions a task takes |
| Replit Agent | "Effort": the time and compute the Agent uses per request | Least. Replit says simple changes typically cost less than $0.25 and complex ones can cost more |

A per-action price is the easiest of these to forecast. Salesforce's line for it was "Flex Credits ensure you only pay for the exact actions Agentforce performs." Token and effort meters track your cost more closely, but they move the forecasting problem to the customer. Replit's meter is the hardest to predict in advance, and in September 2025 The Register ran a headline about "surprise cost overruns" after Replit's Agent 3 launch ([The Register](https://www.theregister.com/2025/09/18/replit_agent3_pricing/)). That article wasn't read for this page, only its headline.

Note what GitHub left unmetered. Code completions and Next Edit suggestions stay included and don't use credits, so the most frequent action never draws on the pool. In **lowob**'s view, leaving your highest-frequency, lowest-cost action inside the seat is the most direct way to shrink the share of customers who notice the change.

Defining one billable event that finance and engineering count the same way, deduplicating retries and keeping a usage ledger are covered in [usage-based billing meter design](/research/usage-based-billing-meter-design/). If your meter is a credit, see [credit-based pricing](/research/credit-based-pricing/) for how to set the exchange rate.

## How do you shadow-bill before you switch?

**Shadow billing** means running the new price on real usage for two or three billing cycles and calculating what each customer would have paid, without charging anyone. It tells you who pays more before they find out on an invoice.

Here's an illustrative example. The old price is $40 per seat a month. The new price is a $20 seat floor plus $0.02 per task.

| Customer | Seats | Tasks a month | Old bill | New bill (seats × $20 + tasks × $0.02) | Change |
|---|---|---|---|---|---|
| A | 10 | 5,000 | $400 | $200 + $100 = $300 | -25% |
| B | 10 | 20,000 | $400 | $200 + $400 = $600 | +50% |
| C | 50 | 40,000 | $2,000 | $1,000 + $800 = $1,800 | -10% |
| D | 5 | 30,000 | $200 | $100 + $600 = $700 | +250% |
| E | 25 | 25,000 | $1,000 | $500 + $500 = $1,000 | 0% |
| Total | | | $4,000 | $4,400 | +10% |

The break-even sits at 1,000 tasks per seat a month: the seat floor drops by $20, and $20 ÷ $0.02 = 1,000 tasks. Customer E runs exactly 1,000 tasks per seat (25,000 ÷ 25) and pays the same. A runs 500 and C runs 800, so they pay less. B runs 2,000 and D runs 6,000, so they pay more.

![Illustrative shadow bill: customer D's bill rises 250%. Bar chart of the change in monthly bill for five illustrative accounts: A minus 25%, B plus 50%, C minus 10%, D plus 250%, E no change at 1,000 tasks a seat.](/assets/research/batch-d/seat-to-usage-pricing-migration-3.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** worked example (illustrative)*

Three of five customers pay the same or less, revenue rises 10%, and the whole risk sits in one account. Customer D is the one to call first, keep on the old price longest or give a cap. Sort your real shadow bill by percentage change and you have the call list for the account team.

GitHub ran its shadow bill in public: a preview bill on the Billing Overview page from early May, about a month before the switch. It answers the first question a customer asks about a new price, which is what their own bill will be. Testing a new price on a slice of customers before a full rollout is covered in [pricing experiments in B2B](/research/pricing-experiments-in-b2b/).

## How much notice did vendors give, and what went wrong?

GitHub gave 35 days, Replit gave 13, and Cursor gave none. Salesforce made its change optional, so the question of notice didn't arise.

![GitHub gave 35 days of notice, the most of three forced switches. Bar chart of days between announcement and effective date: GitHub Copilot 35, Replit Agent 13, Cursor Pro 0, Salesforce Agentforce opt-in on request with no forced date.](/assets/research/batch-d/seat-to-usage-pricing-migration-1.svg)
*Chart: **lowob** RESEARCH. Source: GitHub, Replit, Cursor and Salesforce posts, read December 13, 2026; days are arithmetic on the posted dates*

| Vendor | Announced | Effective for existing customers | Days | Transition help |
|---|---|---|---|---|
| GitHub Copilot | April 27, 2026 | June 1, 2026 (annual plans at expiry) | 35 | Preview bill, three months of promotional credits, budgets |
| Replit Agent | June 18, 2025 | July 1, 2025 | 13 | None stated |
| Cursor Pro | June 16, 2025 | June 16, 2025 | 0 | Refunds for June 16 to July 4, after the fact |
| Salesforce Agentforce | May 15, 2025 | Optional, on request | n/a | License-to-credit conversion |

Cursor's case is the clearest lesson. The original post, "Updates to Ultra and Pro," went up June 16, 2025 and was updated June 30 with the pricing page. On July 4 Cursor posted that it hadn't communicated the change clearly, took full responsibility, and said it had "missed the mark." It clarified that "unlimited" applied only to Auto, refunded unexpected charges from June 16 to July 4, and promised advance notice of future pricing changes, clearer documentation and usage visibility on the dashboard ([Cursor](https://cursor.com/blog/june-2025-pricing)). TechCrunch covered the apology on July 7, 2025 under the headline "Cursor apologizes for unclear pricing changes that upset users" ([TechCrunch](https://techcrunch.com/2025/07/07/cursor-apologizes-for-unclear-pricing-changes-that-upset-users/)); only the headline was read for this page.

Two of the things Cursor promised afterward, advance notice and a view of usage before the bill, are things GitHub shipped beforehand. Read the two posts side by side and you have most of a checklist. Cursor's cost for skipping them was a public apology and a refund window from June 16 to July 4, 2025.

No source here sets a standard notice period, and none should be read as a rule. **lowob**'s view is that notice should cover at least one full billing cycle with the preview bill live, so every customer sees one real shadow invoice before the first real one. On a monthly plan that's 30 days or more. GitHub's 35 days meets that bar; Replit's 13 doesn't. Your contracts may set a longer period, so read them first.

## How do you grandfather existing customers?

**Grandfathering** means letting existing customers keep their old price for a set time after new customers move. The cleanest version is to honor the term they signed. GitHub did that: annual plans keep premium-request pricing until they expire, monthly Pro and Pro+ users moved automatically on June 1, and annual customers who convert to monthly earn prorated credits.

GitHub's version had a catch. Annual plans kept the old pricing model, but the model multipliers inside it rose on June 1. Read plainly, annual customers kept the structure while each request drew down more of their allowance. If you do something similar, say so in the announcement, because customers will work it out.

The other vendors published less.

- **Cursor** didn't mention an opt-out or grandfathering. It said Teams plans were unchanged.
- **Replit** moved new users immediately and existing Core and Teams subscribers 13 days later.
- **Salesforce**'s May 2025 release doesn't describe a transition plan for existing contracts. Its "Flex Agreement" lets customers convert user licenses into Flex Credits and back, and the release tells them to ask their account executive.

No source read for this page gives data on how long companies typically grandfather. The free section of the Growth Unhinged survey has none. The paid report may cover it, and it wasn't read for this page.

Four options:

| Option | What it does | Fits |
|---|---|---|
| New customers only | The new price applies to new sign-ups; existing accounts stay until you move them | Small installed base, or a price that only some customers would choose |
| To end of term | Existing contracts finish on the old price and renew on the new one | Most annual-contract businesses; GitHub's rule for annual plans |
| Term plus a cap | Accounts renew on the new price, with the increase capped for one term | Accounts like customer D in the shadow bill |
| Credit bridge | Extra included usage for a few months after the switch | Accounts whose usage will settle once they see their bill; GitHub's $30 and $70 promotional credits |

Applied to the illustrative shadow bill, a cap of 50% on the first renewal would hold customer D at $200 × 1.5 = $300 instead of $700. That's an illustrative design choice; pick the cap from your own shadow-bill spread.

## What changes in your billing system?

Every existing subscription has to be changed on purpose, one at a time or by script. Stripe's documentation, read December 13, 2026, shows where it goes wrong ([Stripe: change price](https://docs.stripe.com/billing/subscriptions/change-price)).

- To move a subscription to a new price, you have to name the subscription item being replaced. If you don't, Stripe adds the new price as a second item and both bill.
- Changing the price resets the quantity to 1 unless you pass the existing quantity. For a seat floor, that turns a 50-seat account into a 1-seat account.
- Price changes usually prorate. You can preview the proration or turn it off.
- For changes at the end of a billing period, which is how "to end of term" grandfathering works, Stripe suggests subscription schedules.

Read together, the docs describe a price change as an action you take on each subscription. That's this page's reading of them, and Stripe doesn't state it in these words: an existing subscription stays on its current price until you update it. So in Stripe, every customer is grandfathered until someone changes their subscription.

On the metering side, Stripe's usage-based billing page says Metronome is now part of Stripe and is its recommended platform for new usage-based integrations, including adding usage pricing to existing flat-rate subscriptions, prepaid credits, commits and ramps. Basic usage billing on the Meters API stays supported, and teams already on Billing Meters don't need to migrate ([Stripe: usage-based billing](https://docs.stripe.com/billing/subscriptions/usage-based), copy dated December 9, 2026). Other options are compared in [usage-based billing platforms](/research/usage-based-billing-platforms/) and [AI pricing and billing tools](/research/ai-pricing-and-billing-tools/).

Run the migration script against test-mode copies of your five most complicated subscriptions first: a multi-seat account, one with a discount, one mid-term, one on annual billing and one with an add-on.

## What controls do customers need on day one?

Budgets, alerts and a choice of what happens when the money runs out. GitHub's list is a good minimum. Admins can set budgets at the enterprise, cost center and user level, included credits are pooled across the organization, and when the pool is used up the admin decides whether to allow extra usage or cap spend ([GitHub](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)).

Watch for features the new model takes away. Under the old Copilot system, users who ran out of premium requests could fall back to a cheaper model. Under AI Credits, that fallback goes away. A soft limit that used to slow people down became a hard decision for the admin. If your old seat had a graceful fallback, either keep it or tell customers plainly that it's gone.

Cursor's post-launch promises give the other half of the list: usage visibility in the dashboard and documentation that explains what counts. A customer who can see usage climbing before the invoice is a customer who adjusts instead of disputing.

Salesforce adds a constraint worth copying in reverse. Flex Credits and Conversations can't be used in the same org ([Salesforce pricing](https://www.salesforce.com/agentforce/pricing/), checked December 13, 2026). If you offer two models side by side, decide up front whether a customer can mix them, and write it down.

## How do you know the migration worked?

Compare what happened with what the shadow bill predicted, account by account, for the first two full billing cycles. None of the vendor posts read for this page reports post-migration results, and none of the sources gives a benchmark for a "good" migration, so set your own targets before launch.

Five things to track:

| Measure | What it tells you |
|---|---|
| Actual bill vs shadow bill, per account | Whether the meter counts what you thought it counts |
| Share of accounts whose bill rose, and by how much | Whether the risk stayed where the shadow bill put it |
| Billing tickets and disputes in the first cycle | Whether customers understood the change |
| Refunds and credits issued | The direct cost of surprises; Cursor's refund window was June 16 to July 4, 2025 |
| Revenue and gross margin vs the shadow-bill forecast | Whether the change paid for itself; the illustrative example forecast +10% |

If actual bills run well above the shadow bill, stop moving new cohorts and find out why before the next cycle. Keep the old price live in the billing system until the second cycle closes, so a rollback needs only a schedule change. To test whether a price holds its margin on your heaviest customers before and after, run the [AI pricing calculator](/research/ai-pricing-calculator/). Market context for these numbers is collected in [AI pricing statistics for 2026](/research/ai-pricing-statistics-2026/).

## What **lowob** would do

1. Pull usage per seat for every account for the last quarter, and find your own break-even line.
2. Keep the seat as a floor and leave the most frequent, cheapest action inside it.
3. Pick a meter the customer can reproduce from their own records.
4. Shadow-bill two or three cycles, sort by percentage change, and call the top tenth of accounts before any announcement.
5. Ship a preview bill, budgets and a cap-or-allow switch before the effective date, with at least one full billing cycle of notice.
6. Let annual contracts finish their term, and cap the first-renewal increase for the accounts the shadow bill flags.
7. Script the subscription changes, naming the item being replaced and passing quantity, and test on copies first.

## Common questions

### What is the difference between seat based and usage based pricing?
Seat pricing charges a fixed fee per named user per period. Usage pricing charges per unit of work, such as an action, a token or a task, so the bill moves with volume. In one 2026 survey, 37% of B2B software and AI companies combine the two.

### How do you move from seat based to usage based pricing?
Keep the seat as a floor, pick a meter customers can check, shadow-bill real accounts for two or three cycles, give notice, let annual contracts finish their term, and ship budgets and caps before the effective date.

### What are the limitations of seat based pricing?
A seat charges the same for a light user and a heavy one. When each task costs the vendor money, as AI work does, heavy users can cost more to serve than their seats bring in.

### How do software companies usually price per seat?
A fixed monthly or annual fee per named user, often with a discount for annual billing and a usage limit inside the seat. The [seat-based pricing page](/research/what-is-seat-based-pricing-for-ai/) covers the levers with published examples.

### How much notice should you give before a pricing change?
No source here sets a standard. GitHub gave 35 days, Replit 13 and Cursor none. **lowob**'s view is at least one full billing cycle with a preview bill live, and longer if your contracts say so.

### What is shadow billing?
Running the new price on real usage and calculating what each customer would have paid, without charging anyone. It shows who pays more before the first real invoice.

### Should you grandfather existing customers?
Usually to the end of their current term. GitHub let annual Copilot plans keep their old pricing until they expired, while monthly plans moved on June 1, 2026.

### What did Cursor get wrong with its pricing change?
Its June 16, 2025 change took effect immediately, and Cursor later said it hadn't communicated it clearly. It refunded unexpected charges from June 16 to July 4, 2025 and promised advance notice of future changes.

### Did GitHub Copilot raise its seat price when it moved to usage billing?
No. Pro stayed $10 a month, Pro+ $39, Business $19 per user and Enterprise $39 per user. The change was to what the seat includes.

### Do you need a new billing system to add usage pricing?
Not always. Stripe says teams already on its Billing Meters don't need to migrate, and recommends Metronome for new usage-based integrations. Compare options in [usage-based billing platforms](/research/usage-based-billing-platforms/).

## Next move

Run a shadow bill this week. Export last month's usage per account, apply the new price, and sort by percentage change. The top rows are your call list. For the background on seats and where AI breaks them, the hub is [seat-based pricing for AI](/research/what-is-seat-based-pricing-for-ai/).

[Book **lowob** READ](/contact/?offer=read&source=batchd-bd-02) for a one-hour review of your pricing change, your shadow bill and your rollout plan before customers see it.

## Related research

- [Seat-Based Pricing: How It Works, Where AI Breaks It](/research/what-is-seat-based-pricing-for-ai/)
- [Seat vs Usage vs Outcome Pricing for AI Products](/research/seats-usage-or-outcomes/)
- [What Is Hybrid Pricing for AI Products?](/research/what-is-hybrid-pricing-for-ai/)
- [Usage-Based Billing Starts With Deciding What to Count](/research/usage-based-billing-meter-design/)
- [Credit-Based Pricing: How to Design AI Credits That Sell](/research/credit-based-pricing/)
- [AI Credit Burndown: Forecast Before the Overage Bill](/research/ai-credit-burndown/)
- [How to Cut AI Seats Before Renewal: Rules by Vendor](/research/reduce-ai-seats-before-renewal/)
- [Flat seat vs consumption pricing for AI tools: which is easier to budget?](/research/seat-vs-consumption-pricing-budget-predictability/)
- [AI Credits Explained: What One Costs, How They Burn, and How to Budget](/research/ai-credits-explained/)

## Sources

- [GitHub: GitHub Copilot is moving to usage-based billing (April 27, 2026; copy dated December 1, 2026)](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)
- [Salesforce: Agentforce flexible pricing press release (May 15, 2025)](https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/)
- [Salesforce: Agentforce pricing (checked December 13, 2026)](https://www.salesforce.com/agentforce/pricing/)
- [Cursor: June 2025 pricing (July 4, 2025; copy dated October 27, 2026)](https://cursor.com/blog/june-2025-pricing)
- [Replit: Effort-based pricing (June 18, 2025, updated July 2, 2025)](https://replit.com/blog/effort-based-pricing)
- [Kyle Poyar, Growth Unhinged: The state of B2B monetization in 2026 (sponsored by Metronome)](https://www.growthunhinged.com/p/the-state-of-b2b-monetization-in-2026)
- [Stripe docs: Usage-based billing (copy dated December 9, 2026)](https://docs.stripe.com/billing/subscriptions/usage-based)
- [Stripe docs: Change the price of a subscription](https://docs.stripe.com/billing/subscriptions/change-price)
- [TechCrunch: Cursor apologizes for unclear pricing changes that upset users (July 7, 2025; headline only)](https://techcrunch.com/2025/07/07/cursor-apologizes-for-unclear-pricing-changes-that-upset-users/)
- [The Register: Replit Agent 3 pricing (September 18, 2025; headline only)](https://www.theregister.com/2025/09/18/replit_agent3_pricing/)

## Changelog

- December 13, 2026: First published.

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*
