# What Is Lead Scoring?

Source: https://lowob.com/research/what-is-lead-scoring/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-24
Updated: 2026-12-24
Function: Growth

> Summary: Lead scoring ranks leads by how well they fit your ideal customer and how engaged they are, so sales works the best ones first. How it works and where it fails.

Lead scoring is a method of ranking leads by how likely they are to become customers, so sales and marketing work the best ones first. Most scores combine fit, meaning how closely the person and company match your ideal customer, with engagement, meaning what they've done recently. A score works as a way of ordering the queue, as long as you check it against conversions and extend it from single people to the buying group.

## What lead scoring means

A lead is a person who has shown interest. Most firms get more leads than their sellers can follow up properly, so they need a rule for who goes first, and lead scoring is that rule, expressed as points.

There are two dimensions. Fit asks whether this is the kind of buyer you win, looking at industry, company size, region, role and seniority. Engagement asks whether they're active now, going by pages visited, emails opened, webinars attended and meetings booked. HubSpot's lead scoring tool shows the standard design, where fit scores use property rules, engagement scores use event rules and combined scores use both. Thresholds turn the numbers into labels, A to C for fit and 1 to 3 for engagement, so a contact labeled C1 is highly engaged but a poor fit.

| Approach | How it works | Needs | Main risk |
| --- | --- | --- | --- |
| Rules-based | Points assigned by people for attributes and actions | An agreed ICP and a few months of data | Points reflect opinion with no evidence |
| Predictive | Model trained on which past leads converted | Volume: Einstein needs 1,000 leads and 120 conversions to model your own data | Opaque; learns past biases |
| Account or buying-group | Scores the company and its active people together | Contacts linked to accounts and opportunities | Harder to set up in lead-centric CRMs |

## How it works

### Rules-based scoring

Marketing and sales agree on a set of rules, for example 20 points for a target industry, 15 for a director-level title, 10 for a pricing page visit and minus 20 for a personal email domain. HubSpot lets you cap each group of rules and repeated events, so that one person downloading ten papers can't outscore a better-fit buyer. It also supports decay, which reduces a score by a set percentage as events age.

Here's what a cap does with those numbers, in a made-up example. A director in your target industry who looks at the pricing page once scores 20 plus 15 plus 10, so 45. A student on a personal email address who comes back to that page seven times scores 70 minus 20, so 50, and goes ahead of the director. If you cap pricing page visits at 20 points, the student drops to 0 and the director stays at 45.

### Predictive scoring

Predictive tools train a model on your conversion history. Salesforce's implementation guide for its Spring '23 release states that Einstein Lead Scoring requires at least 1,000 leads created in the last 200 days, of which at least 120 were converted to an account and contact, and each segment has to meet that threshold. If you score all your leads together and fall short, Einstein uses a global model trained on anonymized data from many customers, then switches to your own model once there's enough data and it performs better. If your lead volume is modest, you may not meet that threshold in every segment.

## Where lead scoring misleads

Forrester principal analyst Simon Daniels set out the core objection in November 2023, which is that lead scoring rates one person's activity and misses the rest of the buying group. Forrester's research found 46% of B2B buyers decided in groups of two to three and 28% in groups of four to nine, and its 2024 study put the average at 13 people. In Daniels' example, three people from one account each taking one action is more valuable than one person downloading three assets, but a lead score ranks them the opposite way. Forrester also reports that fewer than 1% of leads convert to closed deals.

There are other common ways it goes wrong:

- **Fit points are opinions.** Weights set in a workshop can go a long time without being checked against which leads actually closed.
- **Engagement rewards researchers.** Students, competitors and job seekers can be highly engaged.
- **Thresholds become targets.** If marketing is measured on leads over a score, the score drifts upward.
- **No feedback loop.** Sellers reject leads but nobody records why, so the model never learns.

## How to check whether a score works

1. **Pull 12 months of leads.** Include the score each had at handover and whether it became an opportunity and a customer.
2. **Bucket by score.** Compare conversion rates for the top, middle and bottom thirds. If the top third doesn't convert clearly better, and each third has enough leads to compare, the weights need work.
3. **Check fit and engagement separately.** One of them may predict well while the other adds little, and you won't see that in a combined score.
4. **Add an account view.** Count active contacts per account and test whether accounts with several engaged people convert better than single high scorers.
5. **Record rejections.** Require a reason when sales rejects a lead, and review the reasons monthly.

In **lowob**'s terms, a lead score is context, so a person still decides whether to make contact and records why.

## What lowob would do

- **Separate fit from engagement.** They answer different questions and fail in different ways.
- **Check scores against conversions.** If the points don't predict outcomes, they're just opinions.
- **Score the buying group.** One person's activity rarely reflects how a B2B decision is made.
- **Use decay and caps.** Old or repeated activity should not outrank a better-fit buyer.

## Common questions

### What is lead scoring?

Lead scoring is a method of ranking leads by likelihood to become customers, usually by assigning points for fit with your ideal customer and for recent engagement.

### What is the difference between fit and engagement scoring?

Fit scoring rates who the lead is, going by things like industry, size and role, while engagement scoring rates what they've done, such as visits, form fills and meetings.

### How much data do you need for predictive lead scoring?

It depends on the tool. Salesforce's Einstein Lead Scoring needs at least 1,000 leads created and 120 converted in the last 200 days for a model based on your own data.

### Is lead scoring still relevant for B2B?

Yes, as a way of ordering the queue. Forrester argues it should be extended to buying groups and opportunities, because B2B decisions are usually made by several people.

## Sources and notes

- [HubSpot Knowledge Base, Build lead scores](https://knowledge.hubspot.com/scoring/build-lead-scores). Vendor product documentation; features depend on subscription.
- [Salesforce, Sales Cloud Einstein Implementation Guide](https://resources.docs.salesforce.com/242/latest/en-us/sfdc/pdf/sales_einstein_implementation_guide.pdf). Vendor documentation for the Spring '23 release, last updated April 20, 2023; thresholds may change between releases.
- [Forrester, Saying Goodbye To MQLs: A Parting That Is All Sweet And No Sorrow](https://www.forrester.com/blogs/saying-goodbye-to-mqls-sweet-and-no-sorrow), November 2023. Analyst blog; some conversion figures are client-reported.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Lead Scoring?. **lowob**. Published September 24, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-lead-scoring/](https://lowob.com/research/what-is-lead-scoring/)

BibTeX

```
@online{lowob2026whatisleadscoring,
  author  = {{lowob RESEARCH}},
  title   = {What Is Lead Scoring?},
  organization = {lowob},
  date    = {2026-09-24},
  urldate = {2026-09-24},
  url     = {https://lowob.com/research/what-is-lead-scoring/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added an example of what a points cap does, noted that the Einstein thresholds come from Salesforce's Spring '23 guide, and narrowed when its global model applies.
- Sep 24, 2026: First published.

## Next move

Export last year's leads with their handover score and outcome, then compare conversion for the top and bottom thirds. If the gap is small, rewrite the fit rules first.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
