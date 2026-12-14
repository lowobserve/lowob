# Customer Health Score Template: Weights, Thresholds and Formulas

Source: https://lowob.com/research/customer-health-score-template/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Revenue

> Summary: A starter customer health score with seven weighted signals, red, yellow and green thresholds, spreadsheet formulas, a worked example and a CSV to copy.

<section id="answer">

**A customer health score template is a weighted list of five to seven signals, such as product usage, support load, sentiment and billing, each scored against a threshold and rolled into one 0 to 100 number with a red, yellow or green status.** Copy the seven-signal model below, plug in your data, and tune the weights after one quarter.

</section>

**IN SHORT:** Start with seven signals and fixed weights that add to 100. Score each signal 0, 50 or 100, take the weighted average, and call 75 and up green, 50 to 74 yellow, under 50 red. Add two override rules for the things a formula can't see, and check the score against real churn every quarter.

## Key facts

| | |
|---|---|
| Signals in this template | 7, weights totaling 100% |
| Suggested range | 5 to 7 factors, 10 to 20 points each on a 100-point scale (ChurnZero) |
| Status bands (this template) | Green 75 to 100, Yellow 50 to 74, Red 0 to 49 |
| Gainsight default color bands | Red 0 to 50, Yellow 50 to 80, Green 80 to 100 |
| GitLab's Gainsight bands | Red 0 to 50, Yellow 51 to 75, Green 76 to 100 |
| Core formula | Weighted score = SUMPRODUCT(weights, scores) / SUM(weights scored) |
| HubSpot health scores | Service Hub Professional or Enterprise; up to 50 scores |
| Review cadence | Data daily or weekly; weights quarterly |

![Key numbers: 7, weights totaling 100%; 5 to 7 factors, 10 to 20 points each on a 100-point scale (ChurnZero); Green 75 to 100, Yellow 50 to 74, Red 0 to 49; Red 0 to 50, Yellow 50 to 80, Green 80 to 100](https://lowob.com/assets/research/visuals/customer-health-score-template-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## What is a customer health score for?

A health score tells your customer success team which accounts need attention before renewal, in one number they can sort by. Its job is to make sure nobody finds out a customer stopped using the product the week the renewal invoice goes out.

If you're new to the idea, start with the explainer on [what customer health scoring is](https://lowob.com/research/what-is-customer-health-scoring/). This page is the practical part: a model you can copy today.

## The template

Here's the starter model. Each signal is scored 100 (green), 50 (yellow) or 0 (red) against its threshold, then weighted.

| # | Signal | Metric (last 30 days unless noted) | Weight | 100 (green) | 50 (yellow) | 0 (red) |
|---|---|---|---|---|---|---|
| 1 | Seat utilization | Active users / licensed seats | 20% | 75% or more | 50 to 74% | under 50% |
| 2 | Core feature adoption | Key features used / key features available | 15% | 60% or more | 30 to 59% | under 30% |
| 3 | Usage trend | Active users vs prior 90-day average | 15% | flat or up | down 1 to 19% | down 20% or more |
| 4 | Support load | High-priority tickets open over 7 days | 10% | 0 | 1 to 2 | 3 or more |
| 5 | Sentiment | Latest NPS (0 to 10) or CSM pulse (1 to 5) | 15% | NPS 9 to 10, pulse 4 to 5 | NPS 7 to 8, pulse 3 | NPS 0 to 6, pulse 1 to 2 |
| 6 | Relationship | Champion met in last 60 days; exec sponsor named | 15% | both | one | neither |
| 7 | Commercial | Invoices in last 2 billing cycles | 10% | paid on time | one late | any overdue 30+ days |
| | **Total** | | **100%** | |  | |

Why these weights: usage signals (1 to 3) carry half the score because they record behavior, and they move first. Sentiment and relationship carry 30% because usage can look fine right up until a new executive decides to switch vendors. Support and billing carry 20% because they matter, but they're often noisy.

The thresholds are starting points. Set your own from your data. A 75% seat utilization bar is right for a tool everyone should use daily, like a CRM; it's wrong for a tool a finance team opens at month end. Set them from your own data: look at your healthiest renewing customers and put the green line just below where most of them sit.

The ChurnZero guidance of 5 to 7 factors at 10 to 20 points each is why no signal here is below 10% or above 20%. A factor worth 5 points can swing from green to red and barely move the total, which teaches the team to ignore it.

### Copy it as CSV

The same model as a CSV you can paste into Google Sheets or Excel (File, Import, or paste and split text to columns), or download the CSV file.

```csv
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

Three formulas run the whole sheet. Assume weights in C2:C8, your raw values in G2:G8 and signal scores in H2:H8.

**1. Score each signal.** For a percentage metric like seat utilization in G2:

```
=IF(G2="","",IFS(G2>=0.75,100,G2>=0.5,50,TRUE,0))
```

Copy the pattern down, changing the cutoffs per row. For "lower is better" signals like support load, flip it: `=IF(G5="","",IFS(G5=0,100,G5<=2,50,TRUE,0))`.

**2. Roll up the weighted score**, ignoring blanks so missing data doesn't count as a zero:

```
=SUMPRODUCT(C2:C8,H2:H8)/SUMIF(H2:H8,"<>",C2:C8)
```

**3. Assign the status:**

```
=IFS(H9>=75,"Green",H9>=50,"Yellow",TRUE,"Red")
```

This is the same math the big platforms use. Gainsight's docs give the group score as the sum of each weight times each measure score, divided by the sum of the weights. When a measure has no data, Gainsight redistributes its share across the others in proportion to their weights, which is what the SUMIF denominator does here.

If you already know this: Gainsight's color and grade schemes display the midpoint of the band (its example shows 25 for red and 65 for yellow), but compute the overall score from the underlying numbers. If you mirror this template inside a tool, check which value your reports are sorting on.

## Which overrides should you add?

Add overrides for events that should change the status no matter what the math says. A weighted average smooths things out, which is usually good and occasionally dangerous.

- **Champion leaves:** cap the score at 49 (red) until a new champion is in place. `=IF(champion_left="Yes",MIN(H9,49),H9)`
- **Open executive escalation:** cap at 74 (yellow) until it's closed.
- **Renewal inside 90 days with no renewal conversation logged:** cap at 74.

Keep it to two or three. Every override is a rule the team has to remember and the score has to explain.

## A worked example

Here's one account run through the template (illustrative numbers).

| Signal | Value | Score | Weight | Weighted |
|---|---|---|---|---|
| Seat utilization | 62% | 50 | 20 | 1,000 |
| Core feature adoption | 70% | 100 | 15 | 1,500 |
| Usage trend | down 25% | 0 | 15 | 0 |
| Support load | 1 ticket | 50 | 10 | 500 |
| Sentiment | NPS 8 | 50 | 15 | 750 |
| Relationship | both | 100 | 15 | 1,500 |
| Commercial | paid on time | 100 | 10 | 1,000 |
| **Total** | |  | **100** | **6,250** |

Score: 6,250 / 100 = **62.5, yellow.** The total looks fine-ish. The row that matters is usage trend: active users fell a quarter in a month. The status gets the account onto this week's list; the red row tells the CSM what to ask about. That's why you show the signal breakdown next to the score, never just the number.

Now say the champion leaves next week. The override caps the score at 49, red, even though nothing else changed. That's the point of the override.

## How do you build it?

Building it takes a week if your usage data is reachable, longer if it isn't.

1. **Pick the signals you can actually measure.** If you can't get feature adoption out of your product today, drop it and spread its weight. A blank row is better than a guessed one.
2. **Set thresholds from your own renewals.** Pull your last 20 renewed accounts and set green just below where most of them sat.
3. **Build the sheet** with the three formulas above. One row per account, one column per signal.
4. **Back-test it.** Score last year's accounts as they looked 90 days before renewal. What share of the accounts that churned were red or yellow? What share of the red accounts actually churned? If churned accounts were mostly green, your signals are wrong. The weights are fine.
5. **Agree the plays.** Red gets a CSM call within a week; yellow gets a review at the next check-in. A score with no action attached is a dashboard nobody opens.
6. **Review quarterly.** Move weight toward the signals that showed up in churn and expansion, away from the ones that didn't.

## Should every customer get the same score?

No. Run at least two versions: one for onboarding (first 90 days) and one for established customers. ChurnZero recommends separate scores by lifecycle stage and by customer type, such as SMB versus enterprise.

GitLab's handbook shows why. It grades license utilization by subscription age: 10 to 50% utilization is yellow in months 2 to 6 but red after month 6. A new customer at 40% is ramping; a two-year customer at 40% is shelfware. In the onboarding version of this template, swap "usage trend" for "onboarding milestones completed" and lower the seat utilization bar.

## Can you run this inside a CRM or CS platform?

Yes, and once the spreadsheet version has proven itself for a quarter, you should. The spreadsheet is for finding the right signals; the platform is for keeping the data fresh without someone pasting it in.

| Tool | How scoring works | Notes |
|---|---|---|
| Spreadsheet | This template, weighted average | Free; manual data refresh |
| HubSpot customer success workspace | Points per rule, grouped (for example 1:1 engagement, tickets, NPS), with three status labels | Service Hub Professional or Enterprise; up to 50 scores, each for up to five segments; multiple scores on Enterprise only |
| Gainsight Scorecards | Weighted measures and measure groups, numeric, color or grade schemes | Weights in a group can't exceed 100% |

HubSpot is the one that needs translating: it adds and subtracts points rather than averaging percentages, with a cap per group, and can decay a score over time. Give each signal a point cap equal to its weight here (20, 15 and so on) and you'll land close. For a wider look at the platforms, see the [customer success platforms compared](https://lowob.com/research/customer-success-platforms-compared/).

## What **lowob** would do

1. Copy the CSV into a sheet today and score your top 20 accounts by hand.
2. Show the list to your CSMs and ask which scores look wrong. Their gut is your first test.
3. Pull the last year's churned accounts and back-test them as of 90 days before renewal.
4. Adjust thresholds (not weights) until most churned accounts would have shown red or yellow.
5. Write the two plays: what happens on red, what happens on yellow.
6. Put a date in the calendar, 90 days out, to review the weights.

## Common questions

### What should a customer health score include?

Five to seven signals across product usage, support, sentiment, relationship and billing. Usage should carry the most weight because it's the hardest to fake, but a score built only on usage misses the champion who just left.

### How do you calculate a customer health score?

Score each signal 0, 50 or 100 against a threshold, multiply each by its weight, and divide the total by the sum of the weights. In a spreadsheet that's one SUMPRODUCT divided by one SUM.

### What is a good customer health score?

In this template, 75 to 100 is green, 50 to 74 is yellow and below 50 is red. Tools set their own bands: Gainsight's default color scheme uses 80 for green, while GitLab's Gainsight setup uses 76.

### How many signals should a health score have?

Five to seven. ChurnZero suggests that range, with 10 to 20 points per factor on a 100-point scale, so each one can move the score. More signals dilute each other and make the score harder to explain.

### How do you handle missing data in a health score?

Leave the cell blank and divide by the weights of the signals you did score, so the gap doesn't count as a zero. Gainsight does the same by redistributing a missing measure's weight across the rest.

### Should new customers have a different health score?

Yes. A customer in month two shouldn't be judged on the same usage bar as one in year two. GitLab, for example, grades license utilization differently by subscription age.

### How often should you update weights?

Refresh the data daily or weekly, but change the weights only quarterly, after checking which signals actually showed up in accounts that churned or expanded.

### Can I build a health score in HubSpot?

Yes, on Service Hub Professional or Enterprise, in the customer success workspace. It works on points per rule rather than percentage weights, so translate the weights in this template into point values.

## Next move

This week, score your top 20 accounts with the template and back-test five that churned. If the concept is still fuzzy, read [what customer health scoring is](https://lowob.com/research/what-is-customer-health-scoring/) first; if you're ready to automate, compare [customer success platforms](https://lowob.com/research/customer-success-platforms-compared/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

[Download CSV](https://lowob.com/data/customer-health-score-template.csv)

## Sources

- [Gainsight: Measure Weights in Scorecards](https://support.gainsight.com/Gainsight_NXT/05Scorecards/02Admin_Guides/Measure_Weights_in_Scorecards)
- [Gainsight: Calculation of Measure Group Scores and Overall Score](https://support.gainsight.com/gainsight_nxt/05Scorecards/02Admin_Guides/Calculation_of_Group_Scores_and_Overall_Scores)
- [GitLab Handbook: Health Scoring, Calculations and Methodology](https://handbook.gitlab.com/handbook/customer-success/product-usage-data/use-case-adoption/)
- [HubSpot Knowledge Base: Customize a health score in the customer success workspace](https://knowledge.hubspot.com/help-desk/customize-a-health-score-in-the-customer-success-workspace)
- [ChurnZero Churnopedia: Customer Health Score (vendor guidance)](https://churnzero.com/churnopedia/health-score/)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
