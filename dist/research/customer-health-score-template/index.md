# Customer Health Score Template: Weights, Thresholds and Formulas

Source: https://lowob.com/research/customer-health-score-template/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Revenue

> Summary: A starter customer health score with seven weighted signals, red, yellow and green thresholds, spreadsheet formulas, a worked example and a CSV to copy.

**A customer health score template is a weighted list of five to seven signals, such as product usage, support load, sentiment and billing, each scored against a threshold and rolled into one 0 to 100 number with a red, yellow or green status.** Copy the seven-signal model below, plug in your data, and tune the weights after one quarter.

**IN SHORT:** Start with seven signals and fixed weights that add to 100, then score each signal 0, 50 or 100 and take the weighted average. Call 75 and up green, 50 to 74 yellow and under 50 red. Add two or three override rules for the things a formula can't see, and check the score against real churn every quarter.

## Key facts

|  |  |
| --- | --- |
| Signals in this template | 7, weights totaling 100% |
| Suggested range | 5 to 7 factors, 10 to 20 points each on a 100-point scale (ChurnZero) |
| Status bands (this template) | Green 75 to 100, Yellow 50 to 74, Red 0 to 49 |
| Gainsight example color bands | Red 0 to 50, Yellow 50 to 80, Green 80 to 100 |
| GitLab's Gainsight bands for usage measures | Red 0 to 50, Yellow 51 to 75, Green 76 to 100 |
| Core formula | Weighted score = SUMPRODUCT(weights, scores) / total weight of the signals you scored |
| HubSpot health scores | Service Hub Professional or Enterprise, up to 50 scores, with multiple scores marked Enterprise only |
| Review cadence | Data daily or weekly; weights quarterly |

![Key facts on the template: seven signals with weights totaling 100%, where 75 and up is green, 50 to 74 is yellow and under 50 is red. Gainsight's example bands start green at 80, and ChurnZero suggests 5 to 7 factors at 10 to 20 points each.](https://lowob.com/assets/research/visuals/customer-health-score-template-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## What is a customer health score for?

A health score puts each account into one number your customer success team can sort by, so they can see who needs attention before renewal. The point is that nobody should be finding out a customer stopped using the product the same week the renewal invoice goes out.

If you're new to the idea, start with the explainer on [what customer health scoring is](https://lowob.com/research/what-is-customer-health-scoring/). This page is the practical part: a model you can copy today.

## The template

Here's the starter model. Each signal is scored 100 (green), 50 (yellow) or 0 (red) against its threshold, then weighted.

| # | Signal | Metric (last 30 days unless noted) | Weight | 100 (green) | 50 (yellow) | 0 (red) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Seat utilization | Active users / licensed seats | 20% | 75% or more | 50 to 74% | under 50% |
| 2 | Core feature adoption | Key features used / key features available | 15% | 60% or more | 30 to 59% | under 30% |
| 3 | Usage trend | Active users vs prior 90-day average | 15% | flat or up | down 1 to 19% | down 20% or more |
| 4 | Support load | High-priority tickets open over 7 days | 10% | 0 | 1 to 2 | 3 or more |
| 5 | Sentiment | Latest NPS (0 to 10) or CSM pulse (1 to 5) | 15% | NPS 9 to 10, pulse 4 to 5 | NPS 7 to 8, pulse 3 | NPS 0 to 6, pulse 1 to 2 |
| 6 | Relationship | Champion met in last 60 days; exec sponsor named | 15% | both | one | neither |
| 7 | Commercial | Invoices in last 2 billing cycles | 10% | paid on time | one late | any overdue 30+ days |
|  | **Total** |  | **100%** |  |  |  |

Here's why the weights sit where they do. Usage signals (1 to 3) carry half the score because they record behavior and they move first, while sentiment and relationship carry 30% because usage can look fine right up until a new executive decides to switch vendors. Support and billing get the last 20%, since they matter but they're often noisy.

The thresholds are just a place to start. A 75% seat utilization bar makes sense for a tool everyone should use daily, like a CRM, but it's wrong for one a finance team opens at month end. So set them from your own data by looking at your healthiest renewing customers and putting the green line just below where most of them sit.

The ChurnZero guidance of 5 to 7 factors at 10 to 20 points each is why no signal here is below 10% or above 20%. A factor worth 5 points can swing from green to red and barely move the total, which teaches the team to ignore it.

### Copy it as CSV

The same model as a CSV you can paste into Google Sheets or Excel (File, Import, or paste and split text to columns), or download the CSV file. Put the header in cell A1. The weights then land in column C, your values go in column G and the scores in column H.

```
signal,metric,weight_pct,green_100,yellow_50,red_0,your_value,score
Seat utilization,Active users / licensed seats (last 30 days),20,>=75%,50-74%,<50%,,
Core feature adoption,Key features used / key features available,15,>=60%,30-59%,<30%,,
Usage trend,Active users last 30 days vs prior 90-day average,15,flat or up,down 1-19%,down 20%+,,
Support load,High-priority tickets open longer than 7 days,10,0,1-2,3+,,
Sentiment,Latest NPS (0-10) or CSM pulse (1-5),15,NPS 9-10 or pulse 4-5,NPS 7-8 or pulse 3,NPS 0-6 or pulse 1-2,,
Relationship,Champion met in last 60 days; exec sponsor named,15,both,one,neither,,
Commercial,Invoices in last 2 billing cycles,10,paid on time,one late,any overdue 30+ days,,
TOTAL,Weighted score = SUMPRODUCT(weights; scores) / SUM(weights of scored rows),100,Green 75-100,Yellow 50-74,Red 0-49,,
```

## What are the formulas?

Three formulas run the whole sheet for one account. With the CSV pasted at A1, the weights are in C2:C8, your raw values go in G2:G8, the signal scores in H2:H8 and the total in H9.

**1. Score each signal.** For a percentage metric like seat utilization in G2, put this in H2 and enter the value as 62% or 0.62:

```
=IF(G2="","",IFS(G2>=0.75,100,G2>=0.5,50,TRUE,0))
```

Change the cutoffs for the other numeric rows. Core feature adoption, in H3: `=IF(G3="","",IFS(G3>=0.6,100,G3>=0.3,50,TRUE,0))`. Usage trend, in H4, with a fall entered as a negative such as -25%: `=IF(G4="","",IFS(G4>=0,100,G4>-0.2,50,TRUE,0))`. Support load, in H5, where lower is better: `=IF(G5="","",IFS(G5=0,100,G5<=2,50,TRUE,0))`. For sentiment, relationship and billing, type 100, 50 or 0 by hand, and leave the cell empty if you don't know.

**2. Roll up the weighted score** in H9, ignoring blanks so missing data doesn't count as a zero:

```
=SUMPRODUCT(C2:C8,H2:H8)/SUMPRODUCT(C2:C8,--ISNUMBER(H2:H8))
```

**3. Assign the status.** This reads the score in H9. If you add the overrides below, change H9 to H13:

```
=IFS(H9>=75,"Green",H9>=50,"Yellow",TRUE,"Red")
```

Gainsight uses the same math. Its docs give the group score as the sum of each weight times each measure score, divided by the sum of the weights. When a measure has no data, Gainsight redistributes its share across the others in proportion to their weights, which is what the second SUMPRODUCT does here.

One thing to watch if you use Gainsight is that its color and grade schemes display the midpoint of the band (its example shows 25 for red and 65 for yellow), but compute the overall score from the underlying numbers. If you mirror this template inside a tool, check which value your reports are sorting on.

## Which overrides should you add?

Add overrides for the events that should change the status no matter what the math says. A weighted average smooths things out, which is usually good but once in a while it's dangerous.

- **Champion leaves:** cap the score at 49 (red) until a new champion is in place. Type Yes or No in G10.
- **Open executive escalation:** cap at 74 (yellow) until it's closed. Type Yes or No in G11.
- **Renewal inside 90 days with no renewal conversation logged:** cap at 74. Type Yes or No in G12.

Keep it to two or three, because every override is one more rule your team has to remember and explain.

Put the final score in H13 with one formula that applies all three caps: `=MIN(H9,IF(G10="Yes",49,100),IF(G11="Yes",74,100),IF(G12="Yes",74,100))`. Then point the status formula at H13.

## A worked example

Here's one account run through the template (illustrative numbers).

| Signal | Value | Score | Weight | Weighted |
| --- | --- | --- | --- | --- |
| Seat utilization | 62% | 50 | 20 | 1,000 |
| Core feature adoption | 70% | 100 | 15 | 1,500 |
| Usage trend | down 25% | 0 | 15 | 0 |
| Support load | 1 ticket | 50 | 10 | 500 |
| Sentiment | NPS 8 | 50 | 15 | 750 |
| Relationship | both | 100 | 15 | 1,500 |
| Commercial | paid on time | 100 | 10 | 1,000 |
| **Total** |  |  | **100** | **6,250** |

Score: 6,250 / 100 = **62.5, yellow.** The total looks acceptable, but the row that matters is usage trend, where active users are a quarter below their 90-day average. The status gets the account onto this week's list and the red row tells the CSM (customer success manager) what to ask about, which is why you show the signal breakdown next to the score and never just the number.

Now say the champion leaves next week. Nothing else has changed, but the override caps the score at 49, which is red, and that's exactly what it's there for.

What if the customer never answered the survey? Leave sentiment blank. The points fall to 5,500 and the weight you divide by falls to 85, so the score is 5,500 / 85 = **64.7**. It went up because a middling signal dropped out, so show how much weight each score is built on, and if it's under half, mark the account "not enough data" and go find out.

**In a spreadsheet,** these formulas give the same three results for this account: 62.5 with every signal, 64.7 with sentiment blank, and 49 once the champion leaves.

## How do you build it?

If you can already get at your usage data, building it takes a week, and it takes longer if you can't.

1. **Pick the signals you can actually measure.** If you can't get feature adoption out of your product today, drop it and spread its weight around, since a blank row is better than a guessed one.
2. **Set thresholds from your own renewals.** Pull your last 20 renewed accounts and set green just below where most of them sat.
3. **Build the sheet.** Test the formulas on one account first. For a full list, use one row per account: weights in B1:H1, one account's seven scores in B3:H3, and `=SUMPRODUCT($B$1:$H$1,B3:H3)/SUMPRODUCT($B$1:$H$1,--ISNUMBER(B3:H3))` in I3, copied down.
4. **Back-test it.** Score last year's accounts as they looked 90 days before renewal. What share of the accounts that churned were red or yellow? What share of the red accounts actually churned? If churned accounts were mostly green, the problem is probably the signals themselves, so check those before you touch the weights.
5. **Agree the plays.** Red gets a CSM call within a week and yellow gets a review at the next check-in. If there's no action attached to a score, you've built a dashboard nobody opens.
6. **Review quarterly.** Move weight toward the signals that showed up in churn and expansion, and away from the ones that didn't.

## Should every customer get the same score?

No. Run at least two versions: one for onboarding (first 90 days) and one for established customers. ChurnZero recommends separate scores by lifecycle stage and by customer type, such as SMB versus enterprise.

GitLab's handbook shows why. It grades license utilization by subscription age, so 10 to 50% utilization is yellow in months 2 to 6 but red after month 6. A new customer at 40% is probably still getting set up, while a customer who's been with you two years and is at 40% is paying for seats nobody uses. In the onboarding version of this template, swap "usage trend" for "onboarding milestones completed" and lower the seat utilization bar.

## Can you run this inside a CRM or CS platform?

Yes, and you should once the spreadsheet version has proven itself for a quarter. The spreadsheet is where you figure out the right signals, and then a platform keeps the data fresh without someone having to paste it in.

| Tool | How scoring works | Notes |
| --- | --- | --- |
| Spreadsheet | This template, weighted average | Free; manual data refresh |
| HubSpot customer success workspace | Points per rule, grouped (for example 1:1 engagement, tickets, NPS), with three status labels | Service Hub Professional or Enterprise. HubSpot's page allows up to 50 scores, each for up to five segments, and marks multiple scores as Enterprise only |
| Gainsight Scorecards | Weighted measures and measure groups, numeric, color or grade schemes | Weights in a group can't exceed 100% |

HubSpot is the one that needs translating, since it adds and subtracts points, with a cap per group, instead of averaging percentages, and it can decay a score over time. If you give each signal a point cap equal to its weight here (20, 15 and so on), you'll land close. For a wider look at the platforms, see the [customer success platforms compared](https://lowob.com/research/customer-success-platforms-compared/).

## What lowob would do

1. Copy the CSV into a sheet today and score your top 20 accounts by hand.
2. Show the list to your CSMs and ask which scores look wrong. Their gut is your first test.
3. Pull the last year's churned accounts and back-test them as of 90 days before renewal.
4. Adjust thresholds (not weights) until most churned accounts would have shown red or yellow.
5. Write the two plays: what happens on red, what happens on yellow.
6. Put a date in the calendar, 90 days out, to review the weights.

## Common questions

### What should a customer health score include?

Five to seven signals across product usage, support, sentiment, relationship and billing. Usage should carry the most weight because it's the hardest to fake, but if you build the score on usage alone you'll miss the champion who just left.

### How do you calculate a customer health score?

Score each signal 0, 50 or 100 against a threshold, multiply each by its weight, and divide the total by the sum of the weights. In a spreadsheet that's one SUMPRODUCT divided by the total weight of the signals you scored.

### What is a good customer health score?

In this template, 75 to 100 is green, 50 to 74 is yellow and below 50 is red, and GitLab publishes the same bands for its overall score. Other setups differ. Gainsight's documentation shows an example color scheme where green starts at 80, and GitLab's usage measures start green at 76.

### How many signals should a health score have?

Five to seven. That's the range ChurnZero suggests, with 10 to 20 points per factor on a 100-point scale so each one can move the score, and if you add more they dilute each other and the score gets harder to explain.

### How do you handle missing data in a health score?

Leave the cell blank and divide by the weights of the signals you did score, so the gap doesn't count as a zero. In the worked example, losing the sentiment score moves the account from 62.5 to 64.7. Gainsight does the same by redistributing a missing measure's weight across the rest.

### Should new customers have a different health score?

Yes. A customer in month two shouldn't be judged on the same usage bar as one in year two. GitLab, for example, grades license utilization differently by subscription age.

### How often should you update weights?

Refresh the data daily or weekly, but change the weights only quarterly, after checking which signals actually showed up in accounts that churned or expanded.

### Can I build a health score in HubSpot?

Yes, on Service Hub Professional or Enterprise, in the customer success workspace. It works on points per rule rather than percentage weights, so translate the weights in this template into point values.

## Next move

This week, score your top 20 accounts with the template and back-test five that churned. If the concept is still fuzzy, read [what customer health scoring is](https://lowob.com/research/what-is-customer-health-scoring/) first, and if you're ready to automate, compare [customer success platforms](https://lowob.com/research/customer-success-platforms-compared/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

[Download CSV](https://lowob.com/data/customer-health-score-template.csv)

## Sources

- [Gainsight: Measure Weights in Scorecards](https://support.gainsight.com/Gainsight_NXT/05Scorecards/02Admin_Guides/Measure_Weights_in_Scorecards)
- [Gainsight: Calculation of Measure Group Scores and Overall Score](https://support.gainsight.com/gainsight_nxt/05Scorecards/02Admin_Guides/Calculation_of_Group_Scores_and_Overall_Scores)
- [GitLab Handbook: Health Scoring, Calculations and Methodology](https://handbook.gitlab.com/handbook/customer-success/product-usage-data/use-case-adoption/)
- [HubSpot Knowledge Base: Customize a health score in the customer success workspace](https://knowledge.hubspot.com/help-desk/customize-a-health-score-in-the-customer-success-workspace)
- [ChurnZero Churnopedia: Customer Health Score (vendor guidance)](https://churnzero.com/churnopedia/health-score/)

Last checked November 28, 2026. GitLab's usage page, HubSpot's page and Gainsight's calculation page were rechecked December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Customer Health Score Template: Weights, Thresholds and Formulas. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/customer-health-score-template/](https://lowob.com/research/customer-health-score-template/)

BibTeX

```
@online{lowob2026customerhealthscoretempl,
  author  = {{lowob RESEARCH}},
  title   = {Customer Health Score Template: Weights, Thresholds and Formulas},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/customer-health-score-template/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected Gainsight's color bands from a default to an example, and separated GitLab's bands for usage measures from its bands for the overall score.
- Nov 29, 2026: First published.
