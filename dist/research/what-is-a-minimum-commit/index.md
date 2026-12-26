# What Is a Minimum Commit in an AI Contract?

Source: https://lowob.com/research/what-is-a-minimum-commit/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-24
Function: Revenue

> Summary: A minimum commit is spend you promise up front for a better rate. How commits draw down, what a shortfall costs, and how to negotiate, with worked math.

**A minimum commit is an amount you promise to spend with a vendor over a set term, usually a year, in exchange for a lower rate or better terms.** Your usage draws the commitment down, and if you use less than you promised, you typically pay the difference anyway. With the discount, the vendor is paying you to take on the forecast risk.

![Illustrative $120,000 annual commit: actual spend of $99,000 leaves a $21,000 shortfall, so the commit saves only about 3% against list.](https://lowob.com/research/what-is-a-minimum-commit/what-is-a-minimum-commit-drawdown.svg)

**IN SHORT:** With a commit you give up flexibility to get a better price. It works when your usage is predictable and hurts when it isn't, and usage is often hard to predict in the first year of an AI product. Measure before you commit, commit below forecast, and negotiate rollover and shortfall terms harder than the discount.

## Key facts

|  |  |
| --- | --- |
| What it is | A contractual floor on spend over a term, in return for better pricing |
| Two forms | Committed spend (pay as you use, floor at end) and prepaid commit (pay up front, draw down) |
| If you under-use | Usually a shortfall charge for the remaining balance (Azure: issued as an Azure prepayment credit) |
| If you over-use | Usually on-demand or overage rates, settled at a true-up (Snowflake: on-demand rates after capacity is used) |
| Microsoft warning schedule | Alerts 90, 60 and 30 days before a commitment expires |
| Snowflake balance alert | Notification at 70% of capacity used |
| Reserved AI capacity terms | 30 days minimum (OpenAI Scale Tier, models before GPT-5.6); term not published (OpenAI Reserved Tier, GPT-5.6 and later); none, 1 or 6 months (Bedrock Provisioned Throughput) |

## How does a minimum commit work?

You agree to a number and a term, for example $120,000 over 12 months, and every eligible charge during the term reduces what's left. At the end, the vendor compares what you spent with what you promised.

It usually takes one of two shapes:

- **Committed spend.** You're billed as you use, and the commitment is a floor checked at milestones or the end. Microsoft's Azure Consumption Commitment (MACC) works like this: eligible invoiced spending decrements the commitment, and the portal shows each decrement and the remaining balance.
- **Prepaid commit (capacity).** You buy a block up front and draw it down. Snowflake describes a capacity purchase as a specific dollar commitment, with storage, data transfer, compute and serverless usage deducted from the balance each month. The credit price is locked when you order and depends on the size of the commitment.

AI model providers add a third shape, **reserved capacity**, where you commit to throughput instead of dollars. These terms are as of November 28, 2026. OpenAI's Scale Tier sells token units (a set number of tokens per minute for one model snapshot) for a minimum of 30 days, but only for models released before GPT-5.6. For GPT-5.6 and later, OpenAI's Reserved Tier pre-buys a dollar-per-minute amount for one model. Usage burns down at list price, your discount is applied at purchase, and anything above the reservation is billed at pay-as-you-go rates, less any discount you have. OpenAI doesn't publish the minimum term, so ask. Amazon Bedrock's Provisioned Throughput lets you choose no commitment, 1 month or 6 months, billed hourly, with longer terms getting a lower hourly price. On a 1- or 6-month term you can't delete it until the term is over.

OpenAI's own Reserved Tier example shows how thin the saving can be. It takes 5% off $1 a minute, so you pay $1,368 a day for $1,440 of list-price capacity, and by the break-even rule below you'd have to use about 95% of it to come out ahead on price. If your traffic drops off overnight you won't get there, so the better reason to reserve is priority, because OpenAI says it turns away other traffic before Reserved Tier traffic when demand peaks.

> **If you already know this:** read what doesn't count. On Azure, consumption covered by Microsoft-issued credits doesn't decrement your MACC, and neither does consumption covered by a prepayment (the prepayment purchase itself does). A commit can look on track in your own dashboard and be behind in the vendor's.

## How does drawdown math work?

Drawdown is simple subtraction, but the timing is what bites. Here's an illustrative example.

**Assumptions (illustrative):** say you sign a $120,000 annual commit for an AI platform at a 20% discount off list, and you expect to spend $10,000 a month at the discounted rate.

| Quarter | Planned spend | Actual spend | Remaining commit |
| --- | --- | --- | --- |
| Q1 | $30,000 | $18,000 | $102,000 |
| Q2 | $30,000 | $24,000 | $78,000 |
| Q3 | $30,000 | $27,000 | $51,000 |
| Q4 | $30,000 | $30,000 | $21,000 |

At the end of the year you've spent $99,000 and owe a $21,000 shortfall. That means you've paid $120,000 for $99,000 of usage, an effective price 21% above the discounted rate. The same usage would have cost $123,750 at list, so the commit still saved you about 3%, but only barely. If you'd under-used by a little more, the commit would have cost more than never committing.

The break-even rule is that **a commit only saves money if you use at least (1 minus the discount) of it.** At a 20% discount, if you use less than 80% of the commit you'd have been better off on pay as you go.

| Discount | Break-even usage |
| --- | --- |
| 10% | 90% of commit |
| 20% | 80% of commit |
| 30% | 70% of commit |

AI usage ramps unevenly. Pilots stall, a model upgrade halves your token count or a new feature doubles it. That's why the first-year commit is the riskiest one you'll sign.

Run the same year with a smaller commit and it looks different. The slowest quarter was $18,000, or $6,000 a month, and 12 of those is $72,000. Say you'd committed to that at the same 20% discount and paid list price for the rest. The other $27,000 of usage would cost $33,750 at list, so the year comes to $105,750. That's $14,250 less than the $120,000 you paid on the bigger commit, for exactly the same usage. A smaller commit might only get you 10% off, but even then the year comes to $115,750, which is still cheaper. So when a vendor offers a better rate for a bigger number, price both against a slow year before you compare the discounts.

## What is a true-up, and what happens at the end of the term?

A true-up is the point where actual usage gets reconciled against what you committed. What happens next depends on which side of the line you're on.

**If you under-used:** you pay the gap. Microsoft says that if you don't meet the total MACC by the end date, a shortfall charge is applied for the remaining balance, in the form of an Azure prepayment credit. Missed milestones within the term get the same treatment, and consumption covered by those shortfall credits doesn't count toward the commitment. If the term ends unmet, the status shows as Expired and you're told to contact your account team.

**If you over-used:** you keep running, usually at a higher rate. Snowflake says that after capacity is used up or the term ends, you can keep using the service at on-demand rates. Many contracts let you buy more capacity mid-term at your committed rate instead; get that in writing.

**If you renew:** expect the vendor to anchor the next commit on this year's peak, when your average is the better number to use.

## Why do AI vendors push minimum commits?

Commits turn usage revenue into something the vendor can forecast, book and report. Usage-priced AI products have volatile revenue and real compute costs behind every request, so a floor is worth a discount to them. It's the same logic as [committed vs consumption revenue](https://lowob.com/research/what-is-committed-vs-consumption-revenue/), seen from the vendor's side.

There's also an ecosystem angle. On Azure, offers marked Azure benefit eligible in Microsoft Marketplace count 100% of the pretax purchase toward the buyer's MACC, as long as they're bought through the Azure portal on a subscription tied to the buyer's agreement. Card purchases made directly on Marketplace don't count. If you sell AI software to enterprises with Azure commitments, listing there lets them spend money they've already promised, and if you're the buyer, it's a way to burn down a commit you're behind on.

## How do you negotiate a minimum commit?

Negotiate the terms around the number, and don't stop at the discount.

| Term | What to ask for | Why |
| --- | --- | --- |
| Commit level | 60 to 70% of your confident forecast, or your slowest month times 12 if that's lower (**lowob**'s rule of thumb) | Leaves room for slow ramps and efficiency gains |
| Ramp | Lower commit in the first quarters, rising later | Matches how AI rollouts actually grow |
| Rollover | Unused balance carries into the next term on renewal | Turns a shortfall into a prepayment so nothing is lost |
| Shortfall | Credit toward future use in place of a cash invoice | Same idea; Azure already issues shortfall as prepayment credit |
| Scope | All products and models count, including new ones | Avoids being stuck on a model you've moved off |
| Overage rate | Same as committed rate, or a modest premium | Stops success from being punished |
| Price protection | Unit prices fixed for the term; notice before burn-rate changes | Snowflake locks the credit price at order; ask others for the same |
| Exit | Right to reduce or exit if unit price rises or a model is retired | Model snapshots change; your commit shouldn't strand |
| Visibility | Monthly drawdown reports and alerts | Microsoft alerts at 90, 60 and 30 days; Snowflake at 70% used |

For the wider playbook, see [how to negotiate an AI software contract](https://lowob.com/research/how-to-negotiate-an-ai-software-contract/).

If you're less than three months into using a tool, or your usage depends on a launch that hasn't happened, don't commit. Stay on pay as you go and accept the higher rate. That costs you less than a commit would if you end up using less than the break-even share.

## What lowob would do

1. Run at least three months on pay as you go and record monthly spend.
2. Take your slowest month, multiply by 12, and treat that as the ceiling for a first commit. If 60 to 70% of your forecast comes out lower, use the lower number.
3. Work out break-even usage (1 minus the discount) and check you'd clear it in a bad year.
4. Ask for a ramp, rollover and scope that includes new models before you discuss the discount.
5. Put shortfall terms in the order form: credit in place of cash, and how long the credit lasts.
6. Set your own alert at 50% and 75% of the term elapsed, and compare drawdown against plan.
7. If you're behind by Q3, look for eligible spend you can move under the commit (for example, Marketplace purchases on Azure).

## Common questions

### What is a minimum commit?

It's a promise to spend at least a set amount with a vendor over a set term, usually a year, in exchange for a lower unit price or other benefits. If you spend less, you usually still pay the difference.

### What's the difference between committed spend and a prepaid commit?

Committed spend is a promise to spend that amount over the term, billed as you go or in installments. With a prepaid commit you pay the money up front and draw it down. Both leave you on the hook for unused amounts, and prepaid also ties up cash.

### What happens if you don't use your minimum commit?

You typically pay for the shortfall anyway. On Microsoft's Azure commitment, missing it triggers a shortfall charge for the remaining balance, issued as an Azure prepayment credit.

### What is a true-up?

It's a reconciliation at a set point, often annually, where actual usage is compared with what you committed or licensed. If you used more, you pay the extra, sometimes at a contracted rate, and if you used less, the shortfall terms apply.

### Does unused commit roll over?

Only if the contract says so. Many credit and commit programs reset at the end of a period, and rollover is one of the most valuable terms you can negotiate.

### How much should I commit?

Commit below your confident forecast. A common approach is to measure a few months of real usage on pay as you go, then commit to the lower end of what you'd still spend in a slow quarter.

### Why do AI vendors want minimum commits?

Commits make their revenue predictable and move forecast risk from them to you. For AI vendors with volatile usage and real compute costs, that predictability is worth a discount.

### Can a cloud commitment pay for third-party AI tools?

Sometimes. On Azure, purchases of offers marked Azure benefit eligible in Microsoft Marketplace count 100% of the pretax amount toward your commitment, if bought through the Azure portal on your agreement's subscription.

## Next move

Pull your last three months of spend with your biggest AI vendor and work out break-even usage at the discount they're offering. If credits are involved, read [AI credits explained](https://lowob.com/research/ai-credits-explained/) before you sign, then use [how to negotiate an AI software contract](https://lowob.com/research/how-to-negotiate-an-ai-software-contract/) for the call.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Microsoft Learn: Track your Microsoft Azure Consumption Commitment (MACC)](https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/track-consumption-commitment)
- [Microsoft Learn: Azure Consumption Commitment benefit (Marketplace)](https://learn.microsoft.com/en-us/marketplace/azure-consumption-commitment-benefit)
- [Snowflake: Pricing guide (capacity vs on demand)](https://www.snowflake.com/pricing/pricing-guide/)
- [AWS Docs: Provisioned Throughput for Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html)
- [OpenAI: API Scale Tier](https://openai.com/api-scale-tier/)
- [OpenAI: API Reserved Tier](https://openai.com/api-reserved-tier/)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Minimum Commit in an AI Contract?. **lowob**. Published November 29, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-minimum-commit/](https://lowob.com/research/what-is-a-minimum-commit/)

BibTeX

```
@online{lowob2026whatisaminimumcommit,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Minimum Commit in an AI Contract?},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/what-is-a-minimum-commit/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added OpenAI's own Reserved Tier example and its break-even, and made the advice to wait three months the same throughout.
- December 23, 2026: Added a worked example of a smaller commit and explained how the two rules for sizing one fit together.
- Nov 29, 2026: First published.
