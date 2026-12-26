# A Shared Commercial Dictionary Is More Valuable Than Another Dashboard

Source: https://lowob.com/research/a-shared-commercial-dictionary-is-more-valuable-than-another-dashboard/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-14
Updated: 2026-12-23
Function: Synapse

> Summary: 120 leads and 45 accounts can both be right. Define what each number counts, who owns the rule and what decision it serves, before another dashboard.

**In short:** A commercial dictionary defines the records behind a number, who owns the rule and which decision the result supports. Write the definition and test it on disputed examples before you publish another dashboard.

Marketing counts a form, sales counts an accepted account, and the CEO hears the word "lead" twice and assumes it means one thing. So write the unit, and the decision it serves, next to the number.

**If you already know this:** version every definition and print the version on every report, because when a rule changes mid-quarter, that's the simplest way to stop people comparing two different counts as if they were one.

A board presentation says the business created 120 leads, the revenue team says it accepted 45 accounts, and Finance asks which number to use when comparing acquisition costs across quarters. Both dashboards load fine. It's just that one team's "lead" is a form submission and the other's is an eligible organization. So the argument is about which count fits the decision, and a better chart won't settle that.

## Start with one disputed number

Open the row-level examples and ask what each team counted. A submission can be repeated, one account can hold several interested buyers, and qualification can happen long after the record was created. Record the field, the time basis, the allowed values, the source system and the owner. You'll also want the keys used to join records, and whether an exclusion is built in or depends on a reviewer's judgment. And make sure every report shows its scope.

| Example term | Counting unit and scope | Decision served |
| --- | --- | --- |
| Lead submission | One accepted form event by created date | Diagnose campaign intake |
| Submitted organization | One verified organization, deduplicated across forms | Estimate reach to identifiable accounts |
| Qualified account | An eligible organization that meets the written review rule | Allocate sales attention |
| Sales-accepted account | A qualified account a named owner agrees to advance | Evaluate acquisition and handoff |

![The worked cohort has 120 forms, 75 verified organizations, 50 qualified accounts and 45 sales-accepted accounts.](https://lowob.com/assets/research/dec26/a-shared-commercial-dictionary-is-more-valuable-than-another-dashboard-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

Say 120 forms come from 75 verified organizations. Fifty meet the qualification rule and 45 are accepted by sales within the agreed window. At $9,000 of spend, cost per submission is $75 and cost per accepted account is $200. The first number tells you about intake efficiency, and the second tells you about the commercial handoff, as long as the spend and the accepted accounts belong to the same period and the same group. When you can't link every record, show unknown identity separately from known duplicates.

## Write the rule a new analyst could run

Give reviewers a small set of cases, including a resubmission, a subsidiary with its own budget and an account whose status changed after the cutoff, and ask two of them to apply the definition separately. If one counts the subsidiary under its parent and the other counts it on its own, write down the missing rule instead of averaging their totals. Document how ownership, permissions and reporting should work when the grouping is unclear.

Each dictionary entry should name the accountable owner and the evidence that gives them authority to change it. Link it to the record of the decision it serves. An AI assistant can only repeat a clean definition if the underlying query and metadata let it reproduce the same result. Give machine-readable terms a stable ID and version, and have reports show the period and the counting unit next to the number. [**lowob** commercial decisions worth recording](https://lowob.com/research/the-commercial-decisions-worth-recording/)

## Keep changes visible without rewriting the quarter

Say accepted accounts used to require a booked meeting and now require a documented buyer problem plus owner acceptance. Date the change and show its effect on a sample of past records, and keep a series on the old definition where continuity matters. If the business needs a restatement, explain what's included and which period was recalculated. And don't quietly compare two definitions when the next media or hiring decision depends on the difference.

**What an unmarked change can cost you.** Say you spend the same $9,000 next quarter and get the same 120 forms, but under the new rule sales accepts 36 accounts instead of 45. Cost per accepted account goes from $200 to $250, which looks 25% worse, even though nothing about the campaign changed. If both numbers carry their definition version, someone will catch it in the meeting. Otherwise you could end up cutting a campaign that's working as well as it did before. That's the reason to run the new rule on last quarter's accounts too, so you're comparing 36 with a number counted the same way.

Use dashboards to show the result and the dictionary version. Use the dictionary to settle who's responsible and where the data comes from. If two departments still disagree under the same definition and dates, send it to a reconciliation owner with real examples. [**lowob** research on golden records](https://lowob.com/research/what-is-a-golden-record/)

## What lowob would do

Settle one disputed number before building another dashboard, because the argument is often about what was counted.

1. **Open the row-level examples** behind the disputed number.
2. **Write the rule a new analyst could run:** field, time basis, source and owner.
3. **Test it on hard cases,** such as a resubmission or a subsidiary with its own budget.
4. **Version the definition** and show the version on every report.

## Common questions

### Do all departments need to use the same metric?

They need consistent definitions for shared decisions, and different measures can still be useful when they're explicitly scoped.

### Who should own a definition?

The team whose decision depends on the number, with one named person who approves changes. Analysts can propose a change, but they shouldn't change the rule quietly.

### What if two teams need different counts?

Give them two named metrics with their own definitions, since the trouble starts when one name hides two rules.

## Sources and notes

- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). A Shared Commercial Dictionary Is More Valuable Than Another Dashboard. **lowob**. Published November 14, 2026, updated December 23, 2026. [https://lowob.com/research/a-shared-commercial-dictionary-is-more-valuable-than-another-dashboard/](https://lowob.com/research/a-shared-commercial-dictionary-is-more-valuable-than-another-dashboard/)

BibTeX

```
@online{lowob2026asharedcommercialdiction,
  author  = {{lowob RESEARCH}},
  title   = {A Shared Commercial Dictionary Is More Valuable Than Another Dashboard},
  organization = {lowob},
  date    = {2026-11-14},
  url     = {https://lowob.com/research/a-shared-commercial-dictionary-is-more-valuable-than-another-dashboard/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of how a rule change can make a steady campaign look 25% worse.
- Nov 14, 2026: First published.

## Next move

Resolve one disputed metric against its record, date and counting unit before changing the dashboard.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-034) · [Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)
