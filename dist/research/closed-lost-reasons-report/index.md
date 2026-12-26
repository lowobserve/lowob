# Closed-Lost Reasons Report in Salesforce and HubSpot

Source: https://lowob.com/research/closed-lost-reasons-report/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-13
Updated: 2026-12-23
Function: Revenue

> Summary: Build a closed-lost reasons report in Salesforce and HubSpot: a short picklist, a field required at close, each vendor's report steps, and how to read it.

**A closed-lost reasons report counts your lost deals, and the money in them, by one reason chosen from a short fixed list, over a set close-date range. To build one, make the reason a picklist, require it only when a deal closes as lost, keep the competitor in a separate field, then group a deals report by reason and competitor. Salesforce's Trailhead and HubSpot's knowledge base document the build steps. Read the result by value as well as count, because the two can rank reasons differently.**

**IN SHORT:** The report is only as good as the field behind it, so get the picklist and the required-at-close rule right first, and after that the report itself is a handful of clicks in either CRM. If you want to know what a closed-lost reason is, with a starting list of values, that's on the hub page, [What is a closed-lost reason?](https://lowob.com/research/what-is-a-closed-lost-reason/). This page covers the build, which means fields, validation, report steps in Salesforce and HubSpot, and how to read the numbers without kidding yourself.

A **closed-lost deal** is an opportunity your CRM marks as lost: Closed Lost in Salesforce, a closed-lost stage in HubSpot. A **closed-lost analysis** is the habit of reading those deals together to find the causes you can fix. The report is the tool for that habit. It doesn't replace talking to buyers, which is what [win-loss analysis](https://lowob.com/research/what-is-win-loss-analysis/) is for.

## Key facts

| Fact | Detail |
| --- | --- |
| Salesforce setup in Trailhead | Two custom picklists on Opportunity, Competitor and Lost Reason, each restricted to its value set; hide the standard Main Competitor(s) text field ([Trailhead](https://trailhead.salesforce.com/content/learn/modules/competitor-tracking-in-salesforce/configure-the-system)) |
| Salesforce required rule | Validation rule `AND(ISBLANK(TEXT(Lost_Reason__c)), ISPICKVAL(StageName, "Closed Lost"))` ([Trailhead](https://trailhead.salesforce.com/content/learn/modules/competitor-tracking-in-salesforce/configure-the-system)) |
| Salesforce win rate formula | `WON:SUM/CLOSED:SUM`; loss rate `(CLOSED:SUM - WON:SUM)/CLOSED:SUM` ([Trailhead](https://trailhead.salesforce.com/content/learn/modules/competitor-tracking-in-salesforce/build-reports-and-dashboards)) |
| HubSpot default field | "Closed lost reason" is a default deal property, with "Closed won reason" beside it ([HubSpot](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties), updated Sept 29, 2026) |
| HubSpot required at close | Conditional stage properties can be marked Required, so a person can't save the deal in that stage without a value ([HubSpot](https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines), updated Nov 24, 2026) |
| HubSpot custom report | Single-object deals report needs Professional or Enterprise; up to 20 metrics; summarized table limited to 500 results ([HubSpot](https://knowledge.hubspot.com/reports/create-custom-single-object-reports), updated Aug 1, 2026; checked December 13, 2026) |
| HubSpot close date | Set to today when a deal moves into a closed-won or closed-lost stage ([HubSpot](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties)) |

## What should a closed-lost reasons report show?

It should show how many deals you lost and how much money you lost, split by reason, for one closed period, and everything else is a cut of that.

At a minimum you want five views, because if you stop at the first one you can't tell where the money went.

| View | Grouped by | Filter | What it answers |
| --- | --- | --- | --- |
| Losses by reason | Lost reason | Closed lost, close date in range | What you lose to most often |
| Lost value by reason | Lost reason, sum of amount | Same | Where the money goes |
| Reasons by competitor | Competitor, then lost reason | Same | Why you lose to each rival |
| Win rate by competitor | Competitor | All closed deals, close date in range | How you do against each rival, wins included |
| Reason by segment or owner | Lost reason, then segment or owner | Same | Whether one team or market skews the totals |

The fourth row is the easiest one to skip, and it's the one that keeps the others honest, since a loss count tells you nothing about a win rate until you add the deals you won against the same rival. The [competitor map page](https://lowob.com/research/a-competitor-map-built-from-lost-deals-not-logos/) makes the same point about denominators.

This page only covers Salesforce and HubSpot.

## How should you design the reason picklist?

Use a short, fixed list with one value per cause, and record the competitor somewhere else. You can't group free text, and a long list fills up with "Other".

The hub page has a starting set of eight values, from no decision to duplicate or admin, with when to use each one. Copy it from [the closed-lost reason definition](https://lowob.com/research/what-is-a-closed-lost-reason/) instead of inventing your own from scratch. These are the design rules that matter for reporting:

- **Restrict the field to its values.** Trailhead's setup makes both Lost Reason and Competitor picklists restricted to the defined value set, so nobody can type a new value into a record ([Trailhead](https://trailhead.salesforce.com/content/learn/modules/competitor-tracking-in-salesforce/configure-the-system)).
- **Split reason from competitor.** "Lost to competitor" is the reason, and which competitor it was goes in its own field. Trailhead builds them as two fields as well, and tells you to hide the standard Main Competitor(s) text field.
- **Include no decision.** Trailhead's own example values are Price, No Decision, Product Gap and Financial. Research summarized on the hub page (Matt Dixon and Ted McKenna, as reported there) puts no-decision outcomes at 40% to 60% of lost deals. A list without that value pushes those losses into "price" or "other".
- **Give admin closures a value.** Duplicates and data cleanup aren't real losses, and if they have their own value you can filter them out of every view.

The hub page recommends six to ten values. With fewer than six, "price" starts doing the work of three different problems, and Trailhead's four-value example is fine for a training org but thin for a real pipeline.

## Which fields should be required at close?

Require the reason and a one-line note at the moment a deal closes as lost, and the competitor from the proposal stage on. If you ask for a reason any earlier you're inviting guesses, and if you leave it optional you're inviting blanks.

| Field | Type | Required when | Why it matters for the report |
| --- | --- | --- | --- |
| Lost reason | Restricted picklist | Stage moves to closed lost | The grouping for every view |
| Competitor | Restricted picklist, with a "none" value | From proposal stage on (Trailhead's rule) | Splits reasons by rival and feeds win rate |
| Loss note | Short text | Stage moves to closed lost | One line in the buyer's words; lets you spot a mislabeled reason |
| Amount | Currency | Before closing | Without it you can't read value, only count |
| Close date | Date | Set by the CRM or the owner | Defines the period; see the HubSpot caveat below |

The competitor rule is different from the reason rule on purpose. Trailhead's "Competitor Required" validation fires at Proposal/Price Quote, Negotiation/Review, Closed Won and Closed Lost, so you capture rivals on deals you win too ([Trailhead](https://trailhead.salesforce.com/content/learn/modules/competitor-tracking-in-salesforce/configure-the-system)). That's what makes a win rate by competitor possible, because a field that's only required on losses can only ever give you a loss list.

The note is something **lowob** adds, and you won't find it in Trailhead's setup or HubSpot's articles. It's the cheapest way to audit the picklist. If a quarter's notes under "price" keep saying the buyer froze the project, the reason is wrong.

## How do you require a loss reason in Salesforce?

Create the two custom picklists, then add a validation rule that blocks a save at Closed Lost with no reason. Trailhead's setup does this with custom fields and doesn't use a standard loss-reason field.

The steps, as the [Trailhead module "Competitor Tracking in Salesforce"](https://trailhead.salesforce.com/content/learn/modules/competitor-tracking-in-salesforce/configure-the-system) lays them out:

1. Create a custom picklist field on Opportunity called **Lost Reason**, restricted to your value set. Add help text saying it's required only when closing as Closed Lost.
2. Create a custom picklist field called **Competitor**, also restricted.
3. Hide the standard Main Competitor(s) text field so reps don't fill in both.
4. Go to Object Manager > Opportunity > Validation Rules and add a rule named "Lost Reason" with this formula, showing the error on the Lost Reason field:

```
AND(ISBLANK(TEXT(Lost_Reason__c)), ISPICKVAL(StageName, "Closed Lost"))
```

5. Add a second rule, "Competitor Required". It checks each stage with ISPICKVAL, joins them with OR, and combines that with a blank check. Written out in that structure:

```
AND(
  OR(
    ISPICKVAL(StageName, "Proposal/Price Quote"),
    ISPICKVAL(StageName, "Negotiation/Review"),
    ISPICKVAL(StageName, "Closed Won"),
    ISPICKVAL(StageName, "Closed Lost")
  ),
  ISBLANK(TEXT(Competitor__c))
)
```

Both rules wrap the picklist in `TEXT()` before the blank check, which is how the module writes them. If your stage names differ from the standard ones, change the strings to match, or the rule will never fire.

The Trailhead pages read for this don't show a "last updated" date, so check the module against your own org before you copy anything into production.

## How do you build the lost-reasons report and dashboard in Salesforce?

Build two reports from the Opportunities report type, then put them both on one dashboard. Trailhead calls them "Lost Reasons by Competitor" and "Win / Loss by Competitor" ([Trailhead](https://trailhead.salesforce.com/content/learn/modules/competitor-tracking-in-salesforce/build-reports-and-dashboards)).

**Lost Reasons by Competitor.** Go to Reports > New Report > Opportunities, group rows by Competitor and then by Lost Reason, and filter Stage equals Closed Lost. Add a stacked bar chart with Record Count on the X-axis. The module doesn't set a close-date filter, so add one (last full quarter, or last six months) or the report quietly grows to cover every loss since the fields went live. If you want a value view, add a sum of Amount alongside Record Count.

**Win / Loss by Competitor.** Use the same report type, group by Competitor and filter Opportunity Status = Closed, which keeps wins and losses together. Then add two summary formulas, both as percent with 0 decimals:

- Win Rate: `WON:SUM/CLOSED:SUM`
- Loss Rate: `(CLOSED:SUM - WON:SUM)/CLOSED:SUM`

![Win rate is 35% in deals against Competitor A, 60% with none named. Illustrative bar chart of 100 closed deals: Competitor A 14 won of 40, Competitor B 12 won of 25, no competitor named 21 won of 35.](https://lowob.com/assets/research/batch-d/closed-lost-reasons-report-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example (illustrative); formulas from Salesforce Trailhead*

Here's how those formulas work out on an illustrative set of 100 closed deals (a separate example from the 80 losses further down). Against Competitor A you won 14 of 40 closed, so 14 ÷ 40 = 35% win rate and (40 − 14) ÷ 40 = 65% loss rate. Against Competitor B, 12 ÷ 25 = 48%, with a loss rate of 52%. With no competitor named, 21 ÷ 35 = 60%, with a loss rate of 40%. Across all 100 the win rate is 47 ÷ 100 = 47%.

Look at the deal counts as well as the rates. Competitor A shows up in 40 deals and costs you 26 of them, so each point of win rate there is worth more deals than a point against B, which shows up in 25. A deal can also name Competitor A and still be lost to no decision. The competitor field records who was in the deal, while the reason field records why it ended.

**Competitive Analysis dashboard.** Trailhead's dashboard has three widgets, with Opportunities by Competitor and Lost Reasons by Competitor as horizontal stacked bars, and Win / Loss by Competitor as a Lightning table showing Win Rate. That's a reasonable first dashboard. Add the close-date filter at dashboard level so all three are reading the same period.

## How do you require a closed lost reason in HubSpot?

Add the Closed lost reason property to your closed-lost stage as a conditional stage property and mark it Required. Check the property's field type first, though, because a text field won't group well in a report.

HubSpot's default deal properties already include "Closed lost reason" and "Closed won reason", and HubSpot sets Is Closed Lost and Is Closed Won automatically ([HubSpot](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties), updated Sept 29, 2026). To require it:

1. Open your pipeline settings and choose the closed-lost stage.
2. Add a conditional stage property: the property shows when a deal is created in or moved to that stage.
3. Mark it Required. A person can't save the deal in that stage without a value. HubSpot's article describes this for deals created or moved by hand, so check for blanks on any deals that a workflow or an import moves for you.

The pipeline article sets three conditions ([HubSpot](https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines), updated Nov 24, 2026). The property has to exist already, read-only properties can't be used, and you need the "Edit property settings" permission to edit these settings. The same article says custom pipelines need Starter, Professional or Enterprise, with limits of 15, 100 and 350 custom pipelines respectively, shared across all your objects (checked December 23, 2026).

**The field-type problem.** The sources don't agree here. HubSpot's property article says you can customize the Closed lost reason options in property settings, which reads like a dropdown. But community users on HubSpot's forum, who aren't labeled as HubSpot staff, said in July and August 2024 that the default property was multi-line text in their portals and that its type couldn't be changed while it held data ([HubSpot Community](https://community.hubspot.com/t/changing-field-type-for-closed-lost-reason/113407), third-party). They got around it by creating a new dropdown property and swapping it into the stage settings, or by exporting the values, creating the dropdown and re-importing. HubSpot's own documentation, in the pages read for this, doesn't confirm the type restriction.

So open the property and look. If it's already a dropdown, edit the options to match your list, and if it's free text, build a new dropdown, require that one at the stage and keep the old field for history.

![HubSpot's default pipeline gives Closed lost a 0% probability. Bar chart of HubSpot default stage probabilities, from Appointment scheduled at 20% up to Contract sent at 90%, Closed won 100%, Closed lost 0%.](https://lowob.com/assets/research/batch-d/closed-lost-reasons-report-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source: HubSpot Knowledge Base, Set up and customize pipelines, checked Dec 13, 2026*

Keep the closed stages. HubSpot's default sales pipeline runs from Appointment scheduled at 20% to Contract sent at 90%, then Closed won at 100% and Closed lost at 0%, and the pipeline article says deal pipelines must include Won and Lost stages for sales reports to process deals correctly. If you rebuild the pipeline, keep at least one Won and one Lost stage. Deal probability goes back to updating automatically when a deal reaches Closed Won (100%) or Closed Lost (0%), per the [default properties article](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties). For how to define the open stages, see [pipeline stage definitions](https://lowob.com/research/what-are-pipeline-stage-definitions/).

## How do you build the report in HubSpot?

Build a custom single-object report on deals, group by Closed lost reason, and filter to closed-lost deals in a close-date range. HubSpot's article puts this on Professional or Enterprise in the Marketing, Sales, Service, Data or Revenue Hub (checked December 13, 2026).

The steps from [HubSpot's custom single-object reports article](https://knowledge.hubspot.com/reports/create-custom-single-object-reports) (updated Aug 1, 2026):

1. Go to Reporting > Reports > Create report > Single-object report, and choose Deals.
2. Add deal properties: Closed lost reason, a count of deals and the sum of Amount. Add Competitor if you've created that property.
3. Set the date filter to close date in your period. Under advanced filters, add deal stage is your closed-lost stage (or Is Closed Lost is true).
4. On the Visualization tab, pick a bar chart for count and value side by side, or a table if you plan to export.
5. Save the report.

Two limits from the same article start to matter once your data builds up. A report holds up to 20 metrics and a summarized table is limited to 500 results, and a reason-by-owner-by-month table can hit 500 rows sooner than you'd expect. The article doesn't describe adding the report to a dashboard, so there aren't any HubSpot dashboard steps here either.

**The close-date trap.** HubSpot sets Close date to today when a deal moves into a closed-won or closed-lost stage, and doesn't update it when a deal moves between two closed-lost stages ([HubSpot](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties)). So if someone cleans up a backlog of stale deals by moving them all to Closed lost in one afternoon, every one of them lands in this month's report. Before you read the month, tag those cleanup closures with the admin value or fix their close dates.

## How do you read the report without fooling yourself?

Read value next to count, compare against wins, exclude admin closures, and treat every reason a seller enters as a claim to check. Each of those can change the answer you get.

![Competitor losses are 22.5% of lost deals but 33.75% of lost value. Illustrative paired bar chart of 80 closed-lost deals worth $3.2 million, share by count and share by value for six loss reasons.](https://lowob.com/assets/research/batch-d/closed-lost-reasons-report-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example (illustrative); reason values from* ***lowob's closed-lost reason list*

**Illustrative worked example.** A team closes 80 deals as lost in a half-year, worth $3,200,000 in total, after excluding admin and duplicate closures. That's an average of $3,200,000 ÷ 80 = $40,000 per lost deal.

| Reason | Deals | Value (USD) | Share by count | Share by value | Average deal |
| --- | --- | --- | --- | --- | --- |
| No decision / status quo | 32 | 1,120,000 | 40% | 35% | $35,000 |
| Lost to competitor | 18 | 1,080,000 | 22.5% | 33.75% | $60,000 |
| Price or terms | 12 | 480,000 | 15% | 15% | $40,000 |
| Fit or capability gap | 8 | 320,000 | 10% | 10% | $40,000 |
| Timing or budget | 6 | 120,000 | 7.5% | 3.75% | $20,000 |
| Champion left | 4 | 80,000 | 5% | 2.5% | $20,000 |
| Total | 80 | 3,200,000 | 100% | 100% | $40,000 |

The arithmetic: 32 ÷ 80 = 40% and $1,120,000 ÷ $3,200,000 = 35%; 18 ÷ 80 = 22.5% and $1,080,000 ÷ $3,200,000 = 33.75%; average deal is value ÷ deals, so $1,080,000 ÷ 18 = $60,000.

By count, no decision is nearly twice the next reason, but by value the gap almost closes. Competitor losses are 22.5% of deals and 33.75% of the money, because they're the biggest deals at $60,000 on average, half again the overall average. A team reading only count would spend the quarter on inaction. A team reading only value would see the two nearly level, at 35% for no decision and 33.75% for competitor losses, and might give competitive battle cards just as much time.

Run four more checks before you act on any of it:

- **Small numbers swing.** Champion left is only 4 deals, and one more next quarter moves its share of count from 5% to about 6%, so don't build a program on a reason with single-digit counts.
- **Seller reasons are a first draft.** The hub page and the [win-loss analysis explainer](https://lowob.com/research/what-is-win-loss-analysis/) both cover how often the reasons sellers enter disagree with what buyers say. Pull a sample each quarter and ask the buyer, using a [win-loss interview question set](https://lowob.com/research/win-loss-interview-questions/).
- **Watch "Other" and blanks.** If either grows past a handful, the list is missing a value or the required rule isn't firing.
- **Keep the period fixed.** Compare periods of the same length each time, and don't let that HubSpot close-date behavior shift deals into the wrong month.

## How often should you review it, and with whom?

Review it monthly with sales leadership, and quarterly with product, marketing and finance next to what you've heard in buyer interviews. That's **lowob**'s view, and neither vendor sets a cadence.

The monthly read is operational. You're checking that reasons are filled in, whether "Other" is creeping, whether one owner or segment moved the totals and whether the close-date range is clean, and if you save the report with its filters you can repeat that read the same way each month.

The quarterly read is where decisions get made. Put the value-by-reason view, win rate by competitor and a handful of buyer interviews in the same room. The structure for running that as a standing program is on [win-loss programs](https://lowob.com/research/win-loss-programmes/). Route each finding to an owner, with pricing going to finance, capability gaps to product, competitive losses to marketing and no decision to sales leadership, because **lowob** reads most inaction as a qualification problem.

The same report has a post-sale twin. Cancellations need their own reason list and survey, which [churn reasons](https://lowob.com/research/churn-reasons/) covers, and you should keep the two lists separate, since a buyer who never signed and a customer who left are different problems.

If your team only closes a dozen deals a year, this report isn't for you, so read every lost deal's notes and call the buyers. It's worth building once you lose enough deals each quarter that nobody can hold them all in their head.

## What lowob would do

1. Open your loss-reason field this week and check its type, its values and whether it's required at close. Fix that before building anything.
2. Cut or merge values until there are six to ten, with no decision and an admin value on the list. Map old values to new ones so history still reports.
3. Require the competitor from proposal stage on, so you can get a win rate by competitor.
4. Build the five views in the first table, all with the same close-date filter, and save them.
5. Read value and count side by side every month. Each quarter, interview a sample of lost buyers and report how often their reason matched the CRM.

## Common questions

### What does closed lost mean in a CRM?

It's the final stage for an opportunity that ended without a sale. Salesforce calls the stage Closed Lost. In HubSpot's default sales pipeline it's "Closed lost", with a 0% deal probability.

### What are good closed lost reasons?

A short fixed list of six to ten causes, including no decision and an admin or duplicate value you can filter out. The hub page, [What is a closed-lost reason?](https://lowob.com/research/what-is-a-closed-lost-reason/), has a starting list with when to use each.

### How do I create a lost reasons report in Salesforce?

Create a report on the Opportunities report type, group by Competitor then Lost Reason, filter Stage equals Closed Lost, and add a close-date range. Trailhead's version adds a stacked bar chart on Record Count.

### How do I make lost reason required in Salesforce?

Add a validation rule on Opportunity: `AND(ISBLANK(TEXT(Lost_Reason__c)), ISPICKVAL(StageName, "Closed Lost"))`. It blocks a save at Closed Lost until a reason is picked. Trailhead's setup uses a custom Lost Reason picklist.

### How do I make closed lost reason required in HubSpot?

In pipeline settings, add Closed lost reason as a conditional stage property on the closed-lost stage and mark it Required. You need the "Edit property settings" permission, and read-only properties can't be used.

### Can I change the closed lost reason field type in HubSpot?

HubSpot's documentation, as read for this page, doesn't say. Community users reported in 2024 that the default property's type couldn't be changed while it held data, and suggested creating a new dropdown property and swapping it into the stage settings.

### How do I calculate win rate by competitor in Salesforce?

Group a closed opportunities report by Competitor and add the summary formula `WON:SUM/CLOSED:SUM`, formatted as a percent. Loss rate is `(CLOSED:SUM - WON:SUM)/CLOSED:SUM`.

### Why did HubSpot change my close date when I marked a deal closed lost?

HubSpot sets Close date to today when a deal moves into a closed-won or closed-lost stage. It doesn't update when a deal moves between two closed-lost stages.

### What is a closed lost analysis?

It means reading lost deals together, by reason, value, competitor and segment, to find causes you can fix. It works best when you check it against buyer interviews, which is what [win-loss analysis](https://lowob.com/research/what-is-win-loss-analysis/) adds.

### How often should you review closed lost reasons?

**lowob** suggests monthly for data quality with sales leadership, and quarterly for decisions with product, marketing and finance, alongside buyer interviews.

## Next move

Pull last quarter's closed-lost deals and run the count and value views side by side, and if the two rank your reasons differently, have that conversation first. The hub page, [What is a closed-lost reason?](https://lowob.com/research/what-is-a-closed-lost-reason/), has the reason list to start from.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=batchd-bd-16)

[Book **lowob** READ](https://lowob.com/contact/?offer=read&source=batchd-bd-16) for an audit that covers your loss data, reason list and pipeline stages, and what to fix first. Mapping your CRM and the tools around it? Try the free [CRM stack guide](https://lowob.com/synapse/stack/crm/).

## Sources

- [Salesforce Trailhead: Competitor Tracking in Salesforce, configure the system](https://trailhead.salesforce.com/content/learn/modules/competitor-tracking-in-salesforce/configure-the-system) (no last-updated date shown; read December 13, 2026)
- [Salesforce Trailhead: Competitor Tracking in Salesforce, build reports and dashboards](https://trailhead.salesforce.com/content/learn/modules/competitor-tracking-in-salesforce/build-reports-and-dashboards) (no last-updated date shown; read December 13, 2026)
- [HubSpot Knowledge Base: HubSpot's default deal properties](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties) (updated Sept 29, 2026)
- [HubSpot Knowledge Base: Set up and customize pipelines](https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines) (updated Nov 24, 2026, read December 23, 2026)
- [HubSpot Knowledge Base: Create custom single-object reports](https://knowledge.hubspot.com/reports/create-custom-single-object-reports) (updated Aug 1, 2026)
- [HubSpot Community: Changing field type for Closed Lost Reason](https://community.hubspot.com/t/changing-field-type-for-closed-lost-reason/113407) (third-party, user posts July 31 and August 1, 2024)

Last checked December 13, 2026, with HubSpot's pipeline article checked again December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Closed-Lost Reasons Report in Salesforce and HubSpot. **lowob**. Published December 13, 2026, updated December 23, 2026. [https://lowob.com/research/closed-lost-reasons-report/](https://lowob.com/research/closed-lost-reasons-report/)

BibTeX

```
@online{lowob2026closedlostreasonsreport,
  author  = {{lowob RESEARCH}},
  title   = {Closed-Lost Reasons Report in Salesforce and HubSpot},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/closed-lost-reasons-report/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected when to require the competitor field, which is from the proposal stage on.
- December 23, 2026: Corrected how the worked example compares no-decision and competitor losses by value, and rechecked HubSpot's pipeline rules, which it describes for deals moved by hand.
- December 13, 2026: First published, with Salesforce and HubSpot build steps, a worked example and three charts.
