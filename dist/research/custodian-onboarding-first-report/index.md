# Custodian Onboarding: From First Meeting to First Report

Source: https://lowob.com/research/custodian-onboarding-first-report/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Distribution

> Summary: Map which entity signs, holds and reports before onboarding a custodian. Four handoffs, a first-report reconciliation test and transfer-out terms.

**Before onboarding a digital asset custodian, find out which entity signs the contract, which holds the assets and which produces reports, then trace one instruction through them.** The onboarding passes when the customer can reconcile an opening position, one approved movement and the closing position from the custodian's first report.

**IN SHORT:** Your investment committee and the people reconciling daily reports need different answers. Map entities to services, have the transfer-out conversation before you finish onboarding, and get qualified review for any contractual or regulatory conclusions.

## Key facts

|  |  |
| --- | --- |
| First question | Which entity signs and which holds the assets? |
| Handoffs | Diligence, setup, first activity, first report |
| Pass test | Reconcile opening, one movement and closing position |
| Discuss early | How the account transfers out |
| Regulatory context | SEC crypto custody proposal, October 1, 2026 (still a proposal, comments closed December 7) |

## What should you check when onboarding a custodian?

The first thing to ask a custody provider is which entity signs and which one actually holds the assets. Put the names next to the services they perform, and then ask how an operational instruction travels through those entities. Your investment committee and the person reconciling the daily report will need answers at different levels of detail.

Say you're setting up a hypothetical institutional account. Use one asset and a test environment or a permitted low-value process, and have the vendor describe the servicing entity and reporting, confirm approval roles and show how the first position statement reaches you. Then give your administrator a chance to compare it with the ledger and flag anything that doesn't match.

| Handoff | Evidence |
| --- | --- |
| Commercial diligence | Signed entity and service map matched to actual terms |
| Setup | Documented approvals and supported asset or account scope |
| First activity | Traceable instruction and confirmation |
| First report | Position, opening and closing activity, and a named exception owner |

Have the transfer-out discussion before you complete onboarding, and ask which instructions, approvals and records would travel with the account if you left. For contractual or regulatory conclusions, use the provider's documentation and qualified review. By the end you should be able to explain who holds the asset, who can act, how to prove the position, and what happens when it needs to move.

## What to check before you commit

**Tie diligence to an actual report.** Put the custodian's sample position report next to the contract, asset list and authorized instruction rules, and note which entity supplies each one. The SEC's October 2026 [custody proposal](https://www.sec.gov/rules-regulations/2026/10/s7-2026-35) shows which issues it's weighing for adviser and fund custody. Comments closed on December 7, 2026 and it's still a proposal, so for an actual deployment, go by current applicable requirements and qualified review.

For an illustrative onboarding, ask the customer to reconcile one opening position, one approved movement and the closing position. If the custodian's screen says a movement is complete and the administrator can't match it to the statement, the test hasn't passed. Ask whether custody, trading and withdrawal access depend on separate systems too. The test is over when the reporting owner can show what happened and who fixes an exception.

**What a clean first report looks like.** As an illustration, say the account opens with 10 units of one asset, you approve a withdrawal of 2, and the network fee is 0.01. The closing position should read 7.99. If the report shows 8, ask where the fee was charged, because it may have come out of a separate account your administrator can't see. If it shows 10, check the cutoff time, since 8 pm in New York is already the next day in UTC, and a custodian that closes its books in UTC will show an evening withdrawal in the next report. If it shows 7.99 without listing the fee on its own line, the total is right but your administrator can't tie it to the ledger. Agree the cutoff time, the treatment of fees and the person who answers for a mismatch before you move a larger balance, because each one is easier to settle with one small movement than with a month of them.

**Which problems should stop you.** In **lowob**'s view, they aren't all equal. If the entity holding the assets isn't the one named in the contract, stop there and get it corrected in writing, because a clean report from the wrong entity doesn't prove much. If the numbers don't reconcile and nobody at the custodian can say why, don't add to the balance, and run the same small movement again once they've explained it. A missing fee line or a different cutoff time is easier to live with, as long as the custodian puts in writing where the fee shows up and which time zone the report closes in, and your administrator agrees they can work with it.

## What lowob would do

1. Map each entity in the arrangement to the services it performs.
2. Trace how an instruction travels through those entities and who approves it.
3. Run one asset through a test or low-value process and get the first position statement.
4. Have your administrator reconcile it against your ledger.
5. Ask what instructions, approvals and records travel with the account if you leave.

## Common questions

### What should I ask a crypto custodian?

Ask which entity holds the assets, who can act on them, how positions are reported and how an account transfers out.

### Does the SEC regulate crypto custody?

Yes, for the firms it oversees. Registered investment advisers and funds already have custody rules, and what they mean for crypto depends on the firm and the assets. The SEC's October 2026 proposal would add crypto-specific rules, but it isn't final, so get qualified advice.

### What is the most important onboarding test?

Reconciling the custodian's first report against your own records.

### Why discuss leaving before joining?

Because once your assets are there, an unclear term on moving assets and records out is much harder to fix.

## Next move

Ask your custodian for a sample position report, put it next to the contract and note which entity produces each line.

Related: [Fintech go-to-market: trust and distribution](https://lowob.com/research/fintech-gtm-trust-distribution/)

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [SEC proposed custody rules, release IA-7023](https://www.sec.gov/files/rules/proposed/2026/ia-7023.pdf) and the [SEC page for file S7-2026-35](https://www.sec.gov/rules-regulations/2026/10/s7-2026-35), proposed October 1, 2026. More in **lowob**'s [note on the comment period](https://lowob.com/news/sec-crypto-custody-comments-dec-7/).

*Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Custodian Onboarding: From First Meeting to First Report. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/custodian-onboarding-first-report/](https://lowob.com/research/custodian-onboarding-first-report/)

BibTeX

```
@online{lowob2026custodianonboardingfirst,
  author  = {{lowob RESEARCH}},
  title   = {Custodian Onboarding: From First Meeting to First Report},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/custodian-onboarding-first-report/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added which first-report problems should stop an onboarding and which can be settled in writing.
- December 23, 2026: Added the date of the SEC's custody proposal and the close of its comment period, and a worked first report.
- Nov 29, 2026: First published.

[Review my route to market](https://lowob.com/the-read/)
