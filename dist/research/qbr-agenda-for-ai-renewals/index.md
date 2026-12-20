# The QBR agenda for AI-era renewals, slide by slide

Source: https://lowob.com/research/qbr-agenda-for-ai-renewals/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: A 12-slide QBR agenda for AI renewals: seat use, credits, cost per outcome and price-change risk, with the report that gives each metric.

<section id="answer">

**A QBR for an AI renewal needs the usual goals and value slides plus four new ones: seat use, consumption against allowance, cost per outcome and exposure to the vendor's price changes. Twelve slides cover it, and most of the numbers come from admin reports you already have. Where the vendor reports prompts instead of outcomes, you build the outcome slide yourself.**

</section>

**IN SHORT:** A QBR (quarterly business review) is a regular meeting where a vendor and a customer check whether the product is delivering. For AI tools, add slides that show who actually uses the seats, how fast credits burn and what a finished task costs. Those four slides are your bargaining position at renewal.

## Key facts

| Fact | Detail |
|---|---|
| Microsoft 365 Copilot usage report | Enabled users, active users, active users rate (active divided by enabled), total prompts, average prompts per user, adoption by app, per-user table ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage)) |
| Report periods | Last 7, 28, 90 or 180 days; 30 isn't listed ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage)) |
| GitHub Copilot metrics | Four dashboards (usage, code generation, impact and per-repository views); API and NDJSON exports with user-level detail; data within two full UTC days; retention not stated ([GitHub Docs](https://docs.github.com/en/copilot/concepts/copilot-metrics)) |
| Anthropic Usage and Cost Admin API | Usage by model, workspace and API key; daily cost report in USD; not available to Claude Enterprise or Team organizations; page marks it legacy ([Anthropic](https://platform.claude.com/docs/en/build-with-claude/usage-cost-api)) |
| Common cadence | Gainsight's guide describes a QBR as held once every three months ([Gainsight](https://www.gainsight.com/essential-guide/quarterly-business-review/)) |
| **lowob**'s existing template | 10 slides plus appendix; no AI usage, credits, seat-use or price-exposure slides ([lowob](https://lowob.com/research/qbr-template/)) |

## What is a QBR, and what changes for AI products?

A QBR is a standing review of a customer account, usually every quarter, covering goals, results and next steps. For AI products it changes because the cost depends on use. A normal software seat costs the same whether anyone logs in. An AI seat, a credit pool or a per-resolution price moves with usage, so the review has to show usage.

The generic version is in [what is a quarterly business review](https://lowob.com/research/what-is-a-quarterly-business-review/) and **lowob**'s [QBR template](https://lowob.com/research/qbr-template/). This page is the AI layer on top of them. Don't build a fourth generic QBR deck.

## How often should QBRs happen?

Every three months. That's Gainsight's own stated guidance, not a standard. For an AI contract with a one-year term, four reviews gives you a usable trend before the renewal call, and the last one should land at least 90 days before the notice date.

## What are the 12 slides?

Twelve slides, in this order. The first and last two are familiar. Slides 3, 5, 6 and 7 are the new ones.

1. **Why **lowob** is here.** The renewal date and the notice window.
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

From each vendor's admin reports, and the names and limits differ. **lowob** has mapped three so far.

| Metric | Microsoft 365 Copilot | GitHub Copilot | Anthropic API |
|---|---|---|---|
| Enabled vs active users | Enabled users, active users, active users rate | Usage metrics dashboard and API with user-level detail | Usage by workspace and API key |
| Prompts or requests | Total prompts, average prompts per user | Usage metrics, code generation | Usage by model, in 1-minute, 1-hour or 1-day buckets |
| Cost | Not in this report | Not in the pages **lowob** read | Daily cost report in USD; Priority Tier costs excluded |
| Period | 7, 28, 90 or 180 days | Data within two full UTC days; retention not stated | Daily buckets |
| Catch | "Active" means the user tried a user-initiated Copilot feature | Retention not stated | Not available to Claude Enterprise or Team organizations; marked legacy, with a Usage and Cost Analytics API (beta) recommended instead |


Fin, Zendesk AI agents and Notion AI aren't mapped yet. For any tool where the vendor doesn't report a metric you need, ask for it in the contract. A missing report is a negotiating point, not just an annoyance.

## How do you show value when the vendor reports prompts, not outcomes?

Build the outcome from your own systems. Prompts tell you the tool was used. They don't tell you what it produced. Take a number from where the work lands: tickets closed, drafts accepted, pull requests merged, hours logged. Divide the quarter's cost by that number. That's your cost per outcome.

Worked example, with invented figures: 200 seats enabled, 110 active, so the active users rate is 55%. Quarterly spend is $12,000 and 3,000 tickets were resolved with the tool's help, so $4 per resolved ticket. Both figures are illustrative.

## How do you turn the QBR into a stronger renewal position?

Use your own numbers to ask for something specific. **lowob**'s rule of thumb, which is **lowob**'s and not a benchmark: shrink seats when the active users rate stays below 60% for two quarters in a row. In the example above, 55% is below the line.

Then pair each slide with an ask.

- Low seat use: fewer seats, or a lower per-seat price.
- Credits close to the cap: a higher allowance at today's price, or an overage rate equal to the committed rate.
- Rising credit burn: a notice period before the vendor changes burn rates.
- A price change coming: a price lock for the renewal term.

Examples of price changes to check in this slide: Microsoft 365 Copilot Business has been offered at a first-year promotional price of $18, and **lowob**'s records show it moving to $21 after December 31, 2026; Zapier MCP calls become tasks on January 5, 2027; and Google Workspace's introductory discount ends February 9, 2027. Confirm each on the vendor's page before you present it. See [reduce AI seats before renewal](https://lowob.com/research/reduce-ai-seats-before-renewal/) for how to take a seat cut to the vendor.

## When should the renewal conversation start?

Earlier than most teams do. **lowob** has argued in [the renewal conversation should start ninety days earlier](https://lowob.com/research/the-renewal-conversation-should-start-ninety-days-earlier/) that the first call belongs well before the notice window. The notice period is set by your contract, so read it before you plan the calendar. **lowob** hasn't found a primary source for a standard renewal-timing figure, so no figure is quoted.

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

## What we'd do

1. Pull the admin report for each AI tool you pay for this week and save it.
2. Calculate the active users rate. If it's under 60%, flag the tool.
3. Write down the allowance, the burn rate and the overage price for each contract.
4. Pick one outcome per tool that your own systems can count.
5. Build the 12 slides from the agenda above, filling blanks with "not reported."
6. Book the next QBR at least 90 days before each notice date.

For help running an AI renewal, book a **lowob** READ at [lowob.com/contact/?offer=read](https://lowob.com/contact/?offer=read). Also see **lowob**'s [QBR that sells the renewal](https://lowob.com/research/the-qbr-that-sells-the-renewal/) and [AI renewal emails](https://lowob.com/research/ai-renewal-emails-that-get-a-better-price/).

## Common questions

### What is a QBR?

A quarterly business review, a standing meeting between a vendor and a customer to check results against goals. For an AI tool it also covers usage and cost.

### How often should QBRs happen?

Every three months, per Gainsight's guide. That's one company's guidance, not a standard.

### What metrics go in a QBR for an AI tool?

Enabled and active users, prompts per active user, credits used against allowance, cost per outcome and any coming price change. Which of these the vendor reports varies.

### Who attends a QBR?

The people who own the budget and the people who use the tool, plus the vendor's account lead. **lowob** hasn't found a primary source that sets an attendee list, so treat this as practice, not rule.

### How is an AI QBR different from a normal QBR?

The cost moves with use, so you add slides on seat use, consumption and cost per outcome. Everything else is the same.

## Sources

- [Microsoft 365 Copilot usage report](https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage)
- [GitHub Copilot metrics](https://docs.github.com/en/copilot/concepts/copilot-metrics)
- [Anthropic Usage and Cost API](https://platform.claude.com/docs/en/build-with-claude/usage-cost-api)
- [Gainsight: quarterly business review guide](https://www.gainsight.com/essential-guide/quarterly-business-review/)
- [lowob QBR template](https://lowob.com/research/qbr-template/)
- [lowob: what is a quarterly business review](https://lowob.com/research/what-is-a-quarterly-business-review/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Quarterly Business Review (QBR): Meaning, Agenda, Report](https://lowob.com/research/what-is-a-quarterly-business-review/)
- [QBR Template (Free, With Example)](https://lowob.com/research/qbr-template/)
- [The QBR That Sells the Renewal](https://lowob.com/research/the-qbr-that-sells-the-renewal/)
- [The Renewal Conversation Should Start Ninety Days Earlier](https://lowob.com/research/the-renewal-conversation-should-start-ninety-days-earlier/)
- [How to Cut AI Seats Before Renewal: Rules by Vendor](https://lowob.com/research/reduce-ai-seats-before-renewal/)
- [Six AI renewal emails that get a better price (templates)](https://lowob.com/research/ai-renewal-emails-that-get-a-better-price/)
- [How to Forecast Renewals and NRR, Step by Step](https://lowob.com/research/renewal-forecasting/)
- [Renewals and Expansion](https://lowob.com/research/renewals-and-expansion/)
