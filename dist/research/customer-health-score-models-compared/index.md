# Customer health score models compared

Source: https://lowob.com/research/customer-health-score-models-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Manual, rules-based, usage-weighted, outcome-based and predictive health scores compared, with how Gainsight, Vitally and Planhat calculate them.

<section id="answer">

**There are five ways to build a customer health score (manual, rules-based, usage-weighted, outcome-based and predictive), and a weighted rules-based score is the best default until you have enough churn history to train a model. Gainsight, Vitally and Planhat all start from a weighted average. They differ on missing data, thresholds and how a number turns into red, yellow or green, and that is where the same account can land in different colors.**

</section>

**IN SHORT:** A health score turns several customer signals into one number or color so a team can see who needs attention. Start with a few signals and fixed weights. Test it against past churn before you trust it.

## Key facts

| Fact | Detail |
|---|---|
| Five approaches | Manual weighted, rules-based, usage-weighted, outcome-based, predictive or machine learning ([Planhat](https://planhat.com/customer-success/health)) |
| Gainsight calculation | Group score is a weighted average: sum of score times weight, divided by sum of weights ([Gainsight](https://support.gainsight.com/gainsight_nxt/05Scorecards/02Admin_Guides/Calculation_of_Group_Scores_and_Overall_Scores)) |
| Gainsight pricing | Not published; Health Scorecards sit in both CS Essentials and Enterprise, both "Request Pricing" ([Gainsight](https://www.gainsight.com/pricing/)) |
| Vitally | Up to 10 health scores and 50 properties; inputs scored 0, 5 or 10; blank inputs skipped and weight redistributed; recalculated hourly ([Vitally](https://docs.vitally.io/account-health-scores-and-metrics/health-scores)) |
| Planhat default | Recommends rules-based first; machine learning only where history is "stable enough"; teams typically start with six to ten signals ([Planhat](https://planhat.com/customer-success/health)) |
| HubSpot display methods | Percentage, color-coded, alphabetical or ranking-based ([HubSpot](https://blog.hubspot.com/service/customer-health-score)) |
| ChurnZero | ChurnScores, "also known as health scores"; the guide mentions 20+ factors; calculation not published on the page **lowob** read ([ChurnZero](https://churnzero.com/guides/getting-started-churnscores/)) |

## What is a customer health score model?

A health score model is the rule that turns signals about an account into a single score. Signals might be product usage, support tickets, survey answers or billing. The model decides how much each one counts and where the red, yellow and green lines sit. For the definition and a ready-made template, see [what is customer health scoring](https://lowob.com/research/what-is-customer-health-scoring/) and the [health score template](https://lowob.com/research/customer-health-score-template/). This page compares the models, not the template's weights.

## What are the five models?

Planhat names five approaches. Each one reads a different part of the customer.

| Model | How it scores | Good for | Watch out for |
|---|---|---|---|
| Manual weighted | A person picks signals and weights, scores by hand or sheet | Very small books | Drifts with whoever last edited it |
| Rules-based | Fixed rules and thresholds applied automatically | Most teams; Planhat's recommended default | Rules go stale |
| Usage-weighted | Weights product usage heavily | Products with clear usage signals | Planhat notes that usage alone "reports what a customer did," not whether they got value |
| Outcome-based | Scores progress against the goals the customer bought for | Accounts with defined goals | Needs goals captured at the start |
| Predictive (ML) | A model trained on past churn | Large books with stable patterns | Needs resolved churn history; Planhat gives no minimum, so **lowob** won't invent one |

## How does a weighted score actually calculate?

Multiply each signal's score by its weight, add them up and divide by the total weight. Gainsight's documentation gives this example: weights 20, 15 and 22, with scores 47, 59 and 21. The sum is 47×20 + 59×15 + 21×22 = 2,287, divided by 57, which gives 40.12, displayed as 40.

One Gainsight quirk to know. If a scorecard uses color grading, it can show the midpoint of the range, not the number. A group score of 40 in the Red band (0 to 50) displays as 25, though the 40 still feeds the overall score. **lowob** has also seen an arithmetic inconsistency in Gainsight's own overall-score example, so don't copy that one.

## How do Gainsight, Vitally and Planhat differ on missing data and thresholds?

Missing data is where they split most.

| | Gainsight | Vitally | Planhat |
|---|---|---|---|
| Scoring | Numeric, letter or color grading | Each input 0, 5 or 10 (Poor, Concerning, Healthy) | Starts at a neutral 5 on 0 to 10, adjusts by configured factors |
| Overall score | Weighted average of groups | Weighted average; weights sum to 100% | Weighted, rules-based by default |
| Missing input | Not stated in the documentation **lowob** read | Skipped, weight redistributed | Not stated |
| Labels | You configure bands | 0 to 3.3 Poor, 3.4 to 6.6 Concerning, 6.7 to 10 Healthy | Illustrative: 0 to 59 red, 60 to 79 yellow, 80 to 100 green |
| Recalculation | Not stated | Hourly | Not stated |

Planhat's bands are labeled illustrative in its own material, and Planhat is a vendor, so treat them as an example and not a standard. **lowob** hasn't read how Totango, Salesforce or HubSpot's customer success workspace calculate scores.

## What inputs should each model use?

Rules-based and weighted models use a handful of signals. Planhat's illustrative weights are adoption 40, outcomes 25, sentiment 20 and support 15. HubSpot lists usage, engagement, support, feedback such as NPS and CSAT, and renewal or revenue signals as typical inputs. Start with six to ten signals, as Planhat says teams usually do, and drop any you can't explain to a customer manager in a sentence.

## Where do models disagree?

Run one account through three calculations and you can get three colors. This is a worked example with invented accounts, using Planhat's illustrative weights (adoption 40, outcomes 25, sentiment 20, support 15) and signal scores out of 100. For the Vitally-style column **lowob** converts each signal to 0, 5 or 10 using a **lowob** assumption: below 50 is 0, 50 to 79 is 5, 80 and up is 10. Gainsight-style bands here are 0 to 50 red, 51 to 75 yellow and 76 to 100 green, which are configurable.

| Account | Adoption / Outcomes / Sentiment / Support | Weighted score | Gainsight-style band | Planhat-style tier | Vitally-style label |
|---|---|---|---|---|---|
| A | 90 / 40 / 70 / 80 | 72 | Yellow | Yellow | 6.5, Concerning |
| B | 78 / 78 / 78 / 78 | 78 | Green | Yellow | 5.0, Concerning |
| C | 95 / 30 / 85 / 90 | 76 | Green | Yellow | 7.5, Healthy |
| D | 55 / 62 / missing / 60 | 58.1 if missing is skipped, 46.5 if counted as zero | Yellow, or Red | Red either way | 5.0, Concerning (weight redistributed) |

Account C is the one to look at. Its outcomes score of 30 is poor, but strong adoption and sentiment pull the average to 76. Two of three models call it healthy. Account D shows why missing data matters: how a tool treats a blank can move the color.

## When is a predictive model worth it?

When you have enough resolved churn outcomes for a model to learn from, and your customers behave consistently over time. Planhat says to use machine learning only where history is "stable enough for historical patterns to hold." It names no minimum number of accounts or churn events, and no minimum is given here either. **lowob**'s rule of thumb: under about 100 accounts, or with no churn history, use rules-based. Add outcome measures next.

## How do you back-test a score?

Check what the score said 90 days before each churn. Planhat's method: take the score as it stood 90 days before churn, over the last twelve months, then measure precision among red accounts. Precision here means the share of accounts scored red that did churn. If most of your reds stayed, the rules are too jumpy. If most churners weren't red, you're missing a signal.

## Which model should your team pick?

A weighted rules-based score, with outcomes added once goals are logged. It's cheap, you can explain it and you can fix it when it's wrong. Revisit predictive models when churn history is deep and stable. **lowob** hasn't tested these platforms itself, so this is a view from the documentation, not a ranking.

## What we'd do

1. List six to ten signals you can pull today and drop the rest.
2. Set weights that add to 100, and write down why each is there.
3. Set red, yellow and green bands, and decide how a missing signal is handled.
4. Score last year's churned accounts as they stood 90 days earlier.
5. Count how many reds churned, and fix the rules before launch.
6. Recalculate on a schedule and review the weights each quarter.

For a faster start, book a **lowob** SYNAPSE session at [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse). See also [customer success platforms compared](https://lowob.com/research/customer-success-platforms-compared/) and [renewal forecasting](https://lowob.com/research/renewal-forecasting/).

## Common questions

### What is a good customer health score?

There's no universal number. A score is good if it predicted past churn when you back-tested it. Planhat's tiers (0 to 59 red, 60 to 79 yellow, 80 to 100 green) are an illustration.

### Rules-based or machine learning?

Rules-based first. Planhat recommends it as the default and says machine learning belongs where history is stable enough.

### How many signals should a score have?

Planhat says teams typically start with six to ten. Vitally allows up to 50 properties across up to 10 scores.

### How often should it be recalculated?

Vitally recalculates hourly. For most teams, daily is plenty. **lowob** hasn't found a source that sets a standard.

### Does HubSpot have health scoring?

HubSpot's blog describes four ways to display a score and the inputs to use. **lowob** hasn't read the calculation details for HubSpot's customer success workspace.

## Sources

- [Planhat: customer health](https://planhat.com/customer-success/health)
- [Planhat: how AI health scoring works](https://www.planhat.com/editorial/how-ai-health-scoring-actually-works)
- [Gainsight: scorecards overview](https://support.gainsight.com/gainsight_nxt/05Scorecards/01About/Scorecards_Overview)
- [Gainsight: calculation of group and overall scores](https://support.gainsight.com/gainsight_nxt/05Scorecards/02Admin_Guides/Calculation_of_Group_Scores_and_Overall_Scores)
- [Gainsight pricing](https://www.gainsight.com/pricing/)
- [Vitally: health scores](https://docs.vitally.io/account-health-scores-and-metrics/health-scores)
- [HubSpot: customer health score](https://blog.hubspot.com/service/customer-health-score)
- [ChurnZero: getting started with ChurnScores](https://churnzero.com/guides/getting-started-churnscores/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Customer Health Score: Formula, Weights and an Example](https://lowob.com/research/what-is-customer-health-scoring/)
- [Customer Health Score Template: Weights, Thresholds and Formulas](https://lowob.com/research/customer-health-score-template/)
- [Customer Success Platforms Compared: Gainsight, Totango, Vitally, ChurnZero](https://lowob.com/research/customer-success-platforms-compared/)
- [What Is Customer Churn?](https://lowob.com/research/what-is-customer-churn/)
- [Gainsight Review (2027)](https://lowob.com/synapse/tools/gainsight/)
- [Totango Review (2027)](https://lowob.com/synapse/tools/totango/)
- [The QBR That Sells the Renewal](https://lowob.com/research/the-qbr-that-sells-the-renewal/)
- [How to Forecast Renewals and NRR, Step by Step](https://lowob.com/research/renewal-forecasting/)
