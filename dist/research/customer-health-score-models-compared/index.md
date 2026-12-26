# Customer health score models compared

Source: https://lowob.com/research/customer-health-score-models-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: Manual, rules-based, usage-weighted, outcome-based and predictive health scores compared, with how Gainsight, Vitally and Planhat calculate them.

**There are five ways to build a customer health score (manual, rules-based, usage-weighted, outcome-based and predictive), and a weighted rules-based score is the best default until you have enough churn history to train a model. Gainsight, Vitally and Planhat all start from a weighted average. They differ on how each signal is scored, where the lines sit and how a number turns into red, yellow or green, and that's where the same account can land in different colors.**

**IN SHORT:** A health score turns several customer signals into one number or color, so your team can see who needs attention. Start with a few signals and fixed weights, and test it against past churn before you trust it.

## Key facts

| Fact | Detail |
| --- | --- |
| Five approaches | Manual weighted, rules-based, usage-weighted, outcome-based, predictive or machine learning ([Planhat](https://planhat.com/customer-success/health)) |
| Gainsight calculation | Group score is a weighted average: sum of score times weight, divided by sum of weights ([Gainsight](https://support.gainsight.com/gainsight_nxt/05Scorecards/02Admin_Guides/Calculation_of_Group_Scores_and_Overall_Scores)) |
| Gainsight pricing | Not published; Health Scorecards sit in both CS Essentials and Enterprise, both "Request Pricing" ([Gainsight](https://www.gainsight.com/pricing/)) |
| Vitally | Up to 10 health scores and 50 properties; inputs scored 0, 5 or 10; blank inputs skipped and weight redistributed; recalculated hourly ([Vitally](https://docs.vitally.io/account-health-scores-and-metrics/health-scores)) |
| Planhat default | Recommends rules-based first; machine learning only where history is "stable enough"; teams typically start with six to ten signals ([Planhat](https://planhat.com/customer-success/health)) |
| HubSpot display methods | Percentage, color-coded, alphabetical or ranking-based ([HubSpot](https://blog.hubspot.com/service/customer-health-score)) |
| ChurnZero | ChurnScores, "also known as health scores"; the guide mentions 20+ factors; calculation not published on the page **lowob** read ([ChurnZero](https://churnzero.com/guides/getting-started-churnscores/)) |

## What is a customer health score model?

A health score model is the rule that turns signals about an account into a single score. The signals might be product usage, support tickets, survey answers or billing, and the model decides how much each one counts and where the red, yellow and green lines sit. For the definition and a ready-made template, see [what is customer health scoring](https://lowob.com/research/what-is-customer-health-scoring/) and the [health score template](https://lowob.com/research/customer-health-score-template/). This page compares the models, not the template's weights.

## What are the five models?

Planhat names five approaches, and they differ in what they measure and in who or what does the scoring.

| Model | How it scores | Good for | Watch out for |
| --- | --- | --- | --- |
| Manual weighted | A person picks signals and weights, scores by hand or sheet | Very small books | Drifts with whoever last edited it |
| Rules-based | Fixed rules and thresholds applied automatically | Most teams; Planhat's recommended default | Rules go stale |
| Usage-weighted | Weights product usage heavily | Products with clear usage signals | Planhat notes that usage alone "reports what a customer did," not whether they got value |
| Outcome-based | Scores progress against the goals the customer bought for | Accounts with defined goals | Needs goals captured at the start |
| Predictive (ML) | A model trained on past churn | Large books with stable patterns | Needs resolved churn history; Planhat gives no minimum; see **lowob**'s rule of thumb below |

## How does a weighted score actually calculate?

You multiply each signal's score by its weight, add those up and divide by the total weight. Gainsight's documentation gives an example with weights of 20, 15 and 22 and scores of 47, 59 and 21. The sum is 47×20 + 59×15 + 21×22 = 2,287, and dividing by 57 gives 40.12, which is displayed as 40.

There's one Gainsight quirk to know about. If a scorecard uses color grading, it can show the midpoint of the range in place of the actual number. So a group score of 40 in the Red band (0 to 50) displays as 25, though the 40 still feeds the overall score.

## How do Gainsight, Vitally and Planhat differ on missing data and thresholds?

The bands are where they split most. On missing data, Gainsight and Vitally work much the same way, skipping the blank and spreading its weight across what does have a score. Gainsight's page describes this for whole groups of measures. Planhat's page doesn't say what it does.

|  | Gainsight | Vitally | Planhat |
| --- | --- | --- | --- |
| Scoring | Numeric, letter or color grading | Each input 0, 5 or 10 (Poor, Concerning, Healthy) | Starts at a neutral 5 on 0 to 10, adjusts by configured factors |
| Overall score | Weighted average of groups | Weighted average; weights sum to 100% | Weighted, rules-based by default |
| Missing input | A group with no scores has its weight spread across the other groups in proportion ([Gainsight](https://support.gainsight.com/Gainsight_NXT/05Scorecards/02Admin_Guides/Measure_Weights_in_Scorecards)) | Skipped, weight redistributed | Not stated |
| Labels | You configure bands, and the example in its documentation is 0 to 50 red, 50 to 80 yellow, 80 to 100 green | 0 to 3.3 Poor, 3.4 to 6.6 Concerning, 6.7 to 10 Healthy | Illustrative: 0 to 59 red, 60 to 79 yellow, 80 to 100 green |
| Recalculation | Not stated | Hourly | Not stated |

Planhat labels its own bands as illustrative, and it's a vendor, so treat them as an example and not a standard. Other tools don't all work this way. HubSpot [adds and subtracts points](https://knowledge.hubspot.com/help-desk/customize-a-health-score-in-the-customer-success-workspace) with a cap for each group instead of averaging, and ChurnZero's score runs the other way, so a higher number means more churn risk. The [platform comparison](https://lowob.com/research/customer-success-platforms-compared/) covers ChurnZero and Totango. **lowob** hasn't read how Salesforce calculates a score.

## What inputs should each model use?

Rules-based and weighted models use a handful of signals. Planhat's illustrative weights are adoption 40, outcomes 25, sentiment 20 and support 15, and HubSpot lists usage, engagement, support, feedback such as NPS and CSAT, and renewal or revenue signals as typical inputs. A good place to start is six to ten signals, which Planhat says is what teams usually do, and drop any you can't explain to a customer manager in a sentence.

## Where do models disagree?

Run one account through three calculations and you can get two different colors from the same signals. This is a worked example with invented accounts, using Planhat's illustrative weights (adoption 40, outcomes 25, sentiment 20, support 15) and signal scores out of 100. For the Vitally-style column **lowob** converts each signal to 0, 5 or 10 using a **lowob** assumption: below 50 is 0, 50 to 79 is 5, 80 and up is 10. The Gainsight column uses the bands [GitLab publishes for its overall score in Gainsight](https://handbook.gitlab.com/handbook/customer-success/customer-health-scoring/): 0 to 49 red, 50 to 74 yellow and 75 to 100 green. The example bands in Gainsight's own documentation start green at 80, which would turn accounts B and C yellow.

| Account | Adoption / Outcomes / Sentiment / Support | Weighted score | Gainsight-style band | Planhat-style tier | Vitally-style label |
| --- | --- | --- | --- | --- | --- |
| A | 90 / 40 / 70 / 80 | 72 | Yellow | Yellow | 6.5, Concerning |
| B | 78 / 78 / 78 / 78 | 78 | Green | Yellow | 5.0, Concerning |
| C | 95 / 30 / 85 / 90 | 76 | Green | Yellow | 7.5, Healthy |
| D | 55 / 62 / missing / 60 | 58.1 with the blank skipped, 46.5 if counted as zero | Yellow, because the missing weight is redistributed (it would be Red if counted as zero) | Red either way | 5.0, Concerning (weight redistributed) |

Account C is the one to look at. Its outcomes score of 30 is poor, but strong adoption and sentiment pull the average up to 76, and with the bands used here two of the three models call it healthy. Account D shows why missing data matters, since skipping the blank gives 58.1 and counting it as zero gives 46.5, which is the difference between yellow and red in the Gainsight-style column.

## When is a predictive model worth it?

A predictive model is worth it when you have enough resolved churn outcomes for it to learn from, and your customers behave consistently over time. Planhat says to use machine learning only where history is "stable enough for historical patterns to hold." It doesn't name a minimum number of accounts or churn events. **lowob**'s rule of thumb is that if you're under about 100 accounts, or have no churn history, use rules-based and add outcome measures next.

## How do you back-test a score?

Check what the score said 90 days before each churn. Planhat's method is to take the score as it stood 90 days before churn, over the last twelve months, and then measure precision among red accounts, meaning the share of accounts scored red that did churn. If most of your reds stayed, the rules are too jumpy, and if most churners weren't red, you're missing a signal.

## Which model should your team pick?

Pick a weighted rules-based score, and add outcomes once you're logging goals. It's cheap, you can explain it and you can fix it when it's wrong. Come back to predictive models when your churn history is deep and stable. **lowob** hasn't tested these platforms itself, so this is a view from the documentation and not a ranking.

## What lowob would do

1. List six to ten signals you can pull today and drop the rest.
2. Set weights that add to 100, and write down why each is there.
3. Set red, yellow and green bands, and decide how a missing signal is handled.
4. Score last year's churned accounts as they stood 90 days earlier.
5. Count how many reds churned, and fix the rules before launch.
6. Recalculate on a schedule and review the weights each quarter.

For a faster start, ask about **lowob** SYNAPSE, which starts with a free one-hour consultation. See also [customer success platforms compared](https://lowob.com/research/customer-success-platforms-compared/) and [renewal forecasting](https://lowob.com/research/renewal-forecasting/).

## Common questions

### What is a good customer health score?

There's no universal number. A score is good if it predicted past churn when you back-tested it, and Planhat's tiers (0 to 59 red, 60 to 79 yellow, 80 to 100 green) are only an illustration.

### Rules-based or machine learning?

Rules-based first. Planhat recommends it as the default and says machine learning belongs where your history is stable enough.

### How many signals should a score have?

Planhat says teams typically start with six to ten. Vitally allows up to 50 properties across up to 10 scores.

### How often should it be recalculated?

Vitally recalculates hourly. For most teams, daily is plenty. **lowob** hasn't found a source that sets a standard.

### Does HubSpot have health scoring?

Yes, in the customer success workspace, on Service Hub Professional or Enterprise. It works on points instead of weights, so each rule adds or subtracts points up to a cap for its group. The [health score template](https://lowob.com/research/customer-health-score-template/) explains how to translate weights into points.

## Next move

Score last year's churned accounts as they stood 90 days before they left, count how many were red, and bring the list to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-customer-health-score-models-compared) Starts with a free one-hour consultation.

## Sources

- [Planhat: customer health](https://planhat.com/customer-success/health)
- [Planhat: how AI health scoring works](https://www.planhat.com/editorial/how-ai-health-scoring-actually-works)
- [Gainsight: scorecards overview](https://support.gainsight.com/gainsight_nxt/05Scorecards/01About/Scorecards_Overview)
- [Gainsight: calculation of group and overall scores](https://support.gainsight.com/gainsight_nxt/05Scorecards/02Admin_Guides/Calculation_of_Group_Scores_and_Overall_Scores)
- [Gainsight pricing](https://www.gainsight.com/pricing/)
- [Vitally: health scores](https://docs.vitally.io/account-health-scores-and-metrics/health-scores)
- [HubSpot: customer health score](https://blog.hubspot.com/service/customer-health-score)
- [ChurnZero: getting started with ChurnScores](https://churnzero.com/guides/getting-started-churnscores/)

Checked December 20, 2026. By **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Customer health score models compared. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/customer-health-score-models-compared/](https://lowob.com/research/customer-health-score-models-compared/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected Gainsight's color bands from a default to an example, used GitLab's bands for its overall score, and added how HubSpot calculates a health score.
- December 23, 2026: Corrected how Gainsight treats a group with no scores (it redistributes the weight), added its default color bands, and fixed a line that said the worked example gives three colors when it gives two.
- December 20, 2026: First published.
