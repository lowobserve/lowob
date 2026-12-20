# Moving from seat-based to usage-based pricing: a playbook

Source: https://lowob.com/research/seat-to-usage-pricing-migration/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-13
Updated: 2026-12-20
Function: Revenue

> Summary: Six steps to move from seats to usage: pick the metric, set a target and a floor, start with new customers, phase it, fix billing. With a worked example.

<section id="answer">

**Most vendors don't switch outright from seats to usage. They keep a seat or platform fee and add a usage meter, and the safest route is to start with new customers and set a floor price so no account's revenue falls off a cliff. This page is for the vendor-side commercial team changing its own pricing. If you're a buyer moving an existing contract, read the budget-predictability page linked below instead.**

</section>

**IN SHORT:** Seat-based pricing charges per user. Usage-based pricing charges for what customers consume. The move works best in steps: choose a metric customers understand, decide a target price and a floor, test on new customers first, then phase in existing ones. Run the numbers on ten real accounts before you announce anything.

## Key facts

| Fact | Detail |
|---|---|
| Bain's sample | More than 30 SaaS vendors adding generative AI, excluding AI-native companies ([Bain](https://www.bain.com/insights/per-seat-software-pricing-isnt-dead-but-new-models-are-gaining-steam/)) |
| Bundled into seats | About 35% raised per-seat prices and bundled AI in; Zoom is the example ([Bain](https://www.bain.com/insights/per-seat-software-pricing-isnt-dead-but-new-models-are-gaining-steam/)) |
| Meter on top of seats | About 65% layered an AI meter on seats; Adobe and Salesforce are the examples ([Bain](https://www.bain.com/insights/per-seat-software-pricing-isnt-dead-but-new-models-are-gaining-steam/)) |
| Fully usage or outcome-based | None in the sample, as of October 9, 2025 (14 months old) ([Bain](https://www.bain.com/insights/per-seat-software-pricing-isnt-dead-but-new-models-are-gaining-steam/)) |
| Bain's cost-gap example | A $40,000 agent against an $80,000 sales rep: customer pays about 50% more during evaluation ([Bain](https://www.bain.com/insights/per-seat-software-pricing-isnt-dead-but-new-models-are-gaining-steam/)) |
| Zendesk outcome price | $1.50 committed, $2.00 pay-as-you-go per automated resolution ([Zendesk](https://www.zendesk.com/pricing/)) |
| Salesforce hybrid | $5 per user per month license needs Flex Credits; $500 per 100,000 credits ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Microsoft hybrid | Microsoft 365 Copilot per seat, plus Copilot Studio credits at $0.01 ([Microsoft](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)) |
| HubSpot hybrid | Seat price plus included credits, 3,000 on Professional ([HubSpot](https://www.hubspot.com/pricing/sales)) |
| Intercom outcome price | "From $0.99 per Fin outcome," no seats required ([Intercom](https://www.intercom.com/pricing)) |
| 2026 primary study on shifts | Not found for this piece |

The Intercom page was read from a copy stored on October 27, 2026. The Chargebee guide cited below comes from a vendor that sells billing software, so treat it as a practitioner's checklist, not neutral research.

## Should you move at all?

Only if your cost or your customers' value no longer tracks the number of seats. If AI work now costs you money per request, a flat seat price means a heavy user costs you more than a light one and pays the same. If usage and seats move together, you may not need to move.

Bain's data frames the choice. Of 30-plus vendors, none had gone fully to usage or outcome pricing by October 2025. About 65% layered a meter on seats, and about 35% bundled AI into a higher seat price. That sample is 14 months old, and **lowob** found no 2026 follow-up with the same method, so treat the shares as a snapshot.

## Which value metric should you charge on?

Charge on the thing the customer already counts and believes in. A good metric is easy to explain, correlates with the value they get, and you can meter without arguing. Resolved tickets, documents processed and API calls pass that test. "Tokens" usually don't, because buyers can't forecast them.

Chargebee's vendor guide lists the first step of a transition as choosing the value metric, then starting with new customers, setting a target and a floor price, rolling out in phases, assigning an owner and building the infrastructure. Its advice is sound, though it comes from a billing vendor.

## What does the market look like (seat, hybrid, outcome)?

Mostly hybrid. Here are named examples with the published numbers.

| Model | Vendor | What's published |
|---|---|---|
| Seat plus meter | Salesforce | $5 per user per month license, needing Flex Credits at $500 per 100,000 |
| Seat plus meter | Microsoft | Per-seat Microsoft 365 Copilot, plus Copilot Studio credits at $0.01 |
| Seat plus meter | HubSpot | Seat price with 3,000 included credits on Professional |
| Outcome | Zendesk | $1.50 committed, $2.00 pay-as-you-go per automated resolution |
| Outcome | Intercom | From $0.99 per Fin outcome, no seats required |

## How do you set a target price and a floor?

Work out what each account pays today, what it would pay under the new meter, and the lowest figure you can accept. The target is the usage price you want to reach. The floor is the least any account may pay, often a share of what they pay today.

Here is a worked example. The data is invented and labeled illustrative: ten accounts at $40 a seat per month, billed at a target of $0.05 per usage unit, with a floor of 90% of current spend.

| Account | Seats | Pays today | Usage units a month | Usage price | Usage price vs today | With a 90% floor |
|---|---|---|---|---|---|---|
| A | 10 | $400 | 3,000 | $150 | 0.38x | $360 |
| B | 10 | $400 | 30,000 | $1,500 | 3.75x | $1,500 |
| C | 25 | $1,000 | 12,000 | $600 | 0.60x | $900 |
| D | 25 | $1,000 | 6,000 | $300 | 0.30x | $900 |
| E | 50 | $2,000 | 40,000 | $2,000 | 1.00x | $2,000 |
| F | 50 | $2,000 | 9,000 | $450 | 0.23x | $1,800 |
| G | 100 | $4,000 | 25,000 | $1,250 | 0.31x | $3,600 |
| H | 100 | $4,000 | 150,000 | $7,500 | 1.88x | $7,500 |
| I | 200 | $8,000 | 60,000 | $3,000 | 0.38x | $7,200 |
| J | 200 | $8,000 | 20,000 | $1,000 | 0.12x | $7,200 |
| Total | 770 | $30,800 | 355,000 | $17,750 | 0.58x | $32,960 |

Read it this way. At pure usage pricing at $0.05 a unit, revenue falls from $30,800 to $17,750 (a 42% drop), and 7 of 10 accounts pay less. With a floor of 90% of current spend, revenue rises to $32,960, 7% above today. The floor protects you from the bad outcome but means light users still pay for seats they don't use, so it works as a bridge, not a final state. Change the unit price and the floor and watch which accounts flip.

## Which hybrid model fits?

Pick by how seats and usage relate in your data. In the example above the correlation between seats and usage is about 0.33, which is low, so usage barely follows headcount. **lowob**'s rule of thumb (not a published standard): below about 0.5, use a hybrid with a base fee plus a meter. Use usage-only when equal-sized accounts differ in usage by 10 times or more across most of your base. In the sample only one of five equal-seat pairs (the two 10-seat accounts, at 10x) gets there, so **lowob** would choose hybrid.

Chargebee's guide names four hybrid forms:

| Form | How it works | Fits when |
|---|---|---|
| Base plus overage | A platform fee with some usage included, then a meter | Usage is uneven but you want a floor |
| Block-based | Customers buy blocks of usage up front | Buyers want a predictable budget |
| Minimum commit plus true-up | A committed amount, settled against actual use | Larger accounts that forecast |
| Prepaid drawdown | Customers prepay, usage draws it down | You want cash up front |

## Who owns the change inside the company?

One person, with sign-off from finance, sales and support. Pricing changes fail when sales hears about them last. Name an owner, hold a weekly check-in during rollout, and give the sales team a one-page answer for "why is my bill different?"

## What billing and metering do you need first?

Metering that your finance team trusts, before the first customer sees a new invoice. You need accurate usage records, a way for customers to see their own usage, and an invoice that shows the meter. See [meter design](https://lowob.com/research/usage-based-billing-meter-design/) and [billing platforms](https://lowob.com/research/usage-based-billing-platforms/) for the build side.

## How do you roll it out to existing customers?

Start with new customers, since they have no old price to lose. Then move existing accounts in phases, with a floor and clear notice. How long it takes, **lowob** can't say from the sources read, and no number is given. Plan it by cohort, not by date.

## What goes wrong?

Four things, most often: picking a metric buyers can't forecast, setting no floor, rolling out before billing works, and surprising a customer with a higher bill. A customer comparing you to a cheaper per-seat rival will do the arithmetic you did above.

## What we'd do

1. Pull seats, current price and monthly usage for your 10 largest accounts.
2. Build the worksheet above with your own numbers. Test three unit prices.
3. Set a floor. Start at 90% of today's spend and adjust.
4. Pilot with new customers for one quarter.
5. Write the customer-facing explanation before you announce.

For a second pair of eyes, book a **lowob** READ at [lowob.com/contact/?offer=read](https://lowob.com/contact/?offer=read). This is general information, not financial or legal advice.

## How do you shadow-bill before you switch?

*From the earlier version of this page, as last checked December 13, 2026.*

**Shadow billing** means running the new price on real usage for two or three billing cycles and calculating what each customer would have paid, without charging anyone. It tells you who pays more before they find out on an invoice.

Here's an illustrative example. The old price is $40 per seat a month. The new price is a $20 seat floor plus $0.02 per task.

| Customer | Seats | Tasks a month | Old bill | New bill (seats × $20 + tasks × $0.02) | Change |
| --- | --- | --- | --- | --- | --- |
| A | 10 | 5,000 | $400 | $200 + $100 = $300 | -25% |
| B | 10 | 20,000 | $400 | $200 + $400 = $600 | +50% |
| C | 50 | 40,000 | $2,000 | $1,000 + $800 = $1,800 | -10% |
| D | 5 | 30,000 | $200 | $100 + $600 = $700 | +250% |
| E | 25 | 25,000 | $1,000 | $500 + $500 = $1,000 | 0% |
| Total |  |  | $4,000 | $4,400 | +10% |

The break-even sits at 1,000 tasks per seat a month: the seat floor drops by $20, and $20 ÷ $0.02 = 1,000 tasks. Customer E runs exactly 1,000 tasks per seat (25,000 ÷ 25) and pays the same. A runs 500 and C runs 800, so they pay less. B runs 2,000 and D runs 6,000, so they pay more.

![Illustrative shadow bill: customer D's bill rises 250%. Bar chart of the change in monthly bill for five illustrative accounts: A minus 25%, B plus 50%, C minus 10%, D plus 250%, E no change at 1,000 tasks a seat.](/assets/research/batch-d/seat-to-usage-pricing-migration-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example (illustrative)* [Link to this chart](#figure-2)

Three of five customers pay the same or less, revenue rises 10%, and the whole risk sits in one account. Customer D is the one to call first, keep on the old price longest or give a cap. Sort your real shadow bill by percentage change and you have the call list for the account team.

GitHub ran its shadow bill in public: a preview bill on the Billing Overview page from early May, about a month before the switch. It answers the first question a customer asks about a new price, which is what their own bill will be. Testing a new price on a slice of customers before a full rollout is covered in [pricing experiments in B2B](/research/pricing-experiments-in-b2b/).

## How much notice did vendors give, and what went wrong?

*From the earlier version of this page, as last checked December 13, 2026.*

GitHub gave 35 days, Replit gave 13, and Cursor gave none. Salesforce made its change optional, so the question of notice didn't arise.

![GitHub gave 35 days of notice, the most of three forced switches. Bar chart of days between announcement and effective date: GitHub Copilot 35, Replit Agent 13, Cursor Pro 0, Salesforce Agentforce opt-in on request with no forced date.](/assets/research/batch-d/seat-to-usage-pricing-migration-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: GitHub, Replit, Cursor and Salesforce posts, read December 13, 2026; days are arithmetic on the posted dates* [Link to this chart](#figure-3)

| Vendor | Announced | Effective for existing customers | Days | Transition help |
| --- | --- | --- | --- | --- |
| GitHub Copilot | April 27, 2026 | June 1, 2026 (annual plans at expiry) | 35 | Preview bill, three months of promotional credits, budgets |
| Replit Agent | June 18, 2025 | July 1, 2025 | 13 | None stated |
| Cursor Pro | June 16, 2025 | June 16, 2025 | 0 | Refunds for June 16 to July 4, after the fact |
| Salesforce Agentforce | May 15, 2025 | Optional, on request | n/a | License-to-credit conversion |

Cursor's case is the clearest lesson. The original post, "Updates to Ultra and Pro," went up June 16, 2025 and was updated June 30 with the pricing page. On July 4 Cursor posted that it hadn't communicated the change clearly, took full responsibility, and said it had "missed the mark." It clarified that "unlimited" applied only to Auto, refunded unexpected charges from June 16 to July 4, and promised advance notice of future pricing changes, clearer documentation and usage visibility on the dashboard ([Cursor](https://cursor.com/blog/june-2025-pricing)). TechCrunch covered the apology on July 7, 2025 under the headline "Cursor apologizes for unclear pricing changes that upset users" ([TechCrunch](https://techcrunch.com/2025/07/07/cursor-apologizes-for-unclear-pricing-changes-that-upset-users/)); only the headline was read for this page.

Two of the things Cursor promised afterward, advance notice and a view of usage before the bill, are things GitHub shipped beforehand. Read the two posts side by side and you have most of a checklist. Cursor's cost for skipping them was a public apology and a refund window from June 16 to July 4, 2025.

No source here sets a standard notice period, and none should be read as a rule. **lowob**'s view is that notice should cover at least one full billing cycle with the preview bill live, so every customer sees one real shadow invoice before the first real one. On a monthly plan that's 30 days or more. GitHub's 35 days meets that bar; Replit's 13 doesn't. Your contracts may set a longer period, so read them first.

## How do you grandfather existing customers?

*From the earlier version of this page, as last checked December 13, 2026.*

**Grandfathering** means letting existing customers keep their old price for a set time after new customers move. The cleanest version is to honor the term they signed. GitHub did that: annual plans keep premium-request pricing until they expire, monthly Pro and Pro+ users moved automatically on June 1, and annual customers who convert to monthly earn prorated credits.

GitHub's version had a catch. Annual plans kept the old pricing model, but the model multipliers inside it rose on June 1. Read plainly, annual customers kept the structure while each request drew down more of their allowance. If you do something similar, say so in the announcement, because customers will work it out.

The other vendors published less.

- **Cursor** didn't mention an opt-out or grandfathering. It said Teams plans were unchanged.
- **Replit** moved new users immediately and existing Core and Teams subscribers 13 days later.
- **Salesforce**'s May 2025 release doesn't describe a transition plan for existing contracts. Its "Flex Agreement" lets customers convert user licenses into Flex Credits and back, and the release tells them to ask their account executive.

No source read for this page gives data on how long companies typically grandfather. The free section of the Growth Unhinged survey has none. The paid report may cover it, and it wasn't read for this page.

Four options:

| Option | What it does | Fits |
| --- | --- | --- |
| New customers only | The new price applies to new sign-ups; existing accounts stay until you move them | Small installed base, or a price that only some customers would choose |
| To end of term | Existing contracts finish on the old price and renew on the new one | Most annual-contract businesses; GitHub's rule for annual plans |
| Term plus a cap | Accounts renew on the new price, with the increase capped for one term | Accounts like customer D in the shadow bill |
| Credit bridge | Extra included usage for a few months after the switch | Accounts whose usage will settle once they see their bill; GitHub's $30 and $70 promotional credits |

Applied to the illustrative shadow bill, a cap of 50% on the first renewal would hold customer D at $200 × 1.5 = $300 instead of $700. That's an illustrative design choice; pick the cap from your own shadow-bill spread.

## What changes in your billing system?

*From the earlier version of this page, as last checked December 13, 2026.*

Every existing subscription has to be changed on purpose, one at a time or by script. Stripe's documentation, read December 13, 2026, shows where it goes wrong ([Stripe: change price](https://docs.stripe.com/billing/subscriptions/change-price)).

- To move a subscription to a new price, you have to name the subscription item being replaced. If you don't, Stripe adds the new price as a second item and both bill.
- Changing the price resets the quantity to 1 unless you pass the existing quantity. For a seat floor, that turns a 50-seat account into a 1-seat account.
- Price changes usually prorate. You can preview the proration or turn it off.
- For changes at the end of a billing period, which is how "to end of term" grandfathering works, Stripe suggests subscription schedules.

Read together, the docs describe a price change as an action you take on each subscription. That's this page's reading of them, and Stripe doesn't state it in these words: an existing subscription stays on its current price until you update it. So in Stripe, every customer is grandfathered until someone changes their subscription.

On the metering side, Stripe's usage-based billing page says Metronome is now part of Stripe and is its recommended platform for new usage-based integrations, including adding usage pricing to existing flat-rate subscriptions, prepaid credits, commits and ramps. Basic usage billing on the Meters API stays supported, and teams already on Billing Meters don't need to migrate ([Stripe: usage-based billing](https://docs.stripe.com/billing/subscriptions/usage-based), copy dated December 9, 2026). Other options are compared in [usage-based billing platforms](/research/usage-based-billing-platforms/) and [AI pricing and billing tools](/research/ai-pricing-and-billing-tools/).

Run the migration script against test-mode copies of your five most complicated subscriptions first: a multi-seat account, one with a discount, one mid-term, one on annual billing and one with an add-on.

## What controls do customers need on day one?

*From the earlier version of this page, as last checked December 13, 2026.*

Budgets, alerts and a choice of what happens when the money runs out. GitHub's list is a good minimum. Admins can set budgets at the enterprise, cost center and user level, included credits are pooled across the organization, and when the pool is used up the admin decides whether to allow extra usage or cap spend ([GitHub](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)).

Watch for features the new model takes away. Under the old Copilot system, users who ran out of premium requests could fall back to a cheaper model. Under AI Credits, that fallback goes away. A soft limit that used to slow people down became a hard decision for the admin. If your old seat had a graceful fallback, either keep it or tell customers plainly that it's gone.

Cursor's post-launch promises give the other half of the list: usage visibility in the dashboard and documentation that explains what counts. A customer who can see usage climbing before the invoice is a customer who adjusts instead of disputing.

Salesforce adds a constraint worth copying in reverse. Flex Credits and Conversations can't be used in the same org ([Salesforce pricing](https://www.salesforce.com/agentforce/pricing/), checked December 13, 2026). If you offer two models side by side, decide up front whether a customer can mix them, and write it down.

## How do you know the migration worked?

*From the earlier version of this page, as last checked December 13, 2026.*

Compare what happened with what the shadow bill predicted, account by account, for the first two full billing cycles. None of the vendor posts read for this page reports post-migration results, and none of the sources gives a benchmark for a "good" migration, so set your own targets before launch.

Five things to track:

| Measure | What it tells you |
| --- | --- |
| Actual bill vs shadow bill, per account | Whether the meter counts what you thought it counts |
| Share of accounts whose bill rose, and by how much | Whether the risk stayed where the shadow bill put it |
| Billing tickets and disputes in the first cycle | Whether customers understood the change |
| Refunds and credits issued | The direct cost of surprises; Cursor's refund window was June 16 to July 4, 2025 |
| Revenue and gross margin vs the shadow-bill forecast | Whether the change paid for itself; the illustrative example forecast +10% |

If actual bills run well above the shadow bill, stop moving new cohorts and find out why before the next cycle. Keep the old price live in the billing system until the second cycle closes, so a rollback needs only a schedule change. To test whether a price holds its margin on your heaviest customers before and after, run the [AI pricing calculator](/research/ai-pricing-calculator/). Market context for these numbers is collected in [AI pricing statistics for 2026](/research/ai-pricing-statistics-2026/).

## Common questions

### What is seat-based pricing?

Charging per user, per month. **lowob**'s [explainer](https://lowob.com/research/what-is-seat-based-pricing-for-ai/) covers it in full.

### What is the difference between usage-based and outcome-based pricing?

Usage-based charges for what's consumed, such as calls or tokens. Outcome-based charges only when a result happens, such as Zendesk's $1.50 to $2.00 per automated resolution. **lowob**'s [seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/) page compares all three.

### Can you run seats and usage together?

Yes, and it's the common pattern. Salesforce, Microsoft and HubSpot each publish a seat price plus a credit meter.

### How long does a migration take?

**lowob** can't give a reliable figure from the sources **lowob** read. Plan by customer cohort and set your own milestones.

### What happens to existing contracts?

Existing contracts keep their terms until renewal or a notice period lets you change them. Check each contract's change clause with counsel before you announce. The [per-resolution vs per-seat page](https://lowob.com/research/per-resolution-vs-per-seat-ai-support-pricing/) shows the support-desk view.

## Sources

- [Bain: per-seat software pricing isn't dead](https://www.bain.com/insights/per-seat-software-pricing-isnt-dead-but-new-models-are-gaining-steam/)
- [Chargebee: transition to usage-based pricing](https://www.chargebee.com/resources/guides/transition-to-usage-based-pricing/) (vendor guide; the vendor sells billing software)
- [Zendesk pricing](https://www.zendesk.com/pricing/)
- [Salesforce Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Microsoft Copilot Studio licensing](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)
- [HubSpot Sales Hub pricing](https://www.hubspot.com/pricing/sales)
- [Intercom pricing](https://www.intercom.com/pricing)
- Related on **lowob**: [Budget predictability: seats vs consumption](https://lowob.com/research/seat-vs-consumption-pricing-budget-predictability/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.

## Related research

- [Seat-Based Pricing: How It Works and Where AI Breaks It](https://lowob.com/research/what-is-seat-based-pricing-for-ai/)
- [Seat vs Usage Pricing (and Outcomes): How to Choose for an AI Product](https://lowob.com/research/seats-usage-or-outcomes/)
- [Usage-Based Billing Starts With Deciding What to Count](https://lowob.com/research/usage-based-billing-meter-design/)
- [Usage-Based Billing Platforms Compared for AI Products](https://lowob.com/research/usage-based-billing-platforms/)
- [Per-resolution vs per-seat pricing for AI customer support at 2,000 tickets a month](https://lowob.com/research/per-resolution-vs-per-seat-ai-support-pricing/)
- [Flat seat vs consumption pricing for AI tools: which is easier to budget?](https://lowob.com/research/seat-vs-consumption-pricing-budget-predictability/)
