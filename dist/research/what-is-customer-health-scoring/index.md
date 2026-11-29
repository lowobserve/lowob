# What Is Customer Health Scoring? How to Build a Health Score That Predicts Churn

Source: https://lowob.com/research/what-is-customer-health-scoring/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-09-18
Function: Revenue
Research checked: 2026-11-28

> Summary: A customer health score combines usage, support, relationship and payment signals into one number per account. How to build one, weight it, test it and act on it.

<section id="answer">

**Customer health scoring combines signals such as product usage, support activity, relationship strength and payment history into one score per account, so you can see which customers are at risk of leaving and which are ready to grow.** A score is only useful once you've checked it against what happened to past customers, and once every color triggers an action.

</section>

**IN SHORT:** A health score tells a small team where to spend scarce time before renewals are decided. Start with five to seven measures you already have, weight them, and back-test the result against last year's renewals. If churned accounts mostly showed red 90 days before, the score works. If not, change it before anyone trusts it.

## Key facts

| | |
| --- | --- |
| What it is | One score or color per account, from weighted signals |
| What it predicts | Renewal risk, churn and expansion potential |
| Typical input groups | Usage, support, relationship, sentiment, commercial |
| Suggested first score | 5 to 7 measures in 3 or 4 groups |
| Common scales | 0 to 100, letter grades (A to F), or red, yellow, green |
| Example bands (GitLab on Gainsight) | Green 75 to 100, yellow 50 to 74, red 0 to 49 |
| How to test it | Rebuild the score 90 days before past renewals and compare with outcomes |
| Ways to set a measure | Manually by a CSM, by rules on data, or by an AI model |
| Last checked | November 28, 2026 |

## Why does a health score matter?

**Retention compounds.** Keeping a customer avoids the cost of replacing them, and keeps the expansion revenue they'd have brought. The best-known figure comes from Frederick Reichheld's 2001 Bain work: a 5% increase in retention produced more than 25% more profit in financial services. It's an old, sector-specific number, but the direction holds across subscription businesses.

**Renewals are decided early.** By the time a customer says no at renewal, the decision was made months before: a champion left, usage fell, a bad quarter of support. A health score is a way to see those signals while you can still act.

**It focuses scarce time.** A customer success manager (CSM) with 60 accounts can't check in on everyone every week. A score says where to look first. Gartner reported in October 2021 that 95% of chief sales officers expected higher growth from key accounts, and recommended monitoring account health to get it.

## What goes into a health score?

| Input group | Example measures | Watch out for |
| --- | --- | --- |
| Usage or adoption | Active users, breadth of features used, consumption against contract | High usage can sit alongside an unhappy buyer |
| Support | Ticket volume, severity, time to resolve | Some tickets mean engagement, not risk |
| Relationship | Executive sponsor in place, meeting cadence, champion changes | Subjective; needs a written definition |
| Sentiment | Survey scores, CSM assessment | Low response rates; recency bias |
| Commercial | Payment status, contraction, open expansion | Lags behind the real cause |

If you already know this: weight leading signals (champion change, usage drop) above lagging ones (late payment). By the time an invoice is late, the decision is often made.

## How do you calculate a customer health score?

The math is a weighted average. Score each measure on the same scale, multiply by its weight, and add them up. Most tools group related measures first, then weight the groups.

Gainsight, the best-known customer success platform, works this way: a scorecard is made of measures, which can sit in measure groups, and each group's score is set automatically from its measures. Weights within a group add up to 100%, and so do the group weights in the overall score. When a measure has no data, its weight is spread proportionally across the others, so a new customer isn't marked red just because some data is missing.

### A worked example (illustrative)

A B2B software company scores accounts 0 to 100. These weights and values are invented to show the method.

| Group (weight) | Measure (weight in group) | Account A score | Account B score |
| --- | --- | --- | --- |
| Usage (40%) | Weekly active users vs licensed (60%) | 85 | 40 |
| | Core features used (40%) | 70 | 55 |
| Relationship (25%) | Executive sponsor engaged (50%) | 80 | 20 |
| | Champion still in role (50%) | 100 | 0 |
| Support (20%) | Severity-1 tickets last 90 days (100%) | 90 | 60 |
| Commercial (15%) | Invoices paid on time (100%) | 100 | 100 |

**Account A:** Usage = 85×0.6 + 70×0.4 = 79. Relationship = 90. Support = 90. Commercial = 100. Overall = 79×0.40 + 90×0.25 + 90×0.20 + 100×0.15 = **87.1, green**.

**Account B:** Usage = 40×0.6 + 55×0.4 = 46. Relationship = 10. Support = 60. Commercial = 100. Overall = 46×0.40 + 10×0.25 + 60×0.20 + 100×0.15 = **47.9, red**.

Account B pays on time, which would hide the problem in a finance report. The champion has gone and usage has halved. That's the case a health score exists to catch.

## Which scale and bands should you use?

Gainsight supports three schemes: a number from 0 to 100, a letter grade such as A to F, or red, yellow and green. Most teams show colors and calculate in numbers.

GitLab publishes its own setup in its public handbook, which is a useful real-world reference:

| Band | Points | What GitLab does |
| --- | --- | --- |
| Green | 75 to 100 | Normal cadence |
| Yellow | 50 to 74 | Watch; a drop into yellow creates a task |
| Red | 0 to 49 | A drop into red creates a task for the account team |

Two details from GitLab's setup are worth copying. Most measures stay empty for a customer's first 30 days, because there isn't enough data to judge yet. And a drop from green to yellow or red automatically creates a call to action, so the score always leads to a person doing something.

Don't copy the bands blindly. Set yours where your own churn rates change, which is what the back-test is for.

## How are measures set: by people, rules or AI?

| Method | How it works | Example | Use it for |
| --- | --- | --- | --- |
| Manual | A CSM sets the score, ideally weekly | "Sponsor engaged: yes, no, at risk" | Relationship and sentiment |
| Rules-based | Data sets the score when a condition is met | Zero logins in two weeks sets Engagement to red | Usage, support, billing |
| AI-driven | A model reads emails, calls and tickets | Gainsight's Staircase AI scores sentiment, engagement, open items and response time | Large books of accounts with lots of communication |

A balanced score mixes all three. Manual-only scores drift with each CSM's mood; data-only scores miss the champion who just resigned.

## How do you build and test a first score?

### 1. Start small

Pick five to seven measures in three or four groups. Include only measures that are meaningful, that someone can act on, and that you can collect for every account. Don't wait for perfect data.

### 2. Use what you have

You don't need product usage data to start. Gainsight describes one on-premise business with no usage data that built its score from CSM judgment, a partner score, finance metrics, support cases, product requests and the software version customers ran. Another used credit drawdown as a stand-in for usage.

### 3. Back-test before anyone trusts it

1. List last year's renewal outcomes: renewed, expanded, contracted, churned.
2. Rebuild the score as it would have looked 90 days before each renewal.
3. Compare. If churned accounts mostly show red and expanded accounts mostly show green, the score has signal.
4. If not, change the measures or weights and test again.
5. Set the band thresholds where churn rates actually change.
6. Re-test every year, because products and customers change.

### 4. Attach an action to each color

| Color | Play | Owner | Deadline |
| --- | --- | --- | --- |
| Red | Executive call, recovery plan, check the champion | Account owner plus a manager | Within 5 working days |
| Yellow | Usage review, training offer, sponsor check-in | CSM | Within 2 weeks |
| Green | Expansion conversation, reference or case study ask | CSM or account executive | Next quarterly review |

Record each intervention and the renewal result. That's what makes next year's back-test better.

## What goes wrong with health scores?

- **Nobody acts on them.** A dashboard of red accounts with no owner is worse than no score.
- **Too many measures.** Twenty inputs make the score impossible to explain and easy to ignore.
- **Untested weights.** Weights picked in a workshop and never checked against outcomes.
- **Stale manual scores.** CSM sentiment last updated in the spring.
- **One score for all segments.** A self-serve account and a six-figure enterprise account need different measures.
- **Gaming.** If CSMs are paid on green scores, scores turn green.

Gainsight's own FAQ gives the fix for an inaccurate score: adjust measures, thresholds or weights, check for data issues in automated measures, make sure manual measures are being updated, and remove measures that don't predict anything.

## Spreadsheet or software?

| | Spreadsheet or CRM | Customer success platform |
| --- | --- | --- |
| Best for | Up to a few hundred accounts; first score | Large books; many data sources; automated plays |
| Cost | Your time | Subscription plus setup |
| Strength | Fast to change while you learn | Automation, alerts, playbooks, history |
| Risk | Manual updates slip | Buying the tool before proving the score |

Prove the score in a spreadsheet first. Buy software when the score works and there are more accounts than people can review. Our [customer health score template](https://lowob.com/research/customer-health-score-template/) is a starting point, and our [comparison of customer success platforms](https://lowob.com/research/customer-success-platforms-compared/) covers the tools.

## What we'd do

1. List every account that churned or contracted in the last 12 months.
2. For each, note what your current score showed 90 days before. Count how many it flagged.
3. If it flagged fewer than half, rebuild with five to seven measures, weighting champion and usage changes highest.
4. Write a one-line play for each color, with an owner and a deadline.
5. Review the score against outcomes at every quarterly business review.

## Common questions

**What is a customer health score?**
A single score or color per account, built from weighted signals such as product usage, support history, relationship strength and payment status, that indicates renewal risk or growth potential.

**What metrics go into a customer health score?**
Common inputs are product usage or consumption, support ticket patterns, executive sponsor and champion status, survey sentiment, and commercial signals such as payment history or contraction.

**How do you calculate a customer health score?**
Score each measure (for example 0 to 100), multiply by its weight, and add them up. Group related measures, weight the groups, and map the total to bands such as red, yellow and green.

**What is a good customer health score?**
It depends on your scale and your thresholds. In GitLab's published setup, which uses Gainsight, green is 75 to 100, yellow 50 to 74 and red 0 to 49. Set your own bands where churn rates actually change.

**Can you build a health score without product usage data?**
Yes. Gainsight documents scores built from consumption, support cases, finance metrics and CSM judgment when usage data isn't available.

**How do you know if a health score works?**
Back-test it. Work out what the score would have shown for past accounts 90 days before renewal, then check whether churned accounts scored lower than renewed ones.

**How often should a health score update?**
As often as its inputs change and someone acts on it. Usage-driven measures can update daily or weekly; manual measures like CSM sentiment are usually set weekly.

**Do I need software like Gainsight to run a health score?**
No. A first score with five to seven measures runs fine in a spreadsheet or your CRM. Buy a platform once you have more accounts than people can review by hand and a score you've proven predicts churn.

## Next move

List the accounts that churned or contracted in the last 12 months and check what your score said 90 days before each one. Then read [renewals and expansion](https://lowob.com/research/renewals-and-expansion/) and [what customer churn is](https://lowob.com/research/what-is-customer-churn/).

## Changelog

- 2026-11-28: Added a worked weighted-score example, scales and bands with GitLab's published thresholds, the three ways to set a measure (manual, rules, AI), a play for each color, common failure modes, a spreadsheet-versus-software comparison and four more common questions.
- 2026-11-17: Updated.
- 2026-09-18: Published.

## Sources

- [Gainsight: Scorecards overview](https://support.gainsight.com/Gainsight_NXT/05Scorecards/01About/Scorecards_Overview)
- [Gainsight: Measure weights in scorecards](https://support.gainsight.com/Gainsight_NXT/05Scorecards/02Admin_Guides/Measure_Weights_in_Scorecards)
- [Gainsight: Scorecard FAQs](https://support.gainsight.com/gainsight_nxt/05Scorecards/FAQs/Scorecard_FAQs)
- [Gainsight: Creating a balanced scorecard](https://www.gainsight.com/blog/creating-a-balanced-scorecard-in-gainsight/)
- [Gainsight: 3 ways to structure your customer health score (no usage data required), March 2019](https://www.gainsight.com/blog/3-ways-to-structure-your-customer-health-score-no-usage-data-required/)
- [Gainsight: Staircase AI health score](https://support.gainsight.com/Staircase_AI/Configurations/Staircase_AI_Health_Score)
- [GitLab Handbook: Customer health scoring](https://handbook.gitlab.com/handbook/customer-success/customer-health-scoring/)
- [GitLab Handbook: Health scoring calculations and methodology](https://handbook.gitlab.com/handbook/customer-success/product-usage-data/use-case-adoption/)
- [Bain & Company: Prescription for cutting costs (Frederick Reichheld, 2001)](https://www.media.bain.com/Images/BB_Prescription_cutting_costs.pdf)
- [Gartner: survey shows 95% of chief sales officers expect higher growth from key accounts, October 2021](https://www.gartner.com/en/newsroom/press-releases/gartner-survey-shows-95--of-chief-sales-officers-expect-higher-g)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
