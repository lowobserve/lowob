# How to Negotiate an AI Software Contract: Caps, Credits and Outcome Terms

Source: https://lowob.com/research/how-to-negotiate-an-ai-software-contract/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Revenue

> Summary: How to negotiate an AI software contract: fix the billable unit, cap spend, win credit rollover or true-up, and get notice before metric or price changes.

To negotiate an AI software contract, fix the billable unit and its definition in the order form, cap spend with alerts and a pause option, secure rollover or a true-up on prepaid credits, and get written notice before any metric or price change. Vendors' published terms show the defaults, which are mostly written for the seller, but they're a starting point you can push on.

The terms that matter follow from the pricing model. **lowob**'s pricing hub, [Seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/), defines each contract term and why it exists. This page is the buyer's side: what to ask for, what to settle for, and which published precedent to point to.

## What should you negotiate first in an AI contract?

Negotiate the billable unit and its definition first, because every other number depends on it. Put the definition itself in the order form and not a link to a help page, which the vendor can edit.

Intercom's 2026 change shows why. Its unit widened from resolutions to outcomes, which now include procedure handoffs to a person or a workflow. A buyer who budgeted on resolutions pays for more events at the same rate. [Per-resolution vs per-outcome pricing](https://lowob.com/research/per-resolution-vs-per-outcome-pricing/) recounts a month under both definitions. Ask for the old unit to hold until renewal if the vendor changes it. Intercom renamed itself Fin in May 2026, and [Salesforce completed its acquisition of it](https://investor.salesforce.com/news/news-details/2026/Salesforce-Completes-Acquisition-of-Fin/default.aspx) on September 10, 2026.

## Which AI contract clauses matter most?

Ten clauses carry most of the cost risk. The table gives an opening ask, a fallback and a published precedent for each, all checked on vendors' pages on November 16, 2026 unless dated otherwise.

| Clause | Opening ask | Fallback | Published precedent |
| --- | --- | --- | --- |
| Billable unit | Definition in the order form, fixed for the term | Old unit honored until renewal | Intercom moved to outcomes on March 12, 2026 |
| Change notice | 90 days' written notice of any unit or rate change | 30 days, with a right to exit | Zendesk gives 30 days' notice before moving accounts to resolution tiers |
| Spend cap | Hard monthly cap per agent and per account | Pause at the limit, with alerts before it | Zendesk lets accounts pause AI features or pay overages as they go |
| Overage rate | Same rate as committed usage | A capped premium over the committed rate | Salesforce: "no overage penalty", billed monthly in arrears at the contracted rate |
| Credit rollover | Full rollover for one term | Partial rollover, or a smaller commitment | Salesforce: unused Flex Credits do not roll over |
| True-up | Under-use credited against renewal | Shortfall payable only at an agreed rate | Salesforce Pre-Commit: "True-up at term end if usage is below commitment" |
| Promotional price | Promotion locked for the whole term | Renewal capped at list price | Microsoft: $18 for the first year only; list $21 |
| Choice of unit | Right to switch billing units mid-term | Switch at renewal without penalty | Salesforce: Flex Credits and Conversations not supported in the same org |
| Data residency | Residency at no uplift | Uplift fixed in the price | Anthropic: 1.1 times token prices for US-only inference |
| Billing evidence | Monthly export of every billable event | Quarterly sample with reasons | Zendesk: a language model verifies each conversation |

## How do you cap AI spend in a contract?

Ask for a hard cap that actually stops spend, which an alert on its own won't do. Zendesk's help center already offers the choice to "automatically pause features" at the limit or "pay for overages as you go". Microsoft's pricing page says administrators manage spending for usage-based Copilot features in Cost Management in the "Microsoft 365 admin center".

Agents need their own caps, because one looping agent can spend a team's budget. Ask whether caps can be set per agent, and route agent calls you build yourself through an [LLM gateway](https://lowob.com/research/what-is-an-llm-gateway/) that enforces them.

## Can you get unused AI credits to roll over?

Sometimes you can get unused AI credits to roll over, but the published defaults say no. Salesforce's page says unused Flex Credits do not roll over into later terms, and Zendesk's says automated resolutions don't roll over to the next usage period.

If rollover is refused, commit lower and pay as you go for the rest. Microsoft's prepaid plan for Copilot Credits offers savings of up to 20% for paying up front, with "automatic pay-as-you-go coverage when prepaid credits run out", per its Copilot Studio page. A smaller commitment with that kind of cover often beats a larger one that expires. Ask what Salesforce's Pre-Commit true-up means in money before signing it, and check that you can get it, since Salesforce's page listed it as "Widely available later this year" on December 23, 2026. [AI credits explained](https://lowob.com/research/ai-credits-explained/) shows how to size the first commitment.

## How do you negotiate seat prices and renewals?

Trade a longer term for a better price, and cap the renewal. Monthly billing costs more. As checked on November 16, 2026, Microsoft lists Copilot Business at $25.20 per user a month billed monthly against $21 billed annually, while OpenAI lists ChatGPT Business at $25 against $20.

**When monthly is the better deal:** at those list prices, a year of Copilot Business is $252, which is exactly 10 months at the monthly rate. A year of ChatGPT Business is $240, or a little under 10 months. So if there's a real chance you'd drop a seat before month 10, pay monthly for it, and keep the annual plan for seats people already use every week.

Any promotion needs a renewal clause. Microsoft's $18 first-year price is for purchases from July 1 to December 31, 2026, so check the current price after that. List is $21 billed yearly, and without a cap, year two renews at list. Microsoft also gives a 7-day window for a prorated refund after a paid subscription begins, so test seat counts quickly. [AI assistant pricing compared](https://lowob.com/research/ai-assistant-pricing-compared-2026/) lists the seat prices side by side.

## What should you bring to the negotiation?

You'll want your own usage data, your cost per task and a credible alternative. Vendors negotiate on their averages, and you should negotiate on your own numbers.

Bring three months of usage by user or agent, the cost per completed task for each tool, and a quote or published price from a competitor. [Value-based pricing](https://lowob.com/research/what-is-value-based-pricing/) explains why the buyer's next best alternative sets the ceiling. Kyle Poyar's May 2026 survey found 70% of sellers said AI spend comes out of customers' technology or software budgets, so expect procurement to compare AI lines with other software. Record the outcome of each negotiation with its reason and owner, so the renewal starts from evidence.

## What lowob would do

- **Fix the unit first.** The definition belongs in the order form, with the old unit held until renewal.
- **Cap it. An alert alone is too little.** Ask for a pause at the limit and caps per agent.
- **Commit below forecast.** Without rollover, a smaller prepaid amount plus pay-as-you-go is safer.
- **Cap the renewal.** First-year promotions renew at list unless the contract says otherwise.

## Common questions

### What should be in an AI software contract?

An AI software contract should include a written definition of the billable unit, the rate for each unit, a spend cap or pause option, the overage rate, rollover or true-up terms for prepaid credits, notice before any unit or price change, a renewal cap, data residency terms and the right to export the events behind each charge. Vendors' published defaults favor the seller on most of these.

### Can you negotiate AI credit rollover?

You can ask, but published defaults usually refuse it. Salesforce's pricing page, checked in November 2026, says unused Flex Credits do not roll over into later terms. If rollover is refused, commit below your forecast and pay as you go above it. Microsoft's prepaid Copilot Credit plan, for example, switches to pay-as-you-go when credits run out.

### How do you avoid surprise AI bills?

Negotiate a hard spend cap that pauses usage at a limit, with alerts before it, and set caps per agent as well as per account. Zendesk already lets accounts pause AI features or pay overages as they go. Recalculate cost per completed task each month, because burn rates, units and agent behavior can all change mid-term.

### Should you sign an annual or monthly AI contract?

An annual contract is cheaper if you'll keep the seat for about 10 months or more. As checked in November 2026, Microsoft lists Copilot Business at $21 annually against $25.20 monthly, and OpenAI lists ChatGPT Business at $20 against $25. Monthly suits a pilot whose seat count isn't proven yet, and once weekly use per seat is known, move to annual and cap the renewal price.

## Sources and notes

- [Salesforce, Salesforce signs definitive agreement to acquire Fin](https://www.salesforce.com/news/press-releases/2026/06/15/salesforce-signs-definitive-agreement-to-acquire-fin/), June 15, 2026. Vendor press release; Fin is the former Intercom.
- [Intercom Help Center, Understanding Fin outcomes](https://www.intercom.com/help/en/articles/13513868-understanding-fin-outcomes), accessed November 16, 2026. Vendor documentation.
- [Salesforce, Agentforce pricing](https://www.salesforce.com/agentforce/pricing/), accessed December 23, 2026. Vendor pricing page; source of rollover, overage, true-up and mixing terms; subject to change.
- [Zendesk Help Center, Upgrading from automated resolutions to resolution allowances](https://support.zendesk.com/hc/en-us/articles/10479528943130), accessed November 16, 2026. Vendor documentation; source of pause, rollover and notice terms.
- [Zendesk Help Center, About automated resolution tiers](https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers), accessed November 16, 2026. Vendor documentation.
- [Microsoft, Microsoft 365 Copilot plans and pricing](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing), accessed November 16, 2026. Vendor pricing page; US prices; promotion and refund terms.
- [Microsoft, Copilot Studio plans and pricing](https://www.microsoft.com/en-us/copilot/pricing/copilot-studio), accessed November 16, 2026. Vendor pricing page.
- [OpenAI Help Center, ChatGPT Business](https://help.openai.com/en/articles/8792828), accessed November 16, 2026. Vendor documentation.
- [Anthropic, Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing), accessed November 16, 2026. Vendor list prices; source of the data residency multiplier.
- [Kyle Poyar, Growth Unhinged: The state of B2B monetization in 2026](https://growthunhinged.com/p/the-state-of-b2b-monetization-in-2026), May 13, 2026. Newsletter survey supported by Metronome; seller-reported.
- The opening asks and fallbacks are **lowob**'s negotiating guidance. Vendors haven't published these terms.

[Salesforce, Salesforce Completes Acquisition of Fin](https://investor.salesforce.com/news/news-details/2026/Salesforce-Completes-Acquisition-of-Fin/default.aspx), September 10, 2026. Vendor press release.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to Negotiate an AI Software Contract: Caps, Credits and Outcome Terms. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-negotiate-an-ai-software-contract/](https://lowob.com/research/how-to-negotiate-an-ai-software-contract/)

BibTeX

```
@online{lowob2026howtonegotiateanaisoftwa,
  author  = {{lowob RESEARCH}},
  title   = {How to Negotiate an AI Software Contract: Caps, Credits and Outcome Terms},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-11-16},
  url     = {https://lowob.com/research/how-to-negotiate-an-ai-software-contract/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the point where an annual seat becomes cheaper than a monthly one, which is about 10 months.
- December 23, 2026: Added the source for Salesforce completing its Fin acquisition, moved to the US Agentforce pricing page and noted that Pre-Commit was not yet widely available.
- Nov 16, 2026: First published.

## Next move

Take your next AI renewal and mark each of the ten clauses in the table as agreed, missing or vendor default. Send the vendor your opening asks on the missing ones 90 to 120 days before the notice date.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
