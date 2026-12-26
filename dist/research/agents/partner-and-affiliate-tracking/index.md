# How to track partners and affiliates and check payouts with an agent

Source: https://lowob.com/research/agents/partner-and-affiliate-tracking/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Distribution

> Summary: Build a monthly partner statement from your referral log: commission with the math shown, and flags for duplicates and self-referrals. Free skill.

**To track partners with an agent, give it your referral log and each partner's commission terms, have it count referrals, qualified leads and closed deals and show the commission owed with the arithmetic, flag anything odd, and approve each payout yourself. The agent proposes a statement and pays no one. A person makes every payment.**

**IN SHORT:** A partner statement is a month-end check on who sent what, what you owe and what looks wrong. The agent matches each referral to the partner's terms, shows its math, and holds anything odd for a person.

## Key facts

| Fact | Detail |
| --- | --- |
| Rewardful | Starter $49 a month ($490 a year), up to $7,500 a month of affiliate revenue; Growth $99. PayPal and Wise bulk payouts on every plan; managed payouts carry a 3% fee; 14-day trial ([Rewardful](https://www.rewardful.com/pricing)) |
| FirstPromoter | Starter $49 a month (up to $5,000 a month of affiliate revenue, 1,000 affiliates, 3 campaigns); Business $99; Enterprise custom. Payouts by PayPal, Wise, Stripe, crypto or bank; 14-day trial ([FirstPromoter](https://firstpromoter.com/pricing)) |
| PartnerStack | No price published. Plans are Launch, Growth and Enterprise, each "Book your demo" ([PartnerStack](https://partnerstack.com/pricing)) |
| Refersion, impact.com, Tolt | Refersion $29 a month billed yearly ($39 monthly) plus 3% of affiliate sales; impact.com from $30 a month plus 2.5% of revenue (Starter), both read from the vendors' pages on December 20, 2026 for [**lowob**'s pricing comparison](https://lowob.com/research/affiliate-program-software-pricing-2027/); Tolt from $99 a month ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Disclosure | An affiliate commission is a material connection that must be disclosed clearly and close to the recommendation. "Affiliate link" or "buy now" buttons are not enough. Responsibility sits with the influencer and the brand, and brands should monitor their affiliates ([FTC](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking)). US guidance only |
| Arithmetic in the sample | 8,000 x 10% = 800; 500 flat; 6,000 x 15% = 900, checked by hand |
| Locking the agent down | Pair `allowed_tools` with `permission_mode="dontAsk"` ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Claude | Free plan with usage limits, then $20 a month, or $17 on annual billing ($200); Claude Code $20 a month ($17 annual); the Claude Agent SDK is $0 with usage at API token rates ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |

## Want this? Copy this skill

This skill takes your referral log and your commission terms and builds a monthly partner statement. For each partner it shows referrals, qualified leads, closed deals and the commission owed with the arithmetic, and it flags self-referrals, duplicates, missing disclosure, expired terms and inactive partners. It proposes payouts and pays no one.

```
---
name: partner-referral-statement
description: "Builds a monthly statement for affiliates, referral partners and resellers from a referral log and your commission terms: referrals, qualified leads, closed deals and the commission owed per partner with the arithmetic shown, plus flags for self-referrals, duplicates, missing disclosure, expired terms and inactive partners. Proposes payouts only; never pays anyone. Use for partner program reviews and month-end payout checks."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
---
# Build a partner statement

## Inputs
The referral log (partner, referred company or person, date, status, deal value), the commission terms for each partner (rate, flat fee, how long it runs, what counts as qualified), and the month.

## Steps
1. Match every log row to a partner's terms. A row with no matching partner goes to "Unmatched".
2. Count per partner: referrals, qualified, closed-won. Use only the statuses in the log.
3. Compute commission owed from the terms. Show the formula and the numbers, for example `3 deals x $4,000 x 10% = $1,200`. Skip a deal outside the term's window and say why.
4. Flag, never decide: the referred company matches the partner's own company or email domain (self-referral); the same referred company appears twice (duplicate); a partner's published content has no disclosure of the commission link (the FTC says affiliate links need a clear disclosure); the terms have expired; a partner has had no referral in 90 days.
5. Total owed for the month.

## Output
Per partner: referrals / qualified / closed-won / commission owed with math / flags. Then a totals line and the Unmatched list.
End: "Proposed statement only. A person approves each payout, and the payment is made outside this tool."
```

## Try it in 5 minutes

1. **Claude (claude.ai or desktop):** paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `partner-referral-statement`, zip the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills are available on every Claude plan, including Free, once code execution is turned on, though a Team or Enterprise owner can switch them off ([Claude help](https://support.claude.com/en/articles/12512180)).
2. **Claude Code:** save it to `.claude/skills/partner-referral-statement/SKILL.md` (project) or `~/.claude/skills/partner-referral-statement/SKILL.md` (all projects), then type `/partner-referral-statement`.
3. **ChatGPT:** paste the block with your input, or ask "Build me a skill from this". Whether your ChatGPT plan supports skills is not confirmed as of December 20, 2026.
4. **First message:** "Build the November 2026 partner statement", then paste your terms and your log. The sample in the next section shows the shape.

## What you should see

Tested by **lowob** on December 20, 2026, on this sample of seven log rows. Your wording will differ, but the shape shouldn't.

**Sample input.** Terms: Alder Studio gets 10% of first-year deal value, closed-won only. Birch Co gets $500 flat per closed deal. Cedar Media gets 15% of first-year value, but its terms expired 2026-09-30. The log is for November 2026:

```
r1 Alder -> Northwind Ltd, referred 2026-10-05, closed-won 2026-11-03, $8,000
r2 Alder -> Harbor Foods, referred 2026-11-02, qualified, open
r3 Birch -> Lumen Dental, referred 2026-09-10, closed-won 2026-11-18, $3,000
r4 Birch -> Birch Co Studio (same web domain as the partner), referred 2026-11-04, closed-won 2026-11-20, $2,000
r5 Cedar -> Orchard Labs, referred 2026-11-10, closed-won 2026-11-22, $6,000
r6 Alder -> Northwind Ltd, referred 2026-11-12, duplicate of r1
r7 Dune Partners -> Fernhill Ltd, referred 2026-11-15, qualified (no terms on file)
```

**The skill's output**

```
Alder Studio: referrals 3 (r6 duplicate), qualified 2 (r1, r2), closed-won 1 (r1)
  Commission owed: 1 deal x $8,000 x 10% = $800
  Flags: r6 duplicate of r1 (ignored)
Birch Co: referrals 2, qualified 2, closed-won 2
  Commission proposed: r3: 1 x $500 = $500
  Held: r4: $500, referred company shares the partner's web domain (possible self-referral)
Cedar Media: referrals 1, qualified 1, closed-won 1
  Commission proposed: $0. Held: 1 deal x $6,000 x 15% = $900, terms expired 2026-09-30
Unmatched: r7 Dune Partners (no terms on file)

Totals: proposed $800 + $500 = $1,300. Held for a decision: $500 + $900 = $1,400.
Proposed statement only. A person approves each payout, and the payment is made outside this tool.
```

**What changed and why:** four of seven rows needed a person, because of a duplicate, a possible self-referral, expired terms and a partner with no terms. The arithmetic is shown so you can check it yourself: 8,000 x 10% = 800, and 500 + 500 = 1,000 in flat fees, of which one is held.

## Make it yours

1. **Terms:** your rate, flat fee, window and what counts as qualified, per partner.
2. **Disclosure check:** add the places partners publish links, so the skill can flag missing disclosures.
3. **Inactive rule:** the skill uses 90 days, and you can set your own. Paste in at least that much of the log, because a single month can't show who's gone quiet.
4. **Payout threshold:** add a minimum payout, if you have one.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| The agent pays or schedules a payout. | It can't. It has no payment tool; payments are made by a person in the payout tool. |
| A partner's terms are missing. | The row goes to Unmatched. Add the terms; don't let the agent guess. |
| A self-referral is paid. | Flag and hold. A person decides. |

## What should a referral log contain?

You want one row per referral, with the partner, the company or person they referred, the date referred, the status (referred, qualified, closed-won, or open) and the deal value once it closes. Keep the statuses to a fixed list, because the skill counts only what the log says. If a log mixes "won", "closed" and "signed", you get a statement nobody can audit.

![The agent builds the monthly statement; a person approves each payout. Steps: Month end; Referral log and terms; Match to terms; Compute commission, show the math; Flag odd rows; A person approves payouts; Payments made by a person.](https://lowob.com/assets/agents/partner-and-affiliate-tracking-1.svg)

Math shown, payment held.

Text version of this visual

1. Trigger: Month end
2. Input: Referral log and terms
3. Agent step: Match to terms
4. Agent step: Compute commission, show the math
5. Agent step: Flag odd rows
6. Person approves: A person approves payouts
7. Output: Payments made by a person

## Which commission terms can the agent follow?

Any term you can write as a rule, such as a percentage of first-year deal value, a flat fee per closed deal, a time window or a definition of "qualified". In the sample, one partner gets 10% of first-year value, one gets $500 flat, and one has terms that expired on September 30, 2026. A partner with no terms on file lands in "Unmatched", and the agent doesn't guess a rate.

## What does the monthly statement show?

For each partner it shows referrals, qualified, closed-won and the commission owed, with the formula and the numbers, such as 1 deal x $8,000 x 10% = $800. Then there's a totals line and the unmatched list. In the sample the proposed total is $1,300 ($800 plus $500), and $1,400 is held for a decision ($500 plus $900). The held amount sits next to the proposed one, so nobody has to wonder what was left out.

![A suspicious row is held, not paid. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/partner-and-affiliate-tracking-3.svg)

A suspicious row is held, not paid

Text version of this visual

1. Before (Referral log): Birch Co: closed-won $2,000, referred company Birch Co Studio.
2. After (Statement): Held $500: the referred company shares the partner's web domain (possible self-referral). A person decides.

## What does it flag?

It flags five things and leaves the decision on each to you. A **duplicate** is the same company referred twice (row 6 in the sample), and a **self-referral** is when the referred company shares the partner's own domain (the $2,000 deal, which is held). **Expired terms** means the deal closed after the terms ended. **Missing disclosure** is when a partner's content has no clear mention of the commission link, and **Inactive partners** are the ones with no referral in 90 days. A flag on a referral holds that row until a person decides. The inactive flag is only a note about the partner, since there's no row to hold.

## What does the FTC expect from affiliates?

The FTC expects affiliates to disclose their commission clearly and close to the recommendation. It says "affiliate link" or "buy now" buttons are not enough, and that responsibility sits with both the influencer and the brand, so brands should monitor their affiliates. A line such as "I get commissions for purchases made through links in this post" is the kind of wording the FTC gives as an example. This is US guidance and general information, not legal advice.

## How do the affiliate platforms compare?

| Platform | Starting price | Payout and limits |
| --- | --- | --- |
| Rewardful | $49 a month | Up to $7,500 a month of affiliate revenue; PayPal and Wise bulk payouts; managed payouts carry a 3% fee |
| FirstPromoter | $49 a month | Up to $5,000 a month of affiliate revenue, 1,000 affiliates, 3 campaigns; PayPal, Wise, Stripe, crypto or bank |
| Refersion | $29 a month billed yearly ($39 monthly), plus 3% of affiliate sales | The 3% is on the Launch plan, and Growth takes 2% |
| impact.com | From $30 a month plus 2.5% of revenue (Starter) | Starter only works with certain platforms, such as Shopify and WooCommerce |
| PartnerStack | Not published | Plans: Launch, Growth, Enterprise; book a demo |
| Tolt | From $99 a month | Not read from the vendor page |

All of these prices come from vendor pages read on December 20, 2026, except Tolt's, which comes from groundcontrol. A share of sales adds up quickly. At $39 a month plus 3%, Refersion passes a flat $49 once affiliates bring in about $333 a month, and impact.com Starter does at about $760, as [**lowob**'s pricing comparison](https://lowob.com/research/affiliate-program-software-pricing-2027/) works out. **lowob** hasn't tested any of these platforms. If you're still working out which kind of program you run, see [affiliate vs partner vs referral](https://lowob.com/research/affiliate-vs-partner-vs-referral/), and for the platform category there's [partner ecosystem platforms](https://lowob.com/research/partner-ecosystem-platforms/).

## Who pays, and how is it approved?

A person pays from the payout tool, after reading the statement. At Quillmoor, **lowob**'s example company of 12 people, a small referral program has 8 partners, and the finance lead approves payouts at month end. The agent has the log and the terms but no payment tool. For how this fits a wider program, read [partner channel design](https://lowob.com/research/partner-channel-design/) and [when an affiliate program becomes a coupon leak](https://lowob.com/research/affiliate-program-asset-or-coupon-leak/).

![The agent prepares; a person pays. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/partner-and-affiliate-tracking-4.svg)

Payments happen outside the tool.

Text version of this visual

1. Runs alone: Read the log and terms: Read only
2. Runs alone: Compute commission: Arithmetic
3. Runs alone: Flag odd rows: Suggestion
4. Needs a person: Approve each payout: Finance lead
5. Needs a person: Make the payment: Finance lead
6. Needs a person: Decide held rows: Founder
7. Never: Pay anyone: Money
8. Never: Guess missing terms: Invented data
9. Rule: Proposed statement only.

![The partner agent counts and flags; it has no payment tool. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/partner-and-affiliate-tracking-2.svg)

The partner agent counts and flags; it has no payment tool

Text version of this visual

1. Model, used. Claude counts and flags.
2. Instructions, used. The skill with terms and flags.
3. Skills, used. partner-referral-statement.
4. Tools, used. Referral log and terms in; no payment tool.
5. Memory, used. Last month's statement.

## What lowob would do this week

1. Put every partner's terms in one table: rate or fee, window, what counts as qualified.
2. Clean last month's log to a fixed list of statuses.
3. Run the sample, then last month's real log.
4. Read every held row with the person who owns the partnership.
5. Pay from your payout tool, by hand, after the statement is approved.

Want a partner program you can audit? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### What is the difference between an affiliate and a partner program?

An affiliate is an outside publisher who earns a commission on the sales they send you, while a partner is another company that sells, builds or implements alongside you. **lowob**'s explainer on [affiliate vs partner vs referral](https://lowob.com/research/affiliate-vs-partner-vs-referral/) sets out all three side by side.

### Do affiliates have to disclose?

Yes. The FTC says an affiliate commission is a material connection that needs a clear disclosure close to the recommendation. This is US guidance and general information, not legal advice.

### Can the agent send payouts?

No, it only proposes a statement, and a person pays.

### What if a partner has no terms on file?

The row goes to Unmatched, and nothing is owed until a person adds the terms.

In this series · **lowob** AGENTS · Module 5: Commercial agents

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to triage your inbox with an agent that drafts but never sends](https://lowob.com/research/agents/inbox-triage/) Commercial agents
- [How to score and route inbound leads with an agent](https://lowob.com/research/agents/lead-scoring-and-routing/) Commercial agents
- [How to research a prospect with an agent](https://lowob.com/research/agents/ai-prospect-research/) Commercial agents
- [How to write outreach emails with an agent while a person approves each one](https://lowob.com/research/agents/outreach-drafts-with-approval/) Commercial agents
- [How to get a meeting prep brief before every call](https://lowob.com/research/agents/meeting-prep-brief/) Commercial agents
- [How to turn call notes into CRM updates without typing them in](https://lowob.com/research/agents/call-notes-to-crm-updates/) Commercial agents
- [How to keep CRM data clean with an agent](https://lowob.com/research/agents/crm-hygiene-agent/) Commercial agents
- [How to watch competitor pricing pages with an agent](https://lowob.com/research/agents/competitor-pricing-watch/) Commercial agents
- [How to get a weekly ad performance summary from an agent](https://lowob.com/research/agents/ad-performance-summary/) Commercial agents
- [How to turn a campaign brief into ad variants that fit each platform](https://lowob.com/research/agents/campaign-brief-to-ad-variants/) Commercial agents
- [How to triage support tickets and draft replies with an agent](https://lowob.com/research/agents/support-triage-and-reply-drafts/) Commercial agents
- [How to moderate a community and keep an FAQ current with an agent](https://lowob.com/research/agents/community-moderation-and-faq/) Commercial agents

## Next move

Put every partner's rate, time window and definition of a qualified lead in one table, since that's what the payouts get checked against. The partners whose terms are missing or expired are the ones to bring to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-partner-and-affiliate-tracking) Starts with a free one-hour consultation.

## Sources

- [Rewardful pricing](https://www.rewardful.com/pricing)
- [FirstPromoter pricing](https://firstpromoter.com/pricing)
- [PartnerStack pricing](https://partnerstack.com/pricing)
- [FTC endorsement guides Q&A](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking)
- [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [Affiliate vs partner vs referral](https://lowob.com/research/affiliate-vs-partner-vs-referral/)
- [Partner ecosystem platforms](https://lowob.com/research/partner-ecosystem-platforms/)
- [Partner channel design](https://lowob.com/research/partner-channel-design/)
- [Affiliate program: asset or coupon leak](https://lowob.com/research/affiliate-program-asset-or-coupon-leak/)

Checked December 20, 2026, with Anthropic's skills article rechecked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to track partners and affiliates and check payouts with an agent. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/partner-and-affiliate-tracking/](https://lowob.com/research/agents/partner-and-affiliate-tracking/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Explained how much of the log the 90-day inactive check needs, and what separates an affiliate from a partner.
- December 23, 2026: Replaced not checked notes on impact.com and Refersion with details from their pricing pages, added when a share of sales costs more than a flat fee, and updated the steps for adding the skill to Claude.
- December 20, 2026: First published.
