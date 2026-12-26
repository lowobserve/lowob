# The QBR agenda for AI-era renewals, slide by slide

Source: https://lowob.com/research/qbr-agenda-for-ai-renewals/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: A 12-slide QBR agenda for AI renewals: seat use, credits, cost per outcome and price-change risk, with the report that gives each metric.

**A QBR for an AI renewal needs the usual goals and value slides plus four new ones: seat use, consumption against allowance, cost per outcome and exposure to the vendor's price changes. Twelve slides cover it, and most of the numbers come from admin reports you already have. Where the vendor reports prompts instead of outcomes, you build the outcome slide yourself.**

**IN SHORT:** A QBR (quarterly business review) is a regular meeting where a vendor and a customer check whether the product is delivering. For AI tools, add slides that show who actually uses the seats, how fast credits burn, what a finished task costs and which vendor price changes are coming, because those four slides are your bargaining position at renewal.

## Key facts

| Fact | Detail |
| --- | --- |
| Microsoft 365 Copilot usage report | Enabled users, active users, active users rate (active divided by enabled), total prompts, average prompts per user, adoption by app, per-user table ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage)) |
| Report periods | Last 7, 28, 90 or 180 days; 30 isn't listed ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage)) |
| GitHub Copilot metrics | Four dashboards (usage, code generation, impact and per-repository views); API and NDJSON exports with user-level detail; data within two full UTC days; retention not stated ([GitHub Docs](https://docs.github.com/en/copilot/concepts/copilot-metrics)) |
| Anthropic Usage and Cost Admin API | Usage by model, workspace and API key; daily cost report in USD; not available to Claude Enterprise or Team organizations; page marks it legacy ([Anthropic](https://platform.claude.com/docs/en/build-with-claude/usage-cost-api)) |
| Common cadence | Gainsight's guide describes a QBR as held once every three months ([Gainsight](https://www.gainsight.com/essential-guide/quarterly-business-review/)) |
| **lowob**'s existing template | 10 slides plus appendix; no AI usage, credits, seat-use or price-exposure slides ([**lowob**](https://lowob.com/research/qbr-template/)) |

## What is a QBR, and what changes for AI products?

A QBR is a standing review of a customer account, usually every quarter, that covers goals, results and next steps. AI products change it because more of the cost depends on use. A flat software seat costs the same whether anyone logs in or not, but credits, tokens and per-resolution prices move with usage, and some AI tools charge them on top of the seat, so the review has to show usage.

The generic version is in [what is a quarterly business review](https://lowob.com/research/what-is-a-quarterly-business-review/) and **lowob**'s [QBR template](https://lowob.com/research/qbr-template/), and this page is the AI layer on top of them. Start from one of those and add the AI slides.

## How often should QBRs happen?

QBRs happen every three months, going by Gainsight's own stated guidance, which isn't a standard. For an AI contract, the last review before the renewal call should land at least 90 days before the notice date, and on a one-year term that comes round quickly. With a 60-day notice period, notice falls around month 10, so that review has to happen by about month 7. That leaves room for reviews at months 3 and 6, which is why it pays to save the usage report from the first month.

## What are the 12 slides?

There are twelve slides, and they run in this order. You'll recognize the first and last two, while slides 3, 5, 6 and 7 are the new ones.

1. **Why we're here.** The renewal date and the notice window.
2. **The contract in one line.** Seats, credits or allowances, price, term.
3. **Seat utilization.** Enabled vs active users.
4. **Usage depth.** Prompts per active user, active days, top three workflows.
5. **Consumption against allowance.** Credits or tokens used vs included, the trend and overage risk.
6. **Cost per outcome.** Resolutions, tickets closed, hours saved.
7. **What changed at the vendor.** Product and price changes this quarter.
8. **Risks.** Idle seats, shadow tools, gaps in data access.
9. **Value delivered vs goals.** What you set last quarter, and what happened.
10. **Renewal options.** Keep, shrink seats, move to usage, add outcome pricing, each with numbers.
11. **Asks for both sides.** Vendor concessions and your own actions.
12. **Next review and the renewal calendar.** The 90-day clock.

## Where do you get seat and usage data for each AI tool?

You get it from each vendor's admin reports, and the names and limits differ. **lowob** has mapped three so far.

| Metric | Microsoft 365 Copilot | GitHub Copilot | Anthropic API |
| --- | --- | --- | --- |
| Enabled vs active users | Enabled users, active users, active users rate | Usage metrics dashboard and API with user-level detail | Usage by workspace and API key |
| Prompts or requests | Total prompts, average prompts per user | Usage metrics, code generation | Usage by model, in 1-minute, 1-hour or 1-day buckets |
| Cost | Not in this report | Not in the pages **lowob** read | Daily cost report in USD; Priority Tier costs excluded |
| Period | 7, 28, 90 or 180 days | Data within two full UTC days | Daily buckets |
| Catch | "Active" means the user tried a user-initiated Copilot feature | Retention not stated | Not available to Claude Enterprise or Team organizations; marked legacy, with a Usage and Cost Analytics API (beta) recommended instead |

Fin, Zendesk AI agents and Notion AI aren't mapped yet. If a vendor doesn't report a metric you need, on any tool, ask for it in the contract, since a missing report is a negotiating point as well as an annoyance.

## How do you show value when the vendor reports prompts, not outcomes?

Build the outcome from your own systems. Prompts tell you the tool was used, but they don't tell you what it produced, so take a number from where the work lands, like tickets closed, drafts accepted, pull requests merged or hours logged. Divide the quarter's cost by that number and you've got your cost per outcome.

Here's a worked example with invented figures. With 200 seats enabled and 110 active, the active users rate is 55%, and if quarterly spend is $12,000 and 3,000 tickets were resolved with the tool's help, that's $4 per resolved ticket. All these figures are illustrative.

## How do you turn the QBR into a stronger renewal position?

Use your own numbers to ask for something specific. A **lowob** rule of thumb (it isn't a benchmark) is to shrink seats when the active users rate stays below 60% for two quarters in a row, and the 55% in the example above is below that line.

Here's what that ask looks like with the same invented numbers, assuming the whole $12,000 is seat fees. Each of the 200 seats costs $60 a quarter, so the 90 idle ones cost $5,400, and you're really paying about $109 for each active user. Cutting to 130 seats keeps 20 spare for new starters and brings the bill down to $7,800, which saves $4,200 a quarter. If the 110 active people still help resolve 3,000 tickets, the cost per ticket drops from $4 to $2.60. Don't ask for the cut if you have a rollout date for the idle seats, because buying them back later may cost more than you saved.

Then pair each slide with something you're asking for.

- Low seat use: fewer seats, or a lower per-seat price.
- Credits close to the cap: a higher allowance at today's price, or an overage rate equal to the committed rate.
- Rising credit burn: a notice period before the vendor changes burn rates.
- A price change coming: a price lock for the renewal term.

Here are some examples of price changes to check on this slide. [Microsoft's promotional price](https://www.microsoft.com/en-us/copilot/pricing/business) of $18 for Microsoft 365 Copilot Business is offered through December 31, 2026, against a $21 list price, and it covers the first year only, so budget $21 at renewal. Zapier MCP calls become tasks on January 5, 2027, and Google Workspace's introductory discount for new customers ends February 9, 2027. **lowob** keeps these dates in its [AI price change tracker](https://lowob.com/research/ai-price-change-tracker-q1-2027/), but confirm each on the vendor's page before you present it. See [reduce AI seats before renewal](https://lowob.com/research/reduce-ai-seats-before-renewal/) for how to take a seat cut to the vendor.

## When should the renewal conversation start?

Start it at least 90 days before the notice date, which is around month 7 of a one-year term with 60 days' notice. **lowob** [argues](https://lowob.com/research/the-renewal-conversation-should-start-ninety-days-earlier/) for working back from the notice and budget dates, since a check at 90 days before expiry can already be too late. Your contract sets the notice period, so read it before you plan the calendar. The 90 days is **lowob**'s own working rule, and it hasn't found a primary source for a standard figure.

## A copy-and-paste agenda

```
AI renewal QBR, [vendor], [date]
1. Why we're here: renewal date, notice window
2. Contract in one line: seats, credits, price, term
3. Seat utilization: enabled vs active, active users rate
4. Usage depth: prompts per active user, active days, top 3 workflows
5. Consumption vs allowance: used vs included, trend, overage risk
6. Cost per outcome: spend divided by tickets, drafts or hours
7. Vendor changes this quarter: product and price
8. Risks: idle seats, shadow tools, data gaps
9. Value delivered vs last quarter's goals
10. Renewal options with numbers: keep, shrink, usage, outcome pricing
11. Asks: vendor concessions, our actions
12. Next review date and the 90-day renewal clock
```

## What lowob would do

1. Pull the admin report for each AI tool you pay for this week and save it.
2. Calculate the active users rate, and flag the tool if it's under 60%.
3. Write down the allowance, the burn rate and the overage price for each contract.
4. Pick one outcome per tool that your own systems can count.
5. Build the 12 slides from the agenda above, filling blanks with "not reported."
6. Book the next QBR at least 90 days before each notice date.

For help running an AI renewal, book a **lowob** READ. Also see **lowob**'s [QBR that sells the renewal](https://lowob.com/research/the-qbr-that-sells-the-renewal/) and [AI renewal emails](https://lowob.com/research/ai-renewal-emails-that-get-a-better-price/).

## Common questions

### What is a QBR?

A QBR is a quarterly business review, a standing meeting where a vendor and a customer check results against goals. For an AI tool it covers usage and cost too.

### How often should QBRs happen?

Every three months, per Gainsight's guide, though that's one company's guidance and not a standard.

### What metrics go in a QBR for an AI tool?

Enabled and active users, prompts per active user, credits used against allowance, cost per outcome and any coming price change. Which of these the vendor reports varies.

### Who attends a QBR?

The people who own the budget and the people who use the tool should be there, along with the vendor's account lead. **lowob** hasn't found a primary source that sets an attendee list, so treat this as practice and not a rule.

### How is an AI QBR different from a normal QBR?

An AI QBR differs because more of the cost moves with use, so you add slides on seat use, consumption and cost per outcome. Everything else is the same.

## Next move

Pick the one decision in this piece that costs you the most, and bring it to a call.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=p5-qbr-agenda-for-ai-renewals) Starts with a free one-hour consultation. [Or book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-qbr-agenda-for-ai-renewals)

## Sources

- [Microsoft 365 Copilot usage report](https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage)
- [GitHub Copilot metrics](https://docs.github.com/en/copilot/concepts/copilot-metrics)
- [Anthropic Usage and Cost API](https://platform.claude.com/docs/en/build-with-claude/usage-cost-api)
- [Gainsight: quarterly business review guide](https://www.gainsight.com/essential-guide/quarterly-business-review/)
- [**lowob** QBR template](https://lowob.com/research/qbr-template/)
- [**lowob**: what is a quarterly business review](https://lowob.com/research/what-is-a-quarterly-business-review/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The QBR agenda for AI-era renewals, slide by slide. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/qbr-agenda-for-ai-renewals/](https://lowob.com/research/qbr-agenda-for-ai-renewals/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked seat cut using the example numbers, and a clear start date for the renewal conversation.
- December 23, 2026: Corrected how many quarterly reviews fit before the notice date on a one-year term, and added sources for the price changes.
- December 20, 2026: First published.
