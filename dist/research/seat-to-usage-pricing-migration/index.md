# Moving from seat-based to usage-based pricing: a playbook

Source: https://lowob.com/research/seat-to-usage-pricing-migration/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-13
Updated: 2026-12-23
Function: Revenue

> Summary: To move from seats to usage, pick a metric buyers can count, set a floor, shadow-bill first, start with new customers, then phase in the rest.

**Most vendors don't switch outright from seats to usage. They keep a seat or platform fee and add a usage meter, and the safest route is to start with new customers and set a floor price so no account's revenue falls off a cliff. This page is for the vendor-side commercial team changing its own pricing. If you're a buyer moving an existing contract, read** [**seat vs consumption pricing**](https://lowob.com/research/seat-vs-consumption-pricing-budget-predictability/) **instead.**

**IN SHORT:** Seat-based pricing charges per user, and usage-based pricing charges for what customers consume. The move works best in steps, where you choose a metric customers understand, decide a target price and a floor, test on new customers first, then phase in existing ones. Run the numbers on ten real accounts before you announce anything.

## Key facts

| Fact | Detail |
| --- | --- |
| Bain's sample | More than 30 SaaS vendors adding generative AI, excluding AI-native companies ([Bain](https://www.bain.com/insights/per-seat-software-pricing-isnt-dead-but-new-models-are-gaining-steam/)) |
| Bundled into seats | About 35% raised per-seat prices and bundled AI in; Zoom is the example ([Bain](https://www.bain.com/insights/per-seat-software-pricing-isnt-dead-but-new-models-are-gaining-steam/)) |
| Meter on top of seats | About 65% layered an AI meter on seats; Adobe and Salesforce are the examples ([Bain](https://www.bain.com/insights/per-seat-software-pricing-isnt-dead-but-new-models-are-gaining-steam/)) |
| Fully usage or outcome-based | None in the sample, as of October 9, 2025 (14 months old) ([Bain](https://www.bain.com/insights/per-seat-software-pricing-isnt-dead-but-new-models-are-gaining-steam/)) |
| Bain's cost-gap example | A $40,000 agent against an $80,000 sales rep: customer pays about 50% more during evaluation ([Bain](https://www.bain.com/insights/per-seat-software-pricing-isnt-dead-but-new-models-are-gaining-steam/)) |
| Zendesk outcome price | $1.50 committed, $2.00 pay-as-you-go per automated resolution ([Zendesk](https://www.zendesk.com/pricing/)) |
| Salesforce hybrid | $5 per user per month license needs Flex Credits; $500 per 100,000 credits ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Microsoft hybrid | Microsoft 365 Copilot per seat, plus Copilot Studio credits at $0.01 ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |
| HubSpot hybrid | Seat price plus included credits, 3,000 on Sales Hub Professional ([HubSpot](https://www.hubspot.com/pricing/sales)) |
| Fin outcome price (formerly Intercom, owned by Salesforce since September 10, 2026) | $0.99 per outcome, with no seats needed if you run it on another help desk, though a $49 monthly minimum applies ([Fin](https://fin.ai/pricing)) |
| 2026 follow-ups | Bain: most companies moving beyond seats add a meter and keep the seat ([Bain, August 2026](https://www.bain.com/insights/ai-pricing-a-reality-check-on-effort-usage-and-outcomes/)). Growth Unhinged: 37% of 230+ B2B companies use hybrid pricing, up from 25% a year earlier ([May 2026](https://growthunhinged.com/p/the-state-of-b2b-monetization-in-2026)) |

Fin's price was read December 23, 2026. The Chargebee guide cited below comes from a vendor that sells billing software, so treat it as a practitioner's checklist and not as neutral research.

## Should you move at all?

Only if your cost or your customers' value no longer tracks the number of seats. If AI work now costs you money for each request, then on a flat seat price a heavy user costs you more than a light one and pays the same. If usage and seats still move together, you may not need to move.

Bain's data frames the choice. Of 30-plus vendors, none had gone fully to usage or outcome pricing by October 2025, while about 65% layered a meter on seats and about 35% bundled AI into a higher seat price. That sample is 14 months old, so treat the shares as a snapshot, but the 2026 evidence points the same way. Bain's August 2026 follow-up found most companies expanding beyond seats add new meters and keep the seat ([Bain](https://www.bain.com/insights/ai-pricing-a-reality-check-on-effort-usage-and-outcomes/)), and Growth Unhinged's survey of more than 230 B2B companies put hybrid pricing at 37%, up from 25% a year earlier ([Growth Unhinged](https://growthunhinged.com/p/the-state-of-b2b-monetization-in-2026)).

## Which value metric should you charge on?

Charge on the thing your customer already counts and believes in. A good metric is easy to explain, lines up with the value they get, and is something you can meter without arguing. Resolved tickets, documents processed and API calls pass that test, but "tokens" usually don't, because buyers can't forecast them.

Chargebee's vendor guide lists the first step of a transition as choosing the value metric, then starting with new customers, setting a target and a floor price, rolling out in phases, assigning an owner and building the infrastructure. Its advice is sound, though it comes from a billing vendor.

## What does the market look like (seat, hybrid, outcome)?

It's mostly hybrid, and here are named examples with the published numbers.

| Model | Vendor | What's published |
| --- | --- | --- |
| Seat plus meter | Salesforce | $5 per user per month license, needing Flex Credits at $500 per 100,000 |
| Seat plus meter | Microsoft | Per-seat Microsoft 365 Copilot, plus Copilot Studio credits at $0.01 |
| Seat plus meter | HubSpot | Seat price with 3,000 included credits on Professional |
| Outcome | Zendesk | $1.50 committed, $2.00 pay-as-you-go per automated resolution |
| Outcome | Fin (formerly Intercom, now part of Salesforce) | $0.99 per outcome, no seats needed on another help desk |

## How do you set a target price and a floor?

Work out what each account pays today, what it would pay under the new meter, and the lowest figure you can accept. The target is the usage price you want to get to, and the floor is the least any account may pay, often a share of what they pay today.

Here's a worked example with invented data, labeled illustrative. There are ten accounts at $40 a seat per month, billed at a target of $0.05 per usage unit, with a floor of 90% of current spend.

| Account | Seats | Pays today | Usage units a month | Usage price | Usage price vs today | With a 90% floor |
| --- | --- | --- | --- | --- | --- | --- |
| A | 10 | $400 | 3,000 | $150 | 0.38x | $360 |
| B | 10 | $400 | 30,000 | $1,500 | 3.75x | $1,500 |
| C | 25 | $1,000 | 12,000 | $600 | 0.60x | $900 |
| D | 25 | $1,000 | 6,000 | $300 | 0.30x | $900 |
| E | 50 | $2,000 | 40,000 | $2,000 | 1.00x | $2,000 |
| F | 50 | $2,000 | 9,000 | $450 | 0.23x | $1,800 |
| G | 100 | $4,000 | 25,000 | $1,250 | 0.31x | $3,600 |
| H | 100 | $4,000 | 150,000 | $7,500 | 1.88x | $7,500 |
| I | 200 | $8,000 | 60,000 | $3,000 | 0.38x | $7,200 |
| J | 200 | $8,000 | 20,000 | $1,000 | 0.13x | $7,200 |
| Total | 770 | $30,800 | 355,000 | $17,750 | 0.58x | $32,960 |

Here's how to read it. At pure usage pricing at $0.05 a unit, revenue falls from $30,800 to $17,750 (a 42% drop), and 7 of 10 accounts pay less. With a floor of 90% of current spend, revenue rises to $32,960, which is 7% above today. The floor protects you from the bad outcome, but light users still pay for seats they don't use, so it works as a bridge and not as a final state. Change the unit price and the floor and watch which accounts flip.

## Which hybrid model fits?

Pick by how seats and usage relate in your data. In the example above the correlation between seats and usage is about 0.33, which is low, so usage barely follows headcount. **lowob**'s rule of thumb (not a published standard) is that below about 0.5, you use a hybrid with a base fee plus a meter. Use usage-only when equal-sized accounts differ in usage by 10 times or more across most of your base. In the sample only one of five equal-seat pairs (the two 10-seat accounts, at 10x) gets there, so **lowob** would choose hybrid.

Chargebee's guide names four hybrid forms:

| Form | How it works | Fits when |
| --- | --- | --- |
| Base plus overage | A platform fee with some usage included, then a meter | Usage is uneven but you want a floor |
| Block-based | Customers buy blocks of usage up front | Buyers want a predictable budget |
| Minimum commit plus true-up | A committed amount, settled against actual use | Larger accounts that forecast |
| Prepaid drawdown | Customers prepay, usage draws it down | You want cash up front |

## Who owns the change inside the company?

One person, with sign-off from finance, sales and support. Sales has to explain the new bill to customers, so they shouldn't be the last to hear about it. Name an owner, hold a weekly check-in during rollout, and give the sales team a one-page answer for "why is my bill different?"

## What billing and metering do you need first?

You need metering your finance team trusts before the first customer sees a new invoice. That means accurate usage records, a way for customers to see their own usage, and an invoice that shows the meter. For the build side, see [meter design](https://lowob.com/research/usage-based-billing-meter-design/) and [billing platforms](https://lowob.com/research/usage-based-billing-platforms/).

## How do you roll it out to existing customers?

Start with new customers, since they don't have an old price to lose, then move existing accounts in phases with a floor and clear notice. The sources read for this page don't say how long that takes, so plan it by cohort and not by date.

## What goes wrong?

Usually one of four things: picking a metric buyers can't forecast, setting no floor, rolling out before billing works, or surprising a customer with a higher bill. A customer comparing you to a cheaper per-seat rival will do the same arithmetic you did above.

## What lowob would do

1. Pull seats, current price and monthly usage for your 10 largest accounts.
2. Build the worksheet above with your own numbers and test three unit prices.
3. Set a floor, starting at 90% of today's spend, and adjust it.
4. Pilot with new customers for one quarter, and shadow-bill existing accounts for two or three cycles before you move them.
5. Write the customer-facing explanation before you announce.

For a second pair of eyes, book a **lowob** READ at [lowob.com/contact/?offer=read](https://lowob.com/contact/?offer=read). This is general information, not financial or legal advice.

## How do you shadow-bill before you switch?

**Shadow billing** means running the new price on real usage for two or three billing cycles and calculating what each customer would have paid, without charging anyone. That tells you who pays more before they find out on an invoice.

Here's an illustrative example, where the old price is $40 per seat a month and the new one is a $20 seat floor plus $0.02 per task.

| Customer | Seats | Tasks a month | Old bill | New bill (seats × $20 + tasks × $0.02) | Change |
| --- | --- | --- | --- | --- | --- |
| A | 10 | 5,000 | $400 | $200 + $100 = $300 | -25% |
| B | 10 | 20,000 | $400 | $200 + $400 = $600 | +50% |
| C | 50 | 40,000 | $2,000 | $1,000 + $800 = $1,800 | -10% |
| D | 5 | 30,000 | $200 | $100 + $600 = $700 | +250% |
| E | 25 | 25,000 | $1,000 | $500 + $500 = $1,000 | 0% |
| Total |  |  | $4,000 | $4,400 | +10% |

The break-even sits at 1,000 tasks per seat a month: the seat floor drops by $20, and $20 ÷ $0.02 = 1,000 tasks. Customer E runs exactly 1,000 tasks per seat (25,000 ÷ 25) and pays the same. A runs 500 and C runs 800, so they pay less. B runs 2,000 and D runs 6,000, so they pay more.

![Illustrative shadow bill: customer D's bill rises 250%. Bar chart of the change in monthly bill for five illustrative accounts: A minus 25%, B plus 50%, C minus 10%, D plus 250%, E no change at 1,000 tasks a seat.](https://lowob.com/assets/research/batch-d/seat-to-usage-pricing-migration-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example (illustrative)*

Three of the five customers pay the same or less and revenue rises 10%. The biggest risk sits in one account, though B's 50% rise needs a plan too. Customer D is the one to call first, keep on the old price longest or give a cap. Sort your real shadow bill by percentage change and you've got the call list for the account team.

GitHub ran its shadow bill in public: a preview bill on the Billing Overview page from early May, about a month before the switch. It answers the first question a customer asks about a new price, which is what their own bill will be. Testing a new price on a slice of customers before a full rollout is covered in [pricing experiments in B2B](https://lowob.com/research/pricing-experiments-in-b2b/).

## How much notice did vendors give, and what went wrong?

GitHub gave 35 days, Replit gave 13, and Cursor gave none. Salesforce made its change optional, so the question of notice didn't arise.

![GitHub gave 35 days of notice, the most of three forced switches. Bar chart of days between announcement and effective date: GitHub Copilot 35, Replit Agent 13, Cursor Pro 0, Salesforce Agentforce opt-in on request with no forced date.](https://lowob.com/assets/research/batch-d/seat-to-usage-pricing-migration-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: GitHub, Replit, Cursor and Salesforce posts, read December 13, 2026; days are arithmetic on the posted dates*

| Vendor | Announced | Effective for existing customers | Days | Transition help |
| --- | --- | --- | --- | --- |
| GitHub Copilot | April 27, 2026 | June 1, 2026 (annual plans at expiry) | 35 | Preview bill, three months of promotional credits, budgets |
| Replit Agent | June 18, 2025 | July 1, 2025 | 13 | None stated |
| Cursor Pro | June 16, 2025 | June 16, 2025 | 0 | Refunds for June 16 to July 4, after the fact |
| Salesforce Agentforce | May 15, 2025 | Optional, on request | n/a | License-to-credit conversion |

Cursor's case is the clearest lesson. The original post, "Updates to Ultra and Pro," went up June 16, 2025 and was updated June 30 with the pricing page. On July 4 Cursor posted that it hadn't communicated the change clearly, took full responsibility, and said it had "missed the mark." It clarified that "unlimited" applied only to Auto, refunded unexpected charges from June 16 to July 4, and promised advance notice of future pricing changes, clearer documentation and usage visibility on the dashboard ([Cursor](https://cursor.com/blog/june-2025-pricing)). TechCrunch covered the apology on July 7, 2025 under the headline "Cursor apologizes for unclear pricing changes that upset users" ([TechCrunch](https://techcrunch.com/2025/07/07/cursor-apologizes-for-unclear-pricing-changes-that-upset-users/)); only the headline was read for this page.

Two of the things Cursor promised afterward, advance notice and a view of usage before the bill, are things GitHub shipped beforehand. Read the two posts side by side and you've got most of a checklist. Skipping them cost Cursor a public apology and a refund window from June 16 to July 4, 2025.

No source here sets a standard notice period, and none should be read as a rule. **lowob**'s view is that notice should cover at least one full billing cycle with the preview bill live, so every customer sees one shadow invoice before the first real one. On a monthly plan that's 30 days or more, so GitHub's 35 days meets that bar and Replit's 13 doesn't. Your contracts may set a longer period, so read them first.

## How do you grandfather existing customers?

**Grandfathering** means letting existing customers keep their old price for a set time after new customers move. The cleanest version is to honor the term they signed. GitHub did that: annual plans keep premium-request pricing until they expire, monthly Pro and Pro+ users moved automatically on June 1, and annual customers who convert to monthly earn prorated credits.

GitHub's version had a catch, though. Annual plans kept the old pricing model, but the model multipliers inside it rose on June 1. Read plainly, annual customers kept the structure while each request drew down more of their allowance. If you do something similar, say so in the announcement, because customers will work it out.

The other vendors published less.

- **Cursor** didn't mention an opt-out or grandfathering. It said Teams plans were unchanged.
- **Replit** moved new users immediately and existing Core and Teams subscribers 13 days later.
- **Salesforce**'s May 2025 release doesn't describe a transition plan for existing contracts. Its "Flex Agreement" lets customers convert user licenses into Flex Credits and back, and the release tells them to ask their account executive.

No source read for this page gives data on how long companies typically grandfather. The free section of the Growth Unhinged survey doesn't have any, and the paid report, which may cover it, wasn't read for this page.

There are four options:

| Option | What it does | Fits |
| --- | --- | --- |
| New customers only | The new price applies to new sign-ups; existing accounts stay until you move them | Small installed base, or a price that only some customers would choose |
| To end of term | Existing contracts finish on the old price and renew on the new one | Most annual-contract businesses; GitHub's rule for annual plans |
| Term plus a cap | Accounts renew on the new price, with the increase capped for one term | Accounts like customer D in the shadow bill |
| Credit bridge | Extra included usage for a few months after the switch | Accounts whose usage will settle once they see their bill; GitHub's $30 and $70 promotional credits |

On the illustrative shadow bill, a cap of 50% on the first renewal would hold customer D at $200 × 1.5 = $300 instead of $700. That's an illustrative design choice, so pick your cap from the spread in your own shadow bill.

## What changes in your billing system?

Every existing subscription has to be changed on purpose, one at a time or by script. Stripe's documentation, read December 13, 2026, shows where it goes wrong ([Stripe: change price](https://docs.stripe.com/billing/subscriptions/change-price)).

- To move a subscription to a new price, you have to name the subscription item being replaced. If you don't, Stripe adds the new price as a second item and both bill.
- Changing the price resets the quantity to 1 unless you pass the existing quantity. For a seat floor, that turns a 50-seat account into a 1-seat account.
- Price changes usually prorate. You can preview the proration or turn it off.
- For changes at the end of a billing period, which is how "to end of term" grandfathering works, Stripe suggests subscription schedules.

Read together, the docs describe a price change as something you do to each subscription. An existing subscription stays on its current price until you update it, though that's this page's reading of the docs and Stripe doesn't say it in these words. So in Stripe, every customer is grandfathered until someone changes their subscription.

On the metering side, Stripe's usage-based billing page says Metronome is now part of Stripe and is its recommended platform for new usage-based integrations, including adding usage pricing to existing flat-rate subscriptions, prepaid credits, commits and ramps. Basic usage billing on the Meters API stays supported, and teams already on Billing Meters don't need to migrate ([Stripe: usage-based billing](https://docs.stripe.com/billing/subscriptions/usage-based), copy dated December 9, 2026). Other options are compared in [usage-based billing platforms](https://lowob.com/research/usage-based-billing-platforms/) and [AI pricing and billing tools](https://lowob.com/research/ai-pricing-and-billing-tools/).

Run the migration script against test-mode copies of your five most complicated subscriptions first: a multi-seat account, one with a discount, one mid-term, one on annual billing and one with an add-on.

## What controls do customers need on day one?

Budgets, alerts and a choice of what happens when the money runs out. GitHub's list is a good minimum. Admins can set budgets at the enterprise, cost center and user level, included credits are pooled across the organization, and when the pool is used up the admin decides whether to allow extra usage or cap spend ([GitHub](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)).

Watch for features the new model takes away. Under the old Copilot system, users who ran out of premium requests could fall back to a cheaper model, but under AI Credits that fallback goes away. A soft limit that used to slow people down became a hard decision for the admin. If your old seat had a graceful fallback, either keep it or tell customers plainly that it's gone.

Cursor's post-launch promises give the other half of the list: usage visibility in the dashboard and documentation that explains what counts. A customer who can see usage climbing before the invoice is a customer who adjusts instead of disputing.

Salesforce shows why to decide this early. Flex Credits and Conversations can't be used in the same org ([Salesforce pricing](https://www.salesforce.com/agentforce/pricing/), checked December 13, 2026). If you offer two models side by side, decide up front whether a customer can mix them, and write it down.

## How do you know the migration worked?

Compare what happened with what the shadow bill predicted, account by account, for the first two full billing cycles. None of the vendor posts read for this page reports post-migration results, and none of the sources gives a benchmark for a "good" migration, so set your own targets before launch.

Five things to track:

| Measure | What it tells you |
| --- | --- |
| Actual bill vs shadow bill, per account | Whether the meter counts what you thought it counts |
| Share of accounts whose bill rose, and by how much | Whether the risk stayed where the shadow bill put it |
| Billing tickets and disputes in the first cycle | Whether customers understood the change |
| Refunds and credits issued | The direct cost of surprises; Cursor's refund window was June 16 to July 4, 2025 |
| Revenue and gross margin vs the shadow-bill forecast | Whether the change paid for itself; the illustrative example forecast +10% |

If actual bills run well above the shadow bill, stop moving new cohorts and find out why before the next cycle. Keep the old price live in the billing system until the second cycle closes, so rolling back only takes a schedule change. To test whether a price holds its margin on your heaviest customers before and after, run the [AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/). Market context for these numbers is collected in [AI pricing statistics for 2026](https://lowob.com/research/ai-pricing-statistics-2026/).

## Common questions

### What is seat-based pricing?

Charging per user, per month. **lowob**'s [explainer](https://lowob.com/research/what-is-seat-based-pricing-for-ai/) covers it in full.

### What is the difference between usage-based and outcome-based pricing?

Usage-based charges for what's consumed, such as calls or tokens. Outcome-based charges only when a result happens, such as Zendesk's $1.50 to $2.00 per automated resolution. **lowob**'s [seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/) page compares all three.

### Can you run seats and usage together?

Yes, and it's the common pattern. Salesforce, Microsoft and HubSpot each publish a seat price plus a credit meter.

### How long does a migration take?

**lowob** didn't find a reliable figure in the sources it read, so plan by customer cohort and set your own milestones.

### What happens to existing contracts?

Existing contracts usually keep their terms until renewal, unless a change clause or notice period lets you change them sooner. Check each contract's change clause with counsel before you announce. The [per-resolution vs per-seat page](https://lowob.com/research/per-resolution-vs-per-seat-ai-support-pricing/) shows the support-desk view.

## Next move

Run a shadow bill on your 10 largest accounts, sort it by percentage change, and bring the accounts at the top to a call.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=p5-seat-to-usage-pricing-migration) Starts with a free one-hour consultation. [Or book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-seat-to-usage-pricing-migration)

## Sources

- [Bain: per-seat software pricing isn't dead](https://www.bain.com/insights/per-seat-software-pricing-isnt-dead-but-new-models-are-gaining-steam/)
- [Bain: AI pricing, a reality check on effort, usage and outcomes](https://www.bain.com/insights/ai-pricing-a-reality-check-on-effort-usage-and-outcomes/), August 2026
- [Growth Unhinged: the state of B2B monetization in 2026](https://growthunhinged.com/p/the-state-of-b2b-monetization-in-2026), May 2026
- [Chargebee: transition to usage-based pricing](https://www.chargebee.com/resources/guides/transition-to-usage-based-pricing/) (vendor guide; the vendor sells billing software)
- [Zendesk pricing](https://www.zendesk.com/pricing/)
- [Salesforce Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Microsoft Copilot Studio licensing](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)
- [HubSpot Sales Hub pricing](https://www.hubspot.com/pricing/sales)
- [Fin pricing](https://fin.ai/pricing)
- Related on **lowob**: [Budget predictability: seats vs consumption](https://lowob.com/research/seat-vs-consumption-pricing-budget-predictability/)

Vendor announcements and Stripe's documentation were checked December 13, 2026, and the page was rechecked December 20, 2026. By **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Moving from seat-based to usage-based pricing: a playbook. **lowob**. Published December 13, 2026, updated December 23, 2026. [https://lowob.com/research/seat-to-usage-pricing-migration/](https://lowob.com/research/seat-to-usage-pricing-migration/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added Bain's and Growth Unhinged's 2026 findings on hybrid pricing, and noted that Salesforce now owns Fin.
- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.
- December 13, 2026: First published.
