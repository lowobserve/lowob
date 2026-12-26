# What Is a Closed-Lost Reason, and Why Does It Matter for AI?

Source: https://lowob.com/research/what-is-a-closed-lost-reason/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-15
Updated: 2026-12-23
Function: Revenue

> Summary: A closed-lost reason is the CRM field that records why a deal was lost. What a good reason list looks like, and why AI that learns from deals needs it.

A closed-lost reason is the value recorded in the CRM to explain why an opportunity was lost, usually chosen from a fixed list with a short note. It's the field that connects an outcome to a cause. An AI system that scores, forecasts or recommends can see that deals are lost, but it needs this field to know why. Without it, all it can learn is correlation.

## What a closed-lost reason is

When an opportunity closes without a sale, the CRM marks it lost. HubSpot's default sales pipeline, for example, ends in a "Closed lost" stage with 0% probability, and its default deal properties include a separate "Closed lost reason" field. Salesforce, Microsoft Dynamics 365 and most other CRMs offer an equivalent, standard or custom.

The field is simple but it carries a lot, because it's the only structured place where a firm says what it believes caused a loss. The argument in [The field that makes a record a judgment](https://lowob.com/research/the-field-that-makes-a-record-a-judgment/) was that one field, recorded at the moment of decision, is what turns a log into something a system can learn from. On the commercial line, this is that field.

| Good closed-lost reason | Poor closed-lost reason |
| --- | --- |
| Chosen from 6 to 10 fixed values | Free text, different every time |
| Plus a one-line note in the buyer's terms | "Price" with no context |
| Includes "no decision" as an option | Every loss blamed on a competitor |
| Recorded at close, by the owner | Back-filled months later |
| Checked against buyer interviews for a sample | Never verified |

## Why it matters for AI

### Outcomes without causes teach the wrong lesson

An AI system that scores leads or recommends next steps learns from the history in the CRM. If lost deals carry no reason, the model can only find correlations: industry, deal size, source, rep. It can't tell a deal lost on price from one lost because the buyer's budget was frozen, and those call for opposite responses.

It gets worse if the reasons are there but systematically wrong. [Clozd](https://clozd.com/guides/win-loss-analysis) reports that buyer and seller loss reasons align only 15% of the time. That's a vendor figure with no published method, but in **lowob**'s view it fits how the field gets filled in. A seller who has to log a reason at close may not know it, and "price" or "lost to competitor" is an easy answer. A model trained on those values can conclude the firm loses on price, and an agent may then recommend discounting.

### No decision is a category of its own

Matt Dixon and Ted McKenna's research, covering about 2.5 million recorded sales conversations, found that 40% to 60% of lost deals ended in no decision, and many CRM reason lists have no value for this. Losses to inaction get recorded as competitive losses or "other", and what may be the largest category of loss disappears from the data.

### Agents act before anyone reviews

Validity's 2026 State of CRM Data survey found 45% of marketers already used agentic AI that can act without human review. In the same survey, 19% said they had frequently acted on an AI recommendation they later suspected was wrong because of poor underlying data. A blank or false loss reason is exactly that kind of data, so until the reasons are verified, any agent that acts on them should need a person's approval first.

## How to design a reason list people will use

1. **Keep it to six to ten values.** Long lists produce "other". A workable starting set is shown below.
2. **Separate the reason from the competitor.** Record "lost to competitor" as the reason and the competitor's name in its own field.
3. **Require a one-line note.** A short sentence in the buyer's own terms carries most of the value.
4. **Make it required at close.** Asking earlier invites guessing.
5. **Verify a sample.** Interview a handful of lost buyers each quarter, compare their answer with the recorded reason, and report the match rate.

| Reason value | Use when |
| --- | --- |
| No decision / status quo | Buyer did not proceed with anyone |
| Lost to competitor | Buyer chose another provider (name in separate field) |
| Price or commercial terms | Terms were the stated blocker, with value accepted |
| Fit or capability gap | Requirements we could not meet |
| Timing or budget | Need is real but deferred |
| Champion or sponsor left | Internal change on the buyer's side |
| Disqualified by us | We chose not to pursue |
| Duplicate or admin | Not a real loss; exclude from analysis |

Keep the last value in the list, because it lets you take duplicates and admin closures out before you count real losses.

Here's how the two checks work on illustrative numbers. Say 60 deals were lost last quarter, with 9 left blank and 14 marked "other". That's 23 of 60, or 38%, that tell you nothing, which is over a third and a good sign the list needs replacing. Then say you interview 10 of those lost buyers and 4 give the same reason the seller recorded, which is a 40% match rate. Until that number climbs, any report or agent that reads the field is working from the seller's guess more than the buyer's reason. Track both numbers every quarter, since a shorter list with "no decision" on it should bring the first one down, and the required note and the interviews should bring the second one up.

## What lowob would do

- **Treat it as the cause field.** Without it, a lost deal is an outcome with nothing to attach it to.
- **Check the seller reasons.** Verify a sample against buyer interviews each quarter.
- **Add no decision.** It is often the largest category, and many lists omit it.
- **Gate the agents.** Keep any agent that acts on loss reasons at act-with-approval until the reasons are trusted.

## Common questions

### What is a closed-lost reason in a CRM?

A closed-lost reason in a CRM is the field recording why an opportunity was lost, usually a value from a fixed list plus a short note, entered when the deal is closed.

### What are good closed-lost reasons?

Good closed-lost reasons come from a short list of six to ten values, such as no decision, lost to competitor, price or terms, capability gap, timing or budget, sponsor left, and disqualified by us.

### Should the closed-lost reason be a required field?

Yes, the closed-lost reason should be required at the moment of closing. Requiring it earlier encourages guessing, and if you leave it optional, expect some losses to go unexplained.

### Why do closed-lost reasons matter for AI?

Closed-lost reasons matter because AI systems learn from outcomes. Without accurate reasons, they can only find correlations and may recommend the wrong response, such as discounting when the real cause was inaction.

## Sources and notes

- [HubSpot Knowledge Base, HubSpot's default deal properties](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties). Vendor documentation for the Closed lost reason and Closed won reason properties.
- [HubSpot Knowledge Base, Set up and customize pipelines](https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines). Default stages and probabilities.
- [Clozd, Win-loss analysis guide](https://clozd.com/guides/win-loss-analysis). Vendor-reported figure on buyer and seller reason alignment; methodology not published.
- [Challenger, How to Overcome Customer Indecision Using the JOLT Effect Approach](https://challengerinc.com/losing-to-customer-indecision/), February 2024. Summary of Dixon and McKenna's research.
- Validity, State of CRM Data 2026, as reported by [MarTech](https://martech.org/marketers-know-ai-is-using-bad-data-to-make-decisions/), August 2026. Vendor-run survey of 500 marketers.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Closed-Lost Reason, and Why Does It Matter for AI?. **lowob**. Published July 15, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-a-closed-lost-reason/](https://lowob.com/research/what-is-a-closed-lost-reason/)

BibTeX

```
@online{lowob2026whatisaclosedlostreason,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Closed-Lost Reason, and Why Does It Matter for AI?},
  organization = {lowob},
  date    = {2026-07-15},
  urldate = {2026-07-15},
  url     = {https://lowob.com/research/what-is-a-closed-lost-reason/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of the quarterly check on blank reasons and buyer interviews.
- December 23, 2026: Marked the reasons sellers mislabel losses as lowob's view, linked the related article and removed a past event.
- Jul 15, 2026: First published.

## Next move

Export last quarter's lost deals and count how many have no reason, and how many say "other". If the two together exceed a third, replace the list this week and make it required at close.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
