# Lead Scoring vs Account Scoring

Source: https://lowob.com/research/lead-scoring-vs-account-scoring/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-07
Updated: 2026-12-23
Function: Growth

> Summary: Lead scoring ranks individual people; account scoring ranks companies by fit and buying-group engagement. How they differ, and how to combine the two.

Lead scoring ranks individual people by how well they fit your ideal customer and how engaged they are. Account scoring ranks companies, combining how well the company fits with the engagement of everyone you know there. Lead scores answer "who should we call?"; account scores answer "which companies should we work on?". Because B2B purchases are made by groups, most firms should let the account score set priority and the lead score pick the person.

## What the two terms mean

**Lead scoring** assigns points to a person for fit, such as role, seniority and company size, and for engagement, such as visits, form fills and meetings. The explainer on [lead scoring](https://lowob.com/research/what-is-lead-scoring/) covers rules-based and predictive versions and how to test them.

**Account scoring** moves the unit from the person to the company. Fit is scored on firmographics, meaning industry, size, region, technology used, and match to your [ICP](https://lowob.com/research/how-to-write-an-icp/). Engagement is scored on the combined activity of every known contact at the account, sometimes with third-party intent added. Salesforce's Account Engagement product shows what the predictive form looks like, where Einstein Key Accounts Identification gives each account a tier from A to D, and A indicates the highest likelihood of an opportunity being created within the next six months.

| Dimension | Lead scoring | Account scoring |
| --- | --- | --- |
| Unit | One person | One company and its known contacts |
| Answers | Who to contact next | Which companies to work on |
| Fit inputs | Role, seniority, company attributes | Industry, size, region, technology, ICP match |
| Engagement inputs | That person's actions | Everyone's actions, rolled up, plus intent |
| Typical owner | Marketing operations | RevOps, with sales and marketing |
| Conversion event | Lead becomes qualified or an opportunity | Opportunity created on the account |
| Main failure | Ranks one busy researcher above a real buying group | Hides who is engaged inside the account |

## Why the unit matters

Forrester principal analyst Simon Daniels gives the clearest example. One person downloading three assets usually scores well, but three people from the same account each taking one action is worth more, because it signals a buying group forming. A lead score ranks those the wrong way round. Forrester research cited in his November 2023 post found 46% of B2B buyers decided in groups of two or three and 28% in groups of four to nine, and its 2024 study put the average at 13 people. Its 2026 study has about 13 people inside the company and nine outside it influencing a typical decision ([B2B sales statistics](https://lowob.com/research/b2b-sales-statistics-2026/)). The figures come from different studies and definitions, but the direction is the same.

Account scoring still leaves you choices to make, and the most consequential one is how contact engagement rolls up. HubSpot's company scores offer four aggregation settings (sum, average, minimum and maximum), and they rank accounts differently.

Here's an illustrative comparison of two accounts, each scored on contact engagement:

| Account | Contacts and engagement points | Sum | Average | Maximum |
| --- | --- | --- | --- | --- |
| Account A | Three contacts at 20 points each | 60 | 20 | 20 |
| Account B | One contact at 50 points | 50 | 50 | 50 |

Sum ranks Account A first, which matches Forrester's buying-group argument, while average and maximum rank Account B first, which repeats the lead-scoring bias at company level. Sum has its own weakness, though, which is that large companies with many loosely engaged contacts can outscore smaller, more focused ones. Ten contacts at 6 points each would tie Account A at 60, for example, without any one of them being that interested. Some firms count only contacts in relevant roles, which helps with that, and some cap points per contact, which helps with the opposite problem of one very busy person carrying the whole account.

The second choice is data volume, and predictive account models need history. Salesforce recommends at least 200 accounts with won opportunities and 200 with lost ones from the last two years for Key Accounts Identification, and at least six months of engagement data and 20 prospects linked to opportunities for its person-level Behavior Scoring. Those thresholds come from one release of its guide, so check the current one. Many firms of 20 to 500 people will start with rules.

## Which to use, and how to combine them

| Situation | What fits |
| --- | --- |
| High-volume, low-price sales to individuals or very small firms | Lead scoring alone |
| Several people per deal and named target accounts | Account scoring for priority, lead scoring for contact choice |
| Fewer than about 200 won and 200 lost accounts in two years | Rules-based account scoring |
| Account-based marketing program | Account scoring, tied to the [ABM](https://lowob.com/research/what-is-account-based-marketing/) tiers |
| Sellers complain that high-scoring leads are students or competitors | Add account fit as a gate before lead engagement counts |

A working combination for most B2B firms:

1. **Score account fit first.** Only accounts that match the ICP enter the engaged queue.
2. **Roll up engagement by sum, with caps.** Limit points per contact, and count contacts in buying roles more heavily.
3. **Count engaged people.** Track the number of distinct contacts active in the last 30 days as its own field.
4. **Use lead scores inside the account.** Once an account is prioritized, the lead score suggests who to contact first.
5. **Test against opportunities.** Compare opportunity creation for the top and bottom thirds of account scores each quarter.

## The lowob view

A score is one input to a decision and not the decision itself. It's computed from the store, often in a warehouse, and synced to where sellers work. An agent can calculate account scores, draft the account brief and suggest the first contact, but a person decides to commit sales time to the account.

That decision, the reason and the expected outcome belong in the record, alongside the score at the time. The learning step then checks whether prioritized accounts produced opportunities and writes the result back, which is how the weights improve. Without that write-back, scoring rules you set in a workshop stay unchanged for years. The piece on [the commercial decisions worth recording](https://lowob.com/research/the-commercial-decisions-worth-recording/) treats account prioritization as one of them.

## What lowob would do

- **Choose the unit deliberately.** Lead scores pick people; account scores pick companies.
- **The roll-up rule decides the ranking.** Sum favors buying groups; average and maximum favor single enthusiasts.
- **Predictive needs history.** Below a few hundred won and lost accounts, start with rules.
- **Record the prioritization.** The score is context; the decision to pursue is yours to record and test.

## Common questions

### What is the difference between lead scoring and account scoring?

Lead scoring ranks individual people by fit and engagement. Account scoring ranks companies, combining firmographic fit with the engagement of all known contacts at that company.

### Should B2B companies replace lead scoring with account scoring?

Usually they should combine them, with the account score deciding which companies get attention and the lead score deciding which person inside a prioritized account to contact first.

### How do you calculate an account score?

Score company fit against your ICP, then add engagement from each known contact, rolled up by a chosen rule such as sum with a cap per contact. Some firms add third-party intent.

### How much data do you need for predictive account scoring?

It varies by tool. The Salesforce guide cited here recommends at least 200 accounts with won and 200 with lost opportunities from the last two years for Einstein Key Accounts Identification, and the figure may change between releases.

## Sources and notes

- [Forrester, Saying Goodbye To MQLs: A Parting That Is All Sweet And No Sorrow](https://www.forrester.com/blogs/saying-goodbye-to-mqls-sweet-and-no-sorrow), November 21, 2023. Analyst blog; some conversion figures are from Forrester clients.
- [Forrester, To Master B2B Buying Mayhem, Providers Must Prioritize Buyers' Needs](https://www.forrester.com/press-newsroom/forrester-the-state-of-business-buying-2024), December 4, 2024. Press release on Forrester's own survey; sample size not stated on the page.
- [HubSpot Knowledge Base, Build lead scores](https://knowledge.hubspot.com/scoring/build-lead-scores), accessed November 2026. Vendor documentation; available score types depend on subscription.
- [Salesforce, Account Engagement Einstein Implementation Guide](https://resources.docs.salesforce.com/244/latest/en-us/sfdc/pdf/pardot_einstein_implementation_guide.pdf). Vendor documentation for one release; thresholds may change.
- The comparison table, roll-up example and brain-loop placement are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Lead Scoring vs Account Scoring. **lowob**. Published November 7, 2026, updated December 23, 2026. [https://lowob.com/research/lead-scoring-vs-account-scoring/](https://lowob.com/research/lead-scoring-vs-account-scoring/)

BibTeX

```
@online{lowob2026leadscoringvsaccountscor,
  author  = {{lowob RESEARCH}},
  title   = {Lead Scoring vs Account Scoring},
  organization = {lowob},
  date    = {2026-11-07},
  urldate = {2026-11-07},
  url     = {https://lowob.com/research/lead-scoring-vs-account-scoring/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added Forrester's 2026 buying group figure and explained which scoring problem a cap fixes and which one a role filter fixes.
- Nov 7, 2026: First published.

## Next move

Take your 50 highest-scoring leads from last quarter and group them by account. Then count how many accounts had two or more engaged people, and compare their opportunity rate with accounts that had only one.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
