# How to track partners and affiliates and check payouts with an agent

Source: https://lowob.com/research/agents/partner-and-affiliate-tracking/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Distribution

> Summary: Build a monthly partner statement from your referral log: commission with the math shown, and flags for duplicates and self-referrals. Free skill.

<section id="answer">

**To track partners with an agent, give it your referral log and each partner's commission terms, have it count referrals, qualified leads and closed deals and show the commission owed with the arithmetic, flag anything odd, and approve each payout yourself. The agent proposes a statement and pays no one. A person makes every payment.**

</section>

**IN SHORT:** A partner statement is a month-end check: who sent what, what you owe, and what looks wrong. The agent matches each referral to the partner's terms and shows its math. Anything odd is held for a person.

## Key facts

| Fact | Detail |
|---|---|
| Rewardful | Starter $49 a month ($490 a year), up to $7,500 a month of affiliate revenue; Growth $99. PayPal and Wise bulk payouts on every plan; managed payouts carry a 3% fee; 14-day trial ([Rewardful](https://www.rewardful.com/pricing)) |
| FirstPromoter | Starter $49 a month (up to $5,000 a month of affiliate revenue, 1,000 affiliates, 3 campaigns); Business $99; Enterprise custom. Payouts by PayPal, Wise, Stripe, crypto or bank; 14-day trial ([FirstPromoter](https://firstpromoter.com/pricing)) |
| PartnerStack | No price published. Plans are Launch, Growth and Enterprise, each "Book your demo" ([PartnerStack](https://partnerstack.com/pricing)) |
| Refersion, impact.com, Tolt | Refersion $29 a month billed yearly ($39 monthly) plus 3% of affiliate sales; impact.com from $30 a month plus 2.5% of revenue (Starter), a figure groundcontrol lists as not checked; Tolt from $99 a month ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Disclosure | An affiliate commission is a material connection that must be disclosed clearly and close to the recommendation. "Affiliate link" or "buy now" buttons are not enough. Responsibility sits with the influencer and the brand, and brands should monitor their affiliates ([FTC](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking)). US guidance only |
| Arithmetic in the sample | 8,000 x 10% = 800; 500 flat; 6,000 x 15% = 900, checked by hand |
| Locking the agent down | Pair `allowed_tools` with `permission_mode="dontAsk"` ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Claude | $20 a month, or $17 on annual billing ($200); Claude Code $20 a month ($17 annual); the Claude Agent SDK is $0 with usage at API token rates ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |

## Want this? Copy this skill

This skill builds a monthly partner statement from your referral log and your commission terms: referrals, qualified leads, closed deals and the commission owed per partner with the arithmetic shown, plus flags for self-referrals, duplicates, missing disclosure, expired terms and inactive partners. It proposes payouts and pays no one.

```markdown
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

1. **Claude (claude.ai or desktop):** paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `partner-referral-statement`, zip the folder and upload it at Customize > Skills > + > Upload a skill. This needs code execution turned on.
2. **Claude Code:** save it to `.claude/skills/partner-referral-statement/SKILL.md` (project) or `~/.claude/skills/partner-referral-statement/SKILL.md` (all projects), then type `/partner-referral-statement`.
3. **ChatGPT:** paste the block with your input, or ask "Build me a skill from this". Whether your ChatGPT plan supports skills is not confirmed as of December 20, 2026.
4. **First message:** "Build the November 2026 partner statement", then paste your terms and your log. The sample in the next section shows the shape.

## What you should see

*Tested by **lowob** on December 20, 2026, on this sample of seven log rows. Your wording will differ; the shape should not.*

**Sample input.** Terms: Alder Studio gets 10% of first-year deal value, closed-won only. Birch Co gets $500 flat per closed deal. Cedar Media gets 15% of first-year value, but its terms expired 2026-09-30. The log is for November 2026:

```text
r1 Alder -> Northwind Ltd, referred 2026-10-05, closed-won 2026-11-03, $8,000
r2 Alder -> Harbor Foods, referred 2026-11-02, qualified, open
r3 Birch -> Lumen Dental, referred 2026-09-10, closed-won 2026-11-18, $3,000
r4 Birch -> Birch Co Studio (same web domain as the partner), referred 2026-11-04, closed-won 2026-11-20, $2,000
r5 Cedar -> Orchard Labs, referred 2026-11-10, closed-won 2026-11-22, $6,000
r6 Alder -> Northwind Ltd, referred 2026-11-12, duplicate of r1
r7 Dune Partners -> Fernhill Ltd, referred 2026-11-15, qualified (no terms on file)
```

**The skill's output**

```text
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

**What changed and why:** three of seven rows needed a person (a duplicate, a possible self-referral, expired terms), and the arithmetic is shown so it can be checked. Check it yourself: 8,000 x 10% = 800; 500 + 500 = 1,000 in flat fees, of which one is held.

## Make it yours

1. **Terms:** your rate, flat fee, window and what counts as qualified, per partner.
2. **Disclosure check:** add the places partners publish links, so the skill can flag missing disclosures.
3. **Inactive rule:** the skill uses 90 days. Set yours.
4. **Payout threshold:** add a minimum payout, if you have one.

## When it goes wrong

| What you see | What to do |
|---|---|
| The agent pays or schedules a payout. | It can't. It has no payment tool; payments are made by a person in the payout tool. |
| A partner's terms are missing. | The row goes to Unmatched. Add the terms; don't let the agent guess. |
| A self-referral is paid. | Flag and hold. A person decides. |

## What should a referral log contain?

One row per referral: the partner, the referred company or person, the date referred, the status (referred, qualified, closed-won, or open) and the deal value once it closes. Keep the statuses to a fixed list, because the skill counts only what the log says. A log that mixes "won", "closed" and "signed" produces a statement nobody can audit.

Visual: The agent builds the monthly statement; a person approves each payout

1. Trigger: Month end
2. Input: Referral log and terms
3. Agent step: Match to terms
4. Agent step: Compute commission, show the math
5. Agent step: Flag odd rows
6. Person approves: A person approves payouts
7. Output: Payments made by a person

## Which commission terms can the agent follow?

Any term you can write as a rule: a percentage of first-year deal value, a flat fee per closed deal, a time window, a definition of "qualified". In the sample, one partner gets 10% of first-year value, one gets $500 flat, and one has terms that expired on September 30, 2026. A partner with no terms on file lands in "Unmatched". The agent doesn't guess a rate.

## What does the monthly statement show?

Per partner: referrals, qualified, closed-won and the commission owed, with the formula and the numbers, such as 1 deal x $8,000 x 10% = $800. Then a totals line and the unmatched list. In the sample the proposed total is $1,300 ($800 plus $500), and $1,400 is held for a decision ($500 plus $900). Seeing the held amount next to the proposed one is the point: nobody has to wonder what was left out.

Visual: A suspicious row is held, not paid

1. Before (Referral log): Birch Co: closed-won $2,000, referred company Birch Co Studio.
2. After (Statement): Held $500: the referred company shares the partner's web domain (possible self-referral). A person decides.

## What does it flag?

Five things, never decided by the agent. A **duplicate**: the same company referred twice (row 6 in the sample). A **self-referral**: the referred company shares the partner's own domain (the $2,000 deal, held). **Expired terms**: the deal closed after the terms ended. **Missing disclosure**: a partner's content has no clear mention of the commission link. **Inactive partners**: no referral in 90 days. Each flag holds the row until a person decides.

## What does the FTC expect from affiliates?

That a commission is disclosed clearly and close to the recommendation. The FTC says "affiliate link" or "buy now" buttons are not enough, and that responsibility sits with both the influencer and the brand, so brands should monitor their affiliates. A line such as "I get commissions for purchases made through links in this post" is the kind of wording the FTC gives as an example. This is US guidance and general information, not legal advice.

## How do the affiliate platforms compare?

| Platform | Starting price | Payout and limits |
|---|---|---|
| Rewardful | $49 a month | Up to $7,500 a month of affiliate revenue; PayPal and Wise bulk payouts; managed payouts carry a 3% fee |
| FirstPromoter | $49 a month | Up to $5,000 a month of affiliate revenue, 1,000 affiliates, 3 campaigns; PayPal, Wise, Stripe, crypto or bank |
| Refersion | $29 a month billed yearly, plus 3% of affiliate sales | Not read from the vendor page |
| impact.com | From $30 a month plus 2.5% of revenue (Starter) | Not checked |
| PartnerStack | Not published | Plans: Launch, Growth, Enterprise; book a demo |
| Tolt | From $99 a month | Not read from the vendor page |

Prices for Rewardful, FirstPromoter and PartnerStack come from vendor pages read on December 20, 2026; the others come from groundcontrol. **lowob** hasn't tested any of these platforms. For which kind of program you actually run, see [affiliate vs partner vs referral](https://lowob.com/research/affiliate-vs-partner-vs-referral/); for the platform category, [partner ecosystem platforms](https://lowob.com/research/partner-ecosystem-platforms/).

## Who pays, and how is it approved?

A person pays, from the payout tool, after reading the statement. At Quillmoor, **lowob**'s example company of 12 people, a small referral program has 8 partners, and the finance lead approves payouts at month end. The agent has the log and the terms, and no payment tool. For how this fits a wider program, read [partner channel design](https://lowob.com/research/partner-channel-design/) and [when an affiliate program becomes a coupon leak](https://lowob.com/research/affiliate-program-asset-or-coupon-leak/).

Visual: The agent prepares; a person pays

1. Runs alone: Read the log and terms: Read only
2. Runs alone: Compute commission: Arithmetic
3. Runs alone: Flag odd rows: Suggestion
4. Needs a person: Approve each payout: Finance lead
5. Needs a person: Make the payment: Finance lead
6. Needs a person: Decide held rows: Founder
7. Never: Pay anyone: Money
8. Never: Guess missing terms: Invented data
9. Rule: Proposed statement only.
Visual: The partner agent counts and flags; it has no payment tool

1. Model, used. Claude counts and flags.
2. Instructions, used. The skill with terms and flags.
3. Skills, used. partner-referral-statement.
4. Tools, used. Referral log and terms in; no payment tool.
5. Memory, used. Last month's statement.

## What we'd do this week

1. Put every partner's terms in one table: rate or fee, window, what counts as qualified.
2. Clean last month's log to a fixed list of statuses.
3. Run the sample, then last month's real log.
4. Read every held row with the person who owns the partnership.
5. Pay from your payout tool, by hand, after the statement is approved.

Want a partner program you can audit? **lowob** SYNAPSE engagements are starting from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### What is the difference between an affiliate and a partner program?

It comes down to who the partner is and how they're paid. **lowob**'s explainer on affiliate vs partner vs referral sets out the three side by side.

### Do affiliates have to disclose?

Yes. The FTC says an affiliate commission is a material connection that needs a clear disclosure close to the recommendation. This is US guidance and general information, not legal advice.

### Can the agent send payouts?

No. It proposes a statement and a person pays.

### What if a partner has no terms on file?

The row goes to Unmatched and nothing is owed until a person adds the terms.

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

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Affiliate vs Referral vs Partner Program: Key Differences and What Each Pays](https://lowob.com/research/affiliate-vs-partner-vs-referral/)
- [AI Agents in Partners and Distribution: What Works and What Leaks](https://lowob.com/research/ai-agents-in-partners-and-distribution/)
- [Partner Channel Design](https://lowob.com/research/partner-channel-design/)
- [Partner Ecosystem Platforms Compared: PartnerStack, Impact, Crossbeam](https://lowob.com/research/partner-ecosystem-platforms/)
- [Build an Affiliate Program Without Paying for Coupon Leaks](https://lowob.com/research/affiliate-program-asset-or-coupon-leak/)
- [AI Agents in Commercial Operations: The RevOps Tasks Worth Handing Over](https://lowob.com/research/ai-agents-in-commercial-operations/)
